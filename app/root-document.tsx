import BrandTextAccent from "./components/brand-text-accent";
import type { ReactNode } from "react";
import type { SeoLanguage } from "./seo";

export default function RootDocument({ language, children }: { language: SeoLanguage; children: ReactNode }) {
  return (
    <html lang={language} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('centof-theme');document.documentElement.dataset.theme=s==='light'?'light':'dark';}catch(e){document.documentElement.dataset.theme='dark';}})();`,
          }}
        />
      </head>
      <body>{children}<BrandTextAccent /></body>
    </html>
  );
}
