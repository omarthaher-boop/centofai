import { env } from "cloudflare:workers";

type EmailEnvironment = {
  RESEND_API_KEY: string;
  RESEND_FROM_EMAIL: string;
  CONTACT_TO_EMAIL?: string;
};

type Language = "de" | "en";

export type EmailAttachment = {
  filename: string;
  content: string;
};

export type FormEmail = {
  language: Language;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  details: string;
  requestId: string;
  attachments?: EmailAttachment[];
  confirmationDetails?: string;
};

export class EmailServiceConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailServiceConfigurationError";
  }
}

function emailEnvironment() {
  const bindings = env as unknown as Partial<EmailEnvironment>;
  if (!bindings.RESEND_API_KEY?.trim()) {
    throw new EmailServiceConfigurationError("RESEND_API_KEY is not configured.");
  }
  if (!bindings.RESEND_FROM_EMAIL?.trim()) {
    throw new EmailServiceConfigurationError("RESEND_FROM_EMAIL is not configured.");
  }
  return {
    apiKey: bindings.RESEND_API_KEY.trim(),
    from: bindings.RESEND_FROM_EMAIL.trim(),
    contactTo: bindings.CONTACT_TO_EMAIL?.trim() || "info@centof.ai",
  };
}

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;",
  })[character] ?? character);
}

function htmlFromText(value: string) {
  return escapeHtml(value).replace(/\n/g, "<br />");
}

function safeHeader(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, 180);
}

async function sendEmail({
  to,
  subject,
  text,
  html,
  replyTo,
  idempotencyKey,
  attachments,
}: {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
  idempotencyKey: string;
  attachments?: EmailAttachment[];
}) {
  const configuration = emailEnvironment();
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${configuration.apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey.slice(0, 256),
    },
    body: JSON.stringify({
      from: configuration.from,
      to: [to],
      subject: safeHeader(subject),
      text,
      html,
      ...(attachments?.length ? { attachments } : {}),
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  if (!response.ok) {
    const responseText = await response.text().catch(() => "");
    console.error("Resend email delivery failed", response.status, responseText.slice(0, 500));
    throw new Error(`Email delivery failed with status ${response.status}.`);
  }
}

function messageShell(language: Language, title: string, intro: string, body: string, footer: string) {
  return `<!doctype html>
<html lang="${language}">
  <body style="margin:0;background:#f5f7fb;color:#11162d;font-family:Arial,Helvetica,sans-serif">
    <div style="max-width:680px;margin:0 auto;padding:32px 18px">
      <div style="background:#ffffff;border:1px solid #e5e9f2;border-radius:18px;overflow:hidden">
        <div style="height:5px;background:linear-gradient(90deg,#6f38ff,#2767f0,#11bfc4)"></div>
        <div style="padding:30px">
          <div style="font-size:20px;font-weight:800;margin-bottom:26px">CentofAi</div>
          <h1 style="font-size:25px;line-height:1.25;margin:0 0 14px">${escapeHtml(title)}</h1>
          <p style="font-size:16px;line-height:1.65;color:#4b536b;margin:0 0 24px">${escapeHtml(intro)}</p>
          <div style="font-size:15px;line-height:1.65;color:#202840">${body}</div>
        </div>
      </div>
      <p style="font-size:12px;line-height:1.6;color:#7a8297;text-align:center;margin:18px 20px 0">${escapeHtml(footer)}</p>
    </div>
  </body>
</html>`;
}

export async function deliverFormEmails(message: FormEmail) {
  const configuration = emailEnvironment();
  const de = message.language === "de";
  const notificationSubject = `[CentofAi] ${safeHeader(message.subject)}`;
  const notificationText = `${message.details}\n\nAnfrage-ID: ${message.requestId}`;
  const notificationHtml = messageShell(
    message.language,
    message.subject,
    de ? "Eine neue Anfrage wurde über die Website übermittelt." : "A new enquiry was submitted through the website.",
    `<div style="padding:18px;background:#f7f8fc;border-radius:12px;white-space:normal">${htmlFromText(message.details)}</div><p style="margin:20px 0 0;color:#6a7287">${de ? "Anfrage-ID" : "Request ID"}: ${escapeHtml(message.requestId)}</p>`,
    de ? "Interne Benachrichtigung von centof.ai" : "Internal notification from centof.ai",
  );

  await sendEmail({
    to: configuration.contactTo,
    subject: notificationSubject,
    text: notificationText,
    html: notificationHtml,
    replyTo: message.email,
    idempotencyKey: `centofai-${message.requestId}-internal`,
    attachments: message.attachments,
  });

  const confirmationTitle = de ? "Ihre Anfrage ist bei uns eingegangen" : "We have received your enquiry";
  const confirmationIntro = de
    ? `Guten Tag ${message.name}, vielen Dank für Ihre Nachricht an CentofAi.`
    : `Hello ${message.name}, thank you for contacting CentofAi.`;
  const confirmationBody = de
    ? "Wir prüfen Ihre Angaben sorgfältig und melden uns in der Regel innerhalb von 1–2 Werktagen persönlich bei Ihnen. Auf diese E-Mail können Sie direkt antworten, falls Sie noch etwas ergänzen möchten."
    : "We will review your details carefully and usually respond personally within 1–2 working days. You can reply directly to this email if you would like to add anything."
  const confirmationFooter = de
    ? "Diese automatische Nachricht bestätigt nur den Eingang Ihrer Anfrage."
    : "This automated message only confirms receipt of your enquiry.";

  try {
    await sendEmail({
      to: message.email,
      subject: de ? "Ihre Anfrage bei CentofAi ist eingegangen" : "Your CentofAi enquiry has been received",
      text: `${confirmationIntro}\n\n${confirmationBody}${message.confirmationDetails ? `\n\n${de ? "Ihre Preisübersicht" : "Your pricing overview"}:\n${message.confirmationDetails}` : ""}\n\n${confirmationFooter}`,
      html: messageShell(message.language, confirmationTitle, confirmationIntro, `<p style="margin:0">${escapeHtml(confirmationBody)}</p>${message.confirmationDetails ? `<div style="margin-top:22px;padding:18px;background:#f7f8fc;border-radius:12px"><strong>${de ? "Ihre Preisübersicht" : "Your pricing overview"}</strong><div style="margin-top:10px">${htmlFromText(message.confirmationDetails)}</div></div>` : ""}`, confirmationFooter),
      replyTo: configuration.contactTo,
      idempotencyKey: `centofai-${message.requestId}-confirmation`,
    });
    return { confirmationSent: true };
  } catch (error) {
    console.error("Confirmation email delivery failed", error);
    return { confirmationSent: false };
  }
}
