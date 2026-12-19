import { projectEnv, randomToken, safeFileName, sha256 } from "../project-storage";
import { deliverFormEmails, EmailServiceConfigurationError, type EmailAttachment } from "../email-service";

type ProjectPayload = {
  collaborationModel?: "full-ownership" | "co-build" | "idea-partner";
  packageId?: string;
  packageName?: string;
  packagePrice?: string;
  category?: "website" | "mobile-app" | "ai-tool";
  language?: "de" | "en";
  draftId?: string;
  draftToken?: string;
  projectTitle?: string;
  company?: string;
  contactName?: string;
  email?: string;
  phone?: string;
  goal?: string;
  budget?: string;
  timeline?: string;
  theme?: string;
  selectedContent?: string[];
  companyDescription?: string;
  usp?: string;
  targetAudience?: string;
  tone?: string;
  websiteLanguage?: string;
  inspirationUrls?: string[];
  selectedFunctions?: string[];
  requirements?: string;
  referred?: "no" | "yes";
  referralName?: string;
  referralEmail?: string;
  referralConfirmed?: boolean;
  appIdea?: string;
  appLanguage?: string;
  platform?: string;
  toolType?: string;
  problem?: string;
  audience?: string;
  outputs?: string;
  dataSources?: string[];
  integrations?: string[];
  behaviours?: string[];
  privacyLevel?: string;
  additionalInfo?: string;
  contentFormats?: string[];
  knowledgeDescription?: string;
  toolLanguage?: string;
  consent?: boolean;
  ownDomain?: "" | "yes" | "no";
  domainName?: string;
  manageDomain?: "" | "yes" | "no";
  additionalLanguageCount?: number;
  pricingMarket?: "DE" | "AT" | "CH" | "LI" | "INTL";
  pricingCurrency?: "EUR" | "CHF" | "USD";
  pricingSummary?: string;
  autoAddedFunctions?: string[];
};

const allowedTypes = new Set(["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/vnd.ms-powerpoint", "application/vnd.openxmlformats-officedocument.presentationml.presentation", "application/vnd.ms-excel", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "text/csv", "image/png", "image/jpeg", "image/webp", "text/plain", "application/zip", "application/x-zip-compressed"]);
const MAX_PROJECT_BODY_BYTES = 24 * 1024 * 1024;
const MAX_PROJECT_PAYLOAD_BYTES = 256 * 1024;

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "cache-control": "no-store" } });
}

function line(label: string, value: unknown) {
  return `${label}: ${Array.isArray(value) ? value.join(", ") : value || "—"}`;
}

function arrayBufferToBase64(buffer: ArrayBuffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary);
}

