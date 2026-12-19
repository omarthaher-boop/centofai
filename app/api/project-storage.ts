import { env } from "cloudflare:workers";

export type ProjectEnv = {
  DB: D1Database;
  BUCKET: R2Bucket;
};

export function projectEnv() {
  const bindings = env as unknown as Partial<ProjectEnv>;
  if (!bindings.DB || !bindings.BUCKET) throw new Error("Project storage is unavailable.");
  return bindings as ProjectEnv;
}

export async function sha256(value: string) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(24));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function safeFileName(name: string) {
  return name.normalize("NFKD").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/-+/g, "-").slice(-120) || "file";
}
