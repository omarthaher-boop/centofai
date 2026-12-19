import { deliverFormEmails, EmailServiceConfigurationError, type EmailAttachment } from "../email-service";
import { projectEnv, randomToken, safeFileName, sha256 } from "../project-storage";

type Payload = { name?: string; email?: string; company?: string; projectType?: string; model?: string; description?: string; consent?: boolean; language?: "de" | "en" };
const allowedTypes = new Set(["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/vnd.ms-powerpoint", "application/vnd.openxmlformats-officedocument.presentationml.presentation", "application/vnd.ms-excel", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "text/csv", "image/png", "image/jpeg", "image/webp", "text/plain", "application/zip", "application/x-zip-compressed"]);
const projectTypes = new Set(["app", "ai-tool", "app-ai", "open"]);
const models = new Set(["full-ownership", "co-build", "idea-partner", "unsure"]);

function json(data: unknown, status = 200) { return Response.json(data, { status, headers: { "cache-control": "no-store" } }); }
function toBase64(buffer: ArrayBuffer) { const bytes = new Uint8Array(buffer); let binary = ""; for (let offset = 0; offset < bytes.length; offset += 0x8000) binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000)); return btoa(binary); }

export async function POST(request: Request) {
  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > 11 * 1024 * 1024) return json({ error: "Die Anfrage ist zu groß. / The enquiry is too large." }, 413);
  let form: FormData; let payload: Payload | null;
  try { form = await request.formData(); payload = JSON.parse(String(form.get("payload") || "null")) as Payload | null; } catch { return json({ error: "Ungültige Anfrage. / Invalid enquiry." }, 400); }
  const de = payload?.language !== "en";
  const name = payload?.name?.trim() ?? ""; const email = payload?.email?.trim().toLowerCase() ?? ""; const company = payload?.company?.trim() ?? ""; const description = payload?.description?.trim() ?? ""; const projectType = payload?.projectType ?? ""; const model = payload?.model ?? "unsure";
  if (!payload?.consent || name.length < 2 || name.length > 120 || !/^\S+@\S+\.\S+$/.test(email) || email.length > 254 || company.length > 180 || description.length < 20 || description.length > 12000 || !projectTypes.has(projectType) || !models.has(model)) return json({ error: de ? "Bitte prüfen Sie Ihre Angaben und füllen Sie alle Pflichtfelder aus." : "Please check your details and complete all required fields." }, 400);
  const item = form.get("file"); const file = item instanceof File && item.size > 0 ? item : null;
  if (file && (file.size > 10 * 1024 * 1024 || !allowedTypes.has(file.type))) return json({ error: de ? "Die Datei wird nicht unterstützt oder ist größer als 10 MB." : "The file is unsupported or larger than 10 MB." }, 400);

  const { DB, BUCKET } = projectEnv(); const requestId = crypto.randomUUID(); const now = Date.now(); const data = { ...payload, name, email, company, description };
  await DB.prepare("INSERT INTO project_drafts (id, edit_token_hash, category, language, data, status, created_at, updated_at, submitted_at) VALUES (?, ?, 'initial-consultation', ?, ?, 'submitted', ?, ?, ?)").bind(requestId, await sha256(randomToken()), de ? "de" : "en", JSON.stringify(data), now, now, now).run();
  const attachments: EmailAttachment[] = []; let fileLine = "—";
  if (file) { const fileId = crypto.randomUUID(); const token = randomToken(); const bytes = await file.arrayBuffer(); const storageKey = `project-requests/initial-consultation/${requestId}/${fileId}-${safeFileName(file.name)}`; await BUCKET.put(storageKey, bytes, { httpMetadata: { contentType: file.type || "application/octet-stream" }, customMetadata: { draftId: requestId, originalName: file.name } }); await DB.prepare("INSERT INTO project_files (id, draft_id, download_token_hash, storage_key, original_name, content_type, size, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").bind(fileId, requestId, await sha256(token), storageKey, file.name, file.type || "application/octet-stream", file.size, now).run(); attachments.push({ filename: file.name, content: toBase64(bytes) }); fileLine = `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`; }
  const typeLabels: Record<string, [string, string]> = { app: ["App", "App"], "ai-tool": ["KI-Tool", "AI tool"], "app-ai": ["App mit KI-Funktionen", "App with AI features"], open: ["Noch offen", "Not sure yet"] };
  const modelLabels: Record<string, string> = { "full-ownership": "Full Ownership", "co-build": "Co-Build Partnership", "idea-partner": "Idea Partner", unsure: de ? "Noch unsicher" : "Not sure yet" };
  const subject = de ? "Neue Anfrage für ein Erstgespräch" : "New initial consultation enquiry";
  const details = [subject, "", `Name: ${name}`, `${de ? "E-Mail" : "Email"}: ${email}`, `${de ? "Unternehmen" : "Company"}: ${company || "—"}`, `${de ? "Projektart" : "Project type"}: ${typeLabels[projectType][de ? 0 : 1]}`, `${de ? "Gewünschtes Modell" : "Preferred model"}: ${modelLabels[model]}`, `${de ? "Anhang" : "Attachment"}: ${fileLine}`, "", `${de ? "Beschreibung der Idee" : "Idea description"}:`, description].join("\n");
  try { const result = await deliverFormEmails({ language: de ? "de" : "en", name, email, subject, details, requestId, attachments }); return json({ ok: true, id: requestId, confirmationSent: result.confirmationSent }, 201); } catch (error) { if (error instanceof EmailServiceConfigurationError) console.error("Email service is not configured", error.message); else console.error("Initial consultation delivery failed", error); return json({ error: de ? "Die Anfrage wurde gespeichert, die Benachrichtigung konnte aber nicht gesendet werden. Bitte schreiben Sie zusätzlich an info@centof.ai." : "The enquiry was saved, but the notification could not be sent. Please also email info@centof.ai." }, 502); }
}
