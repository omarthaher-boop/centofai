import type { Metadata } from "next";

export type SeoLanguage = "de" | "en";

type SeoPage = {
  id: string;
  paths: Record<SeoLanguage, string>;
  titles: Record<SeoLanguage, string>;
  descriptions: Record<SeoLanguage, string>;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
};

export const SEO_PAGES: readonly SeoPage[] = [
 {id: "discover", paths:{de:"entdecken",en:"discover"}, titles:{de:"Mehr entdecken — CentofAi",en:"Discover more — CentofAi"}, descriptions:{de:"Entdecken Sie Leistungen, Produkte und Arbeitsweise von CentofAi.",en:"Explore the services, products and approach of CentofAi."},priority:0.8,changeFrequency:"monthly"},
  {
    id: "home",
    paths: { de: "", en: "" },
    titles: { de: "CentofAi", en: "CentofAi" },
    descriptions: {
      de: "CentofAi entwickelt individuelle Websites, mobile Apps und KI-gestützte Tools – mit menschlicher Strategie und konsequenter Qualitätskontrolle.",
      en: "CentofAi develops custom websites, mobile apps and AI-powered tools—with human strategy and rigorous quality control.",
    },
    priority: 1,
    changeFrequency: "weekly",
  },
  {
    id: "services",
    paths: { de: "leistungen", en: "services" },
    titles: { de: "Digitale Leistungen — CentofAi", en: "Digital Services — CentofAi" },
    descriptions: {
      de: "Digitale Tools, professionelle Websites und mobile Apps – individuell entwickelt mit KI und menschlicher Qualitätskontrolle.",
      en: "Digital tools, professional websites and mobile apps – individually built with AI and human quality control.",
    },
    priority: 0.9,
    changeFrequency: "monthly",
  },
  {
    id: "digital-tools",
    paths: { de: "leistungen/digitale-tools", en: "services/digital-tools" },
    titles: { de: "Digitale Tools & Automatisierung — CentofAi", en: "Digital Tools & Automation — CentofAi" },
    descriptions: {
      de: "Individuelle Web-Tools, Automatisierungen und KI-Funktionen für klare Daten, bessere Abläufe und wiederkehrende Aufgaben.",
      en: "Custom web tools, automations and AI functions for clearer data, better workflows and recurring tasks.",
    },
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    id: "websites",
    paths: { de: "leistungen/websites", en: "services/websites" },
    titles: { de: "Professionelle Websites erstellen — CentofAi", en: "Professional Website Development — CentofAi" },
    descriptions: {
      de: "Moderne, schnelle und responsive Websites mit klarer Nutzerführung, starker Marke und transparenter Preisstruktur.",
      en: "Modern, fast and responsive websites with clear user journeys, strong branding and transparent pricing.",
    },
    priority: 0.9,
    changeFrequency: "monthly",
  },
  {
    id: "mobile-apps",
    paths: { de: "leistungen/mobile-apps", en: "services/mobile-apps" },
    titles: { de: "Mobile Apps für iOS & Android — CentofAi", en: "Mobile Apps for iOS & Android — CentofAi" },
    descriptions: {
      de: "Intuitive mobile Anwendungen für iOS und Android – vom Produktkonzept bis zur einsatzfähigen App.",
      en: "Intuitive mobile applications for iOS and Android – from product concept to a production-ready app.",
    },
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    id: "products",
    paths: { de: "produkte", en: "products" },
    titles: { de: "Digitale Produkte — CentofAi", en: "Digital Products — CentofAi" },
    descriptions: {
      de: "Eigene digitale Produkte von CentofAi – entwickelt für konkrete Aufgaben, klare Nutzung und langfristige Erweiterbarkeit.",
      en: "Digital products by CentofAi – developed for specific tasks, clear use and long-term extensibility.",
    },
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    id: "fahrtdoc",
    paths: { de: "produkte/fahrtdoc", en: "products/fahrtdoc" },
    titles: { de: "FahrtDoc: Fahrten automatisch erfassen", en: "FahrtDoc: Automatic Journey Tracking" },
    descriptions: {
      de: "FahrtDoc erfasst, kategorisiert und dokumentiert private, berufliche und geschäftliche Fahrten übersichtlich für iOS und Android.",
      en: "FahrtDoc captures, categorises and documents personal, commuting and business journeys clearly on iOS and Android.",
    },
    priority: 0.85,
    changeFrequency: "weekly",
  },
  {
    id: "process",
    paths: { de: "arbeitsweise", en: "how-we-work" },
    titles: { de: "Arbeitsweise & Projektprozess — CentofAi", en: "How We Work & Project Process — CentofAi" },
    descriptions: {
      de: "Der CentofAi-Projektprozess: acht transparente Phasen von Analyse und Konzeption bis zu Tests, Veröffentlichung und Weiterentwicklung.",
      en: "The CentofAi project process: eight transparent phases from discovery and concept to testing, launch and evolution.",
    },
    priority: 0.75,
    changeFrequency: "monthly",
  },
  {
    id: "about",
    paths: { de: "ueber-uns", en: "about" },
    titles: { de: "Über CentofAi: KI + Mensch", en: "About CentofAi: AI + Human" },
    descriptions: {
      de: "CentofAi begleitet Unternehmen, Selbstständige und Ideengeber von Konzeption und Design bis zu Umsetzung, Pflege und Optimierung.",
      en: "CentofAi supports businesses, self-employed professionals and idea owners from concept and design to delivery, maintenance and optimisation.",
    },
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    id: "contact",
    paths: { de: "kontakt", en: "contact" },
    titles: { de: "Kontakt & Projektanfrage — CentofAi", en: "Contact & Project Enquiry — CentofAi" },
    descriptions: {
      de: "Beschreiben Sie Ihre Idee für eine Website, App oder ein KI-Tool und erhalten Sie in der Regel innerhalb von 1–2 Werktagen eine erste Einschätzung.",
      en: "Tell us about your website, app or AI-tool idea and usually receive an initial assessment within 1–2 working days.",
    },
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    id: "initial-consultation",
    paths: { de: "erstgespraech", en: "initial-consultation" },
    titles: { de: "App- oder KI-Idee unverbindlich besprechen — CentofAi", en: "Discuss Your App or AI Idea — CentofAi" },
    descriptions: {
      de: "Besprechen Sie Ihre App- oder KI-Idee mit CentofAi und finden Sie das passende individuelle Entwicklungs- oder Partnerschaftsmodell.",
      en: "Discuss your app or AI idea with CentofAi and find the right individual development or partnership model.",
    },
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    id: "start-project",
    paths: { de: "projekt-starten", en: "start-project" },
    titles: { de: "Digitales Projekt starten — CentofAi", en: "Start a Digital Project — CentofAi" },
    descriptions: {
      de: "Wählen Sie Website, Mobile App oder KI-Tool und planen Sie Ihre Projektanfrage Schritt für Schritt.",
      en: "Choose a website, mobile app or AI tool and prepare your project enquiry step by step.",
    },
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    id: "start-website",
    paths: { de: "projekt-starten/website", en: "start-project/website" },
    titles: { de: "Website planen & Preis berechnen — CentofAi", en: "Plan a Website & Estimate Pricing — CentofAi" },
    descriptions: {
      de: "Planen Sie Inhalte und Funktionen Ihrer Website mit standortabhängigen einmaligen und monatlichen Preisen.",
      en: "Plan your website content and functions with location-based one-time and monthly pricing.",
    },
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    id: "start-mobile-app",
    paths: { de: "projekt-starten/mobile-app", en: "start-project/mobile-app" },
    titles: { de: "Mobile-App-Projekt planen — CentofAi", en: "Plan a Mobile App Project — CentofAi" },
    descriptions: {
      de: "Definieren Sie Zielgruppe, Plattformen, Design und Funktionen Ihrer Mobile App für iOS und Android.",
      en: "Define the audience, platforms, design and functions of your mobile app for iOS and Android.",
    },
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    id: "start-ai-tool",
    paths: { de: "projekt-starten/ki-tool", en: "start-project/ai-tool" },
    titles: { de: "KI-Tool & Automatisierung planen — CentofAi", en: "Plan an AI Tool & Automation — CentofAi" },
    descriptions: {
      de: "Planen Sie ein individuelles KI-Tool mit passenden Datenquellen, Integrationen, Funktionen und Datenschutzanforderungen.",
      en: "Plan a custom AI tool with suitable data sources, integrations, functions and privacy requirements.",
    },
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    id: "imprint",
    paths: { de: "impressum", en: "legal-notice" },
    titles: { de: "Impressum — CentofAi", en: "Legal Notice — CentofAi" },
    descriptions: {
      de: "Anbieterkennzeichnung und rechtliche Informationen zu CentofAi.",
      en: "Provider identification and legal information for CentofAi.",
    },
    priority: 0.2,
    changeFrequency: "yearly",
  },
  {
    id: "privacy",
    paths: { de: "datenschutz", en: "privacy" },
    titles: { de: "Datenschutzerklärung — CentofAi", en: "Privacy Policy — CentofAi" },
    descriptions: {
      de: "Informationen zur Verarbeitung personenbezogener Daten und zu Ihren Datenschutzrechten bei CentofAi.",
      en: "Information about personal data processing and your privacy rights at CentofAi.",
    },
    priority: 0.2,
    changeFrequency: "yearly",
  },
] as const;

