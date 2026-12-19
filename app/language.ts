import { cookies, headers } from "next/headers";
import type { SeoLanguage } from "./seo";
import { firstValidCountry, languageForVisitor } from "./language-routing";

export async function preferredLanguage(): Promise<SeoLanguage> {
  const cookieStore = await cookies();
  const saved = cookieStore.get("centof-language")?.value;
  if (saved === "de" || saved === "en") return saved;
  const requestHeaders = await headers();
  const country = firstValidCountry([
    requestHeaders.get("cf-ipcountry"),
    requestHeaders.get("x-vercel-ip-country"),
    requestHeaders.get("cloudfront-viewer-country"),
    requestHeaders.get("x-country-code"),
    requestHeaders.get("x-geo-country"),
    requestHeaders.get("x-country"),
  ]);
  return languageForVisitor(country, requestHeaders.get("accept-language"));
}
