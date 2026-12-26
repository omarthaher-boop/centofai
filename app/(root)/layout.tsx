import type { Metadata } from "next";
import "../globals.css";
import "../theme-catalog.css";
import "../brand-copper.css";
import "../studio-editorial.css";
import "../home-showcase.css";
import "../mobile-overview.css";
import RootDocument from "../root-document";

export const metadata: Metadata = {
  metadataBase: new URL("https://centof.ai"),
  title: "CentofAi",
  robots: { index: false, follow: true },
  icons: {
    icon: [{ url: "/centofai-browser-icon-blue-v2.png", type: "image/png", sizes: "512x512" }],
    shortcut: "/centofai-browser-icon-blue-v2.png",
    apple: [{ url: "/centofai-apple-touch-blue-v2.png", type: "image/png", sizes: "180x180" }],
  },
};

export default function RedirectRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument language="de">{children}</RootDocument>;
}