export function pageUrl(language: SeoLanguage, route: string) {
  return `/${language}${route ? `/${route}` : ""}`;
}

export function findSeoPage(language: SeoLanguage, route: string) {
  return SEO_PAGES.find((page) => page.paths[language] === route);
}

export function createPageMetadata(language: SeoLanguage, route: string): Metadata {
  const page = findSeoPage(language, route);
  if (!page) return {
    title: language === "de" ? "Seite nicht gefunden — CentofAi" : "Page Not Found — CentofAi",
    robots: { index: false, follow: true },
  };

  const canonical = pageUrl(language, page.paths[language]);
  const germanUrl = pageUrl("de", page.paths.de);
  const englishUrl = pageUrl("en", page.paths.en);
  const title = page.titles[language];
  const description = page.descriptions[language];
  const excludedFromDiscovery = ["fahrtdoc", "imprint", "privacy"].includes(page.id);
  const fahrtdocImage = "https://centof.ai/fahrtdoc-logo.jpeg";
  const image = page.id === "fahrtdoc"
    ? { url: fahrtdocImage, width: 1024, height: 1024, alt: "FahrtDoc" }
    : { url: "/og.png", width: 1200, height: 630, alt: "CentofAi — Human clarity. AI power." };

  return {
    title,
    description,
    robots: excludedFromDiscovery
      ? page.id === "fahrtdoc"
        ? {
            index: false,
            follow: false,
            googleBot: { index: false, follow: false, noimageindex: true },
          }
        : {
            index: false,
            follow: true,
            googleBot: { index: false, follow: true },
          }
      : { index: true, follow: true, googleBot: { nosnippet: true } },
    alternates: {
      canonical,
      languages: { de: germanUrl, en: englishUrl, "x-default": "/" },
    },
    openGraph: {
      type: "website",
      siteName: "CentofAi",
      title,
      description,
      url: canonical,
      locale: language === "de" ? "de_DE" : "en_US",
      alternateLocale: [language === "de" ? "en_US" : "de_DE"],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [page.id === "fahrtdoc" ? fahrtdocImage : "/og.png"],
    },
  };
}

