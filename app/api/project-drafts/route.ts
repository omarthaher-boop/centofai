import { projectEnv, randomToken, sha256 } from "../project-storage";

type DraftRequest = {
  id?: string;
  token?: string;
  category?: string;
  language?: string;
  data?: unknown;
};

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "cache-control": "no-store" } });
}

const categories = new Set(["website", "mobile-app", "ai-tool"]);
const MAX_DRAFT_BODY_BYTES = 256 * 1024;

export async function GET(request: Request) {
  const { DB } = projectEnv();
  const url = new URL(request.url);
  const id = url.searchParams.get("id") ?? "";
  const token = url.searchParams.get("token") ?? "";
  if (!id || !token) return json({ error: "Missing draft credentials." }, 400);
  const row = await DB.prepare("SELECT edit_token_hash, data, status FROM project_drafts WHERE id = ?").bind(id).first<{ edit_token_hash: string; data: string; status: string }>();
  if (!row || row.edit_token_hash !== await sha256(token)) return json({ error: "Draft not found." }, 404);
  return json({ id, data: JSON.parse(row.data), status: row.status });
}

export async function POST(request: Request) {
  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_DRAFT_BODY_BYTES) {
    return json({ error: "Draft is too large." }, 413);
  }
  const rawBody = await request.text().catch(() => "");
  if (new TextEncoder().encode(rawBody).byteLength > MAX_DRAFT_BODY_BYTES) {
    return json({ error: "Draft is too large." }, 413);
  }
  const body = (() => {
    try {
      return JSON.parse(rawBody) as DraftRequest;
    } catch {
      return null;
    }
  })();
  if (!body?.data || !body.category || !categories.has(body.category) || (body.language !== "de" && body.language !== "en")) return json({ error: "Invalid draft." }, 400);
  const { DB } = projectEnv();
  const now = Date.now();
  if (body.id && body.token) {
    const current = await DB.prepare("SELECT edit_token_hash FROM project_drafts WHERE id = ?").bind(body.id).first<{ edit_token_hash: string }>();
    if (!current || current.edit_token_hash !== await sha256(body.token)) return json({ error: "Draft not found." }, 404);
    await DB.prepare("UPDATE project_drafts SET data = ?, category = ?, language = ?, updated_at = ? WHERE id = ?").bind(JSON.stringify(body.data), body.category, body.language, now, body.id).run();
    return json({ id: body.id, token: body.token });
  }
  const id = crypto.randomUUID();
  const token = randomToken();
  await DB.prepare("INSERT INTO project_drafts (id, edit_token_hash, category, language, data, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, 'draft', ?, ?)")
    .bind(id, await sha256(token), body.category, body.language, JSON.stringify(body.data), now, now).run();
  return json({ id, token }, 201);
}
