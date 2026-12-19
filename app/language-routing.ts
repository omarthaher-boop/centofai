import type { SeoLanguage } from "./seo";

const germanCountries = new Set(["DE", "AT", "CH", "LI"]);

export function normalizeCountry(value: string | null | undefined): string | null {
  const country = value?.trim().toUpperCase() ?? "";
  return /^[A-Z]{2}$/.test(country) ? country : null;
}

export function firstValidCountry(values: Array<string | null | undefined>): string | null {
  for (const value of values) {
    const country = normalizeCountry(value);
    if (country) return country;
  }
  return null;
}

function languageFromBrowserPreference(acceptLanguage: string | null | undefined): SeoLanguage {
  const preferences = (acceptLanguage ?? "")
    .split(",")
    .map((entry, index) => {
      const [locale = "", ...parameters] = entry.trim().split(";");
      const qualityParameter = parameters.find((parameter) => parameter.trim().startsWith("q="));
      const quality = qualityParameter ? Number.parseFloat(qualityParameter.trim().slice(2)) : 1;
      return { locale: locale.toLowerCase(), quality: Number.isFinite(quality) ? quality : 0, index };
    })
    .filter(({ locale }) => locale)
    .sort((a, b) => b.quality - a.quality || a.index - b.index);

  for (const { locale } of preferences) {
    if (locale === "de" || locale.startsWith("de-")) return "de";
    if (locale === "en" || locale.startsWith("en-")) return "en";
  }
  return "en";
}

export function languageForVisitor(
  country: string | null | undefined,
  acceptLanguage?: string | null,
): SeoLanguage {
  const normalizedCountry = normalizeCountry(country);
  if (normalizedCountry) return germanCountries.has(normalizedCountry) ? "de" : "en";
  return languageFromBrowserPreference(acceptLanguage);
}