function formatFileSize(bytes: number) {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export async function POST(request: Request) {
  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_PROJECT_BODY_BYTES) {
    return json({ error: "Die Projektanfrage ist zu groß. / The project enquiry is too large." }, 413);
  }
  let form: FormData;
  let payload: ProjectPayload | null;
  try {
    form = await request.formData();
    const payloadText = String(form.get("payload") || "null");
    if (new TextEncoder().encode(payloadText).byteLength > MAX_PROJECT_PAYLOAD_BYTES) {
      return json({ error: "Die Projektangaben sind zu groß. / The project details are too large." }, 413);
    }
    payload = JSON.parse(payloadText) as ProjectPayload | null;
  } catch {
    return json({ error: "Ungültige Projektanfrage." }, 400);
  }
  const category = payload?.category;
  const validCategory = category === "website" || category === "mobile-app" || category === "ai-tool";
  const description = category === "ai-tool" ? payload?.problem?.trim() : payload?.goal?.trim() || payload?.companyDescription?.trim() || payload?.appIdea?.trim();
  const invalidReferral = payload?.referred === "yes" && (!payload.referralName?.trim() || !/^\S+@\S+\.\S+$/.test(payload.referralEmail?.trim() ?? "") || payload.referralConfirmed !== true);
  const missingWebsitePackage = category === "website" && (!payload?.packageId?.trim() || !payload.packageName?.trim() || !payload.packagePrice?.trim());
  const invalidWebsiteDomain = category === "website" && (!payload?.ownDomain || (payload?.ownDomain === "yes" && !payload?.domainName?.trim()) || (payload?.ownDomain === "no" && !payload?.manageDomain));
  const missingRequiredSelection = category === "website"
    ? !payload?.selectedContent?.length
    : category === "mobile-app"
      ? !payload?.selectedContent?.length
      : category === "ai-tool"
        ? !payload?.selectedFunctions?.length || !payload?.contentFormats?.length
        : false;
  const invalidLengths = (payload?.projectTitle?.trim().length ?? 0) > 200
    || (payload?.contactName?.trim().length ?? 0) > 120
    || (payload?.email?.trim().length ?? 0) > 254
    || (description?.length ?? 0) > 12000;
  if (!payload || !validCategory || !payload.consent || !payload.projectTitle?.trim() || !payload.contactName?.trim() || !/^\S+@\S+\.\S+$/.test(payload.email?.trim() ?? "") || !description || invalidReferral || missingWebsitePackage || invalidWebsiteDomain || missingRequiredSelection || invalidLengths) return json({ error: payload?.language === "en" ? "Please complete all required fields." : "Bitte füllen Sie alle Pflichtfelder aus." }, 400);

  const files = form.getAll("files").filter((item): item is File => item instanceof File && item.size > 0);
  if (files.length > 8 || files.some((file) => file.size > 20 * 1024 * 1024 || !allowedTypes.has(file.type))) return json({ error: payload.language === "en" ? "A file is unsupported or larger than 20 MB." : "Eine Datei wird nicht unterstützt oder ist größer als 20 MB." }, 400);
  const totalFileSize = files.reduce((total, file) => total + file.size, 0);
  if (totalFileSize > 20 * 1024 * 1024) return json({ error: payload.language === "en" ? "The combined size of all attachments must not exceed 20 MB." : "Die Gesamtgröße aller Anhänge darf 20 MB nicht überschreiten." }, 400);

  const { DB, BUCKET } = projectEnv();
  const now = Date.now();
  let draftId = payload.draftId ?? "";
  if (draftId && payload.draftToken) {
    const current = await DB.prepare("SELECT edit_token_hash FROM project_drafts WHERE id = ?").bind(draftId).first<{ edit_token_hash: string }>();
    if (!current || current.edit_token_hash !== await sha256(payload.draftToken)) draftId = "";
  }
  if (!draftId) {
    draftId = crypto.randomUUID();
    const token = randomToken();
    await DB.prepare("INSERT INTO project_drafts (id, edit_token_hash, category, language, data, status, created_at, updated_at, submitted_at) VALUES (?, ?, ?, ?, ?, 'submitted', ?, ?, ?)")
      .bind(draftId, await sha256(token), category, payload.language ?? "de", JSON.stringify(payload), now, now, now).run();
  } else {
    await DB.prepare("UPDATE project_drafts SET data = ?, status = 'submitted', updated_at = ?, submitted_at = ? WHERE id = ?").bind(JSON.stringify(payload), now, now, draftId).run();
  }

  const emailAttachments: EmailAttachment[] = [];
  const uploadedFileNames: string[] = [];
  for (const file of files) {
    const fileId = crypto.randomUUID();
    const token = randomToken();
    const storageKey = `project-requests/${category}/${draftId}/${fileId}-${safeFileName(file.name)}`;
    const fileBytes = await file.arrayBuffer();
    await BUCKET.put(storageKey, fileBytes, { httpMetadata: { contentType: file.type || "application/octet-stream" }, customMetadata: { draftId, originalName: file.name } });
    await DB.prepare("INSERT INTO project_files (id, draft_id, download_token_hash, storage_key, original_name, content_type, size, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(fileId, draftId, await sha256(token), storageKey, file.name, file.type || "application/octet-stream", file.size, now).run();
    emailAttachments.push({ filename: file.name, content: arrayBufferToBase64(fileBytes) });
    uploadedFileNames.push(`${file.name} (${formatFileSize(file.size)})`);
  }

  const de = payload.language !== "en";
  const categoryLabel = category === "website" ? "Website" : category === "mobile-app" ? "Mobile App" : (de ? "KI-Tool" : "AI Tool");
  const collaborationModelLabel = ({ "full-ownership": "Full Ownership", "co-build": "Co-Build Partnership", "idea-partner": "Idea Partner" } as const)[payload.collaborationModel as "full-ownership" | "co-build" | "idea-partner"] ?? "—";
  const requestTitle = category === "website"
    ? (de ? "Neue Website-Projektanfrage" : "New website project enquiry")
    : category === "mobile-app"
      ? (de ? "Neue Mobile-App-Projektanfrage" : "New mobile app project enquiry")
      : (de ? "Neue KI-Tool-Projektanfrage" : "New AI tool project enquiry");
  const details = [
    requestTitle, "", line(de ? "Projektart" : "Project type", categoryLabel),
    ...(category === "mobile-app" || category === "ai-tool" ? [line(de ? "Zusammenarbeitsmodell" : "Collaboration model", collaborationModelLabel)] : []),
    line(de ? "Website-Preisgrundlage" : "Website pricing basis", payload.packageName), line(de ? "Preisgrundlagen-ID" : "Pricing basis ID", payload.packageId), line(de ? "Einstiegspreis" : "Starting price", payload.packagePrice),
    line(de ? "Projekt" : "Project", payload.projectTitle), line(de ? "Unternehmen" : "Company", payload.company),
    line(de ? "Kontaktperson" : "Contact", payload.contactName), line(de ? "E-Mail" : "Email", payload.email), line(de ? "Telefon" : "Telephone", payload.phone),
    line(de ? "Budget" : "Budget", payload.budget), line(de ? "Zeitrahmen" : "Timeline", payload.timeline),
    ...(category === "website" ? [] : [line(de ? "Design / Theme" : "Design / theme", payload.theme)]), line(de ? "Plattform" : "Platform", payload.platform), line(de ? "KI-Tool-Typ" : "AI tool type", payload.toolType),
    line(de ? "Inhalte / Screens" : "Content / screens", payload.selectedContent), line(de ? "Funktionen" : "Functions", payload.selectedFunctions), line(de ? "Ergebnisformate" : "Output formats", payload.contentFormats),
    line(de ? "Datenquellen" : "Data sources", payload.dataSources), line(de ? "Integrationen" : "Integrations", payload.integrations), line(de ? "Ton / Verhalten" : "Tone / behaviour", payload.behaviours ?? payload.tone),
    line(de ? "Datenschutz-Niveau" : "Privacy level", payload.privacyLevel), line(de ? "Produkt-Sprache" : "Product language", payload.websiteLanguage ?? payload.appLanguage ?? payload.toolLanguage),
    "", `${de ? "Ziel / Problembeschreibung" : "Goal / problem description"}:\n${description ?? "—"}`,
    "", `${de ? "Gewünschte Ausgaben / Resultate" : "Desired outputs / results"}:\n${payload.outputs ?? "—"}`,
    "", `${de ? "App-Idee" : "App idea"}:\n${payload.appIdea ?? "—"}`,
    "", `${de ? "Unternehmen / Projekt" : "Company / project"}:\n${payload.companyDescription ?? "—"}`,
    "", `${de ? "Botschaften / USP" : "Messages / USP"}:\n${payload.usp ?? "—"}`,
    "", `${de ? "Zielgruppe" : "Target audience"}:\n${payload.targetAudience ?? payload.audience ?? "—"}`,
    "", `${de ? "Wissensbasis" : "Knowledge base"}:\n${payload.knowledgeDescription ?? "—"}`,
    "", `${de ? "Besondere Anforderungen" : "Special requirements"}:\n${payload.requirements ?? payload.additionalInfo ?? "—"}`,
    "", line(de ? "Inspiration" : "Inspiration", payload.inspirationUrls),
    "", line(de ? "Empfohlen" : "Referred", payload.referred === "yes" ? (de ? "Ja" : "Yes") : (de ? "Nein" : "No")),
    ...(payload.referred === "yes" ? [line(de ? "Empfohlen von" : "Referred by", payload.referralName), line(de ? "E-Mail der empfehlenden Person" : "Referrer email", payload.referralEmail), line(de ? "Empfehlung bestätigt" : "Referral confirmed", de ? "Ja" : "Yes")] : []),
    ...(category === "website" ? [
      "", line(de ? "Eigene Domain" : "Own domain", payload.ownDomain === "yes" ? (de ? "Ja" : "Yes") : (de ? "Nein" : "No")),
      line(de ? "Domain" : "Domain", payload.domainName), line(de ? "Domain-Betreuung durch CentofAi" : "Domain service by CentofAi", payload.manageDomain === "yes" ? (de ? "Ja" : "Yes") : (de ? "Nein" : "No")),
      line(de ? "Automatisch ergänzte Funktionen" : "Automatically added functions", payload.autoAddedFunctions),
      "", de ? "Preisübersicht:" : "Pricing overview:", payload.pricingSummary || "—",
    ] : []),
    ...(uploadedFileNames.length ? ["", de ? "Als E-Mail-Anhang beigefügte Dateien:" : "Files attached to this email:", ...uploadedFileNames] : []),
  ].join("\n");

  try {
    const result = await deliverFormEmails({
      language: de ? "de" : "en",
      name: payload.contactName.trim(),
      email: payload.email!.trim().toLowerCase(),
      phone: payload.phone?.trim(),
      subject: requestTitle,
      details,
      requestId: draftId,
      attachments: emailAttachments,
      confirmationDetails: category === "website" ? payload.pricingSummary : undefined,
    });
    return json({ ok: true, id: draftId, confirmationSent: result.confirmationSent }, 201);
  } catch (error) {
    if (error instanceof EmailServiceConfigurationError) console.error("Email service is not configured", error.message);
    else console.error("Project request notification failed", error);
    return json({ error: de ? "Die Anfrage wurde gespeichert, die Benachrichtigung konnte aber nicht gesendet werden. Bitte schreiben Sie zusätzlich an info@centof.ai." : "The enquiry was saved, but the notification could not be sent. Please also email info@centof.ai." }, 502);
  }
}
