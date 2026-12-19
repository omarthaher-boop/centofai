import { deliverFormEmails, EmailServiceConfigurationError } from "../email-service";

type ContactPayload = {
  name?: string;
  email?: string;
  telefon?: string;
  nachricht?: string;
  language?: "de" | "en";
};

const MAX_CONTACT_BODY_BYTES = 64 * 1024;

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "cache-control": "no-store" } });
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    const declaredLength = Number(request.headers.get("content-length") ?? "0");
    if (Number.isFinite(declaredLength) && declaredLength > MAX_CONTACT_BODY_BYTES) {
      return json({ error: "Die Anfrage ist zu groß. / The request is too large." }, 413);
    }
    const body = await request.text();
    if (new TextEncoder().encode(body).byteLength > MAX_CONTACT_BODY_BYTES) {
      return json({ error: "Die Anfrage ist zu groß. / The request is too large." }, 413);
    }
    payload = JSON.parse(body) as ContactPayload;
  } catch {
    return json({ error: "Ungültige Anfrage." }, 400);
  }

  const language = payload.language === "en" ? "en" : "de";
  const de = language === "de";
  const name = payload.name?.trim() ?? "";
  const email = payload.email?.trim().toLowerCase() ?? "";
  const phone = payload.telefon?.trim() ?? "";
  const details = payload.nachricht?.trim() ?? "";

  if (name.length < 2 || name.length > 120 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.length > 80 || details.length < 20 || details.length > 8000) {
    return json({ error: de ? "Bitte prüfen Sie Ihre Angaben und füllen Sie alle Pflichtfelder aus." : "Please check your details and complete all required fields." }, 400);
  }

  const requestId = crypto.randomUUID();
  const message = [
    de ? "Neue Kontakt- und Projektanfrage" : "New contact and project enquiry",
    "",
    `${de ? "Name" : "Name"}: ${name}`,
    `${de ? "E-Mail" : "Email"}: ${email}`,
    `${de ? "Telefon" : "Telephone"}: ${phone || "—"}`,
    "",
    `${de ? "Angaben zur Anfrage" : "Enquiry details"}:`,
    details,
  ].join("\n");

  try {
    const result = await deliverFormEmails({
      language,
      name,
      email,
      phone,
      subject: de ? "Neue Kontakt- und Projektanfrage" : "New contact and project enquiry",
      details: message,
      requestId,
    });
    return json({ ok: true, id: requestId, confirmationSent: result.confirmationSent }, 201);
  } catch (error) {
    if (error instanceof EmailServiceConfigurationError) {
      console.error("Email service is not configured", error.message);
      return json({ error: de ? "Der E-Mail-Versand ist derzeit noch nicht eingerichtet. Bitte schreiben Sie an info@centof.ai." : "Email delivery is not configured yet. Please email info@centof.ai." }, 503);
    }
    console.error("Contact form delivery failed", error);
    return json({ error: de ? "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an info@centof.ai." : "The enquiry could not be sent. Please try again or email info@centof.ai." }, 502);
  }
}