export function globalStructuredData(language: SeoLanguage) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://centof.ai/#organization",
      name: "CentofAi",
      url: "https://centof.ai",
      logo: {
        "@type": "ImageObject",
        "@id": "https://centof.ai/#logo",
        url: "https://centof.ai/centofai-browser-icon-blue-v2.png",
        contentUrl: "https://centof.ai/centofai-browser-icon-blue-v2.png",
        width: 512,
        height: 512,
        caption: "CentofAi",
      },
      image: { "@id": "https://centof.ai/#logo" },
      email: "info@centof.ai",
      slogan: language === "de" ? "Mit KI gebaut. Von Menschen perfektioniert." : "Built with AI. Perfected by people.",
      knowsAbout: language === "de"
        ? ["Webentwicklung", "Mobile App-Entwicklung", "KI-gestützte Tools", "UX-Design", "Digitale Produktentwicklung"]
        : ["Web development", "Mobile app development", "AI-powered tools", "UX design", "Digital product development"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: language === "de" ? "Digitale Leistungen von CentofAi" : "CentofAi digital services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: language === "de" ? "Professionelle Websites" : "Professional websites",
              url: `https://centof.ai${pageUrl(language, language === "de" ? "leistungen/websites" : "services/websites")}`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: language === "de" ? "Mobile Apps" : "Mobile apps",
              url: `https://centof.ai${pageUrl(language, language === "de" ? "leistungen/mobile-apps" : "services/mobile-apps")}`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: language === "de" ? "Digitale Tools und Automatisierung" : "Digital tools and automation",
              url: `https://centof.ai${pageUrl(language, language === "de" ? "leistungen/digitale-tools" : "services/digital-tools")}`,
            },
          },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://centof.ai/#website",
      url: "https://centof.ai",
      name: "CentofAi",
      inLanguage: language,
      publisher: { "@id": "https://centof.ai/#organization" },
    },
  ];
}

