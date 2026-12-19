import { projectEnv, sha256 } from "../../project-storage";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(request: Request, context: RouteContext) {
  const { DB, BUCKET } = projectEnv();
  const { id } = await context.params;
  const token = new URL(request.url).searchParams.get("token") ?? "";
  const row = await DB.prepare("SELECT download_token_hash, storage_key, original_name, content_type FROM project_files WHERE id = ?").bind(id).first<{ download_token_hash: string; storage_key: string; original_name: string; content_type: string }>();
  if (!row || !token || row.download_token_hash !== await sha256(token)) return new Response("Not found", { status: 404 });
  const object = await BUCKET.get(row.storage_key);
  if (!object) return new Response("Not found", { status: 404 });
  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("content-type", row.content_type || "application/octet-stream");
  headers.set("content-disposition", `attachment; filename*=UTF-8''${encodeURIComponent(row.original_name)}`);
  headers.set("cache-control", "private, no-store");
  return new Response(object.body, { headers });
}
