import BrandTextAccent from "./components/brand-text-accent";
import type { ReactNode } from "react";
import type { SeoLanguage } from "./seo";

export default function RootDocument({ language, children }: { language: SeoLanguage; children: ReactNode }) {
  return (
    <html lang={language} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('centof-theme');document.documentElement.dataset.theme=s==='light'?'light':'dark';}catch(e){document.documentElement.dataset.theme='dark';}if(/^\\/(de|en)?\\/?$/.test(location.pathname)){var p=document.createElement('link');p.rel='preload';p.as='image';p.href='/centofai-home-hero-copper-'+document.documentElement.dataset.theme+'.webp';p.fetchPriority='high';document.head.appendChild(p);}})();`,
          }}
        />
      </head>
      <body>{children}<BrandTextAccent /></body>
    </html>
  );
}