function breadcrumbItems(language: SeoLanguage, route: string, currentName: string) {
  const homeName = language === "de" ? "Startseite" : "Home";
  const items: Array<Record<string, unknown>> = [
    { "@type": "ListItem", position: 1, name: homeName, item: `https://centof.ai/${language}` },
  ];
  const parent = route.startsWith("leistungen/") || route.startsWith("services/")
    ? findSeoPage(language, language === "de" ? "leistungen" : "services")
    : route.startsWith("produkte/") || route.startsWith("products/")
      ? findSeoPage(language, language === "de" ? "produkte" : "products")
      : route.startsWith("projekt-starten/") || route.startsWith("start-project/")
        ? findSeoPage(language, language === "de" ? "projekt-starten" : "start-project")
        : undefined;
  if (parent) {
    items.push({ "@type": "ListItem", position: 2, name: parent.titles[language].replace(/ — CentofAi$/, ""), item: `https://centof.ai${pageUrl(language, parent.paths[language])}` });
  }
  items.push({ "@type": "ListItem", position: items.length + 1, name: currentName, item: `https://centof.ai${pageUrl(language, route)}` });
  return items;
}

export function pageStructuredData(language: SeoLanguage, route: string) {
  const page = findSeoPage(language, route);
  if (!page) return [];
  const name = page.titles[language].replace(/ — CentofAi$/, "");
  const canonical = `https://centof.ai${pageUrl(language, route)}`;
  const data: Array<Record<string, unknown>> = [
    {
      "@context": "https://schema.org",
      "@type": page.id === "about" ? "AboutPage" : "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name,
      description: page.descriptions[language],
      inLanguage: language,
      isPartOf: { "@id": "https://centof.ai/#website" },
      about: { "@id": "https://centof.ai/#organization" },
      publisher: { "@id": "https://centof.ai/#organization" },
    },
  ];

  if (page.id !== "home") {
    data.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbItems(language, route, name),
    });
  }

  if (["digital-tools", "websites", "mobile-apps"].includes(page.id)) {
    data.push({
      "@context": "https://schema.org",
      "@type": "Service",
      name,
      description: page.descriptions[language],
      url: canonical,
      provider: { "@id": "https://centof.ai/#organization" },
      areaServed: "Worldwide",
    });
  }
  return data;
}
