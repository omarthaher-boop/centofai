import type { Metadata } from "next";
import "../../globals.css";
import "../../theme-catalog.css";
import "../../brand-copper.css";
import "../../studio-editorial.css";
import "../../home-showcase.css";
import "../../mobile-overview.css";
import RootDocument from "../../root-document";
import { globalStructuredData, type SeoLanguage } from "../../seo";

export const metadata: Metadata = {
  metadataBase: new URL("https://centof.ai"),
  icons: {
    icon: [{ url: "/centofai-favicon-copper.png", type: "image/png", sizes: "512x512" }],
    shortcut: "/centofai-favicon-copper.png",
    apple: [{ url: "/centofai-favicon-copper.png", type: "image/png", sizes: "512x512" }],
  },
};

export default async function LanguageLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ language: string }> }>) {
  const { language: routeLanguage } = await params;
  const language: SeoLanguage = routeLanguage === "en" ? "en" : "de";
  const structuredData = globalStructuredData(language);
  return (
    <RootDocument language={language}>
      {structuredData.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }}
        />
      ))}
      {children}
    </RootDocument>
  );
}
