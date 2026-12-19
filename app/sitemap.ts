import type { MetadataRoute } from "next";
import { SEO_PAGES, pageUrl } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-09-16T00:00:00.000Z");
  const pages = SEO_PAGES
    .filter((page) => !["fahrtdoc", "imprint", "privacy"].includes(page.id))
    .flatMap((page) => (["de", "en"] as const).map((language) => ({
    url: `https://centof.ai${pageUrl(language, page.paths[language])}`,
    lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
    alternates: {
      languages: {
        de: `https://centof.ai${pageUrl("de", page.paths.de)}`,
        en: `https://centof.ai${pageUrl("en", page.paths.en)}`,
      },
    },
    })));
  return [...pages, {
    url: "https://centof.ai/de/produkte/centoly",
    lastModified: new Date("2026-12-06T00:00:00.000Z"),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }];
}
