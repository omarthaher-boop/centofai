"use client";

import LanguageMenu from "./language-menu";
import type { Language } from "./home-experience";
import BrandLogo from "./brand-logo";
import WebsiteProjectWizard from "./website-project-wizard";
import ProjectThemeToggle from "./project-theme-toggle";
import MobileAppProjectWizard from "./mobile-app-project-wizard";
import AiToolProjectWizard from "./ai-tool-project-wizard";
import ProjectSolutionCards, { type SolutionType } from "./project-solution-cards";
import { useCountryPricing } from "./country-pricing";
import PartnershipModels, { type CollaborationModel } from "./partnership-models";

export type ProjectBuilderView = "select" | "website" | "mobile-app" | "ai-tool";

const paths = {
  de: {
    select: "/de/projekt-starten",
    website: "/de/projekt-starten/website",
    "mobile-app": "/de/projekt-starten/mobile-app",
    "ai-tool": "/de/projekt-starten/ki-tool",
  },
  en: {
    select: "/en/start-project",
    website: "/en/start-project/website",
    "mobile-app": "/en/start-project/mobile-app",
    "ai-tool": "/en/start-project/ai-tool",
  },
} as const;

const copy = {
  de: {
    back: "Zurück zur Website",
    switchLabel: "Sprache auswählen",
    eyebrow: "Projekt starten",
    title: "Was möchten Sie mit CentofAi entwickeln?",
    intro: "Wählen Sie die passende Projektart. Danach führen wir Sie Schritt für Schritt durch alle wichtigen Entscheidungen für eine klare erste Projektanfrage.",
    choose: "Projektart auswählen",
    cards: {
      website: { icon: "⌘", title: "Website", text: "Eine professionelle Website, Landingpage, Produktseite oder digitale Präsenz planen.", points: ["Preisgrundlage & Projektinfo", "Inhalte & Seiten", "Funktionen & Integrationen"], cta: "Website planen" },
      "mobile-app": { icon: "▣", title: "Mobile App", text: "Eine intuitive App für iOS und Android von der Idee bis zum Produktkonzept vorbereiten.", points: ["Zielgruppe & Plattformen", "App-Funktionen", "Launch & Weiterentwicklung"], cta: "App-Projekt öffnen" },
      "ai-tool": { icon: "✦", title: "KI-Tool", text: "Ein intelligentes Tool oder eine Automatisierung für einen konkreten Prozess konzipieren.", points: ["Problem & Workflow", "KI-Funktionen", "Daten & Integrationen"], cta: "KI-Projekt öffnen" },
    },
    note: "Ihre Angaben können zwischengespeichert und später ergänzt werden.",
  },
  en: {
    back: "Back to website",
    switchLabel: "Select language",
    eyebrow: "Start a project",
    title: "What would you like to build with CentofAi?",
    intro: "Choose the right project type. We then guide you through every important decision for a clear initial project enquiry.",
    choose: "Choose a project type",
    cards: {
      website: { icon: "⌘", title: "Website", text: "Plan a professional website, landing page, product site or digital presence.", points: ["Pricing basis & project info", "Content & pages", "Functions & integrations"], cta: "Plan a website" },
      "mobile-app": { icon: "▣", title: "Mobile app", text: "Prepare an intuitive iOS and Android app from the initial idea to a product concept.", points: ["Audience & platforms", "App functions", "Launch & evolution"], cta: "Open app project" },
      "ai-tool": { icon: "✦", title: "AI tool", text: "Design an intelligent tool or automation for a specific process.", points: ["Problem & workflow", "AI capabilities", "Data & integrations"], cta: "Open AI project" },
    },
    note: "Your information can be saved and completed later.",
  },
} as const;

function ProjectHeader({ language }: { language: Language }) {
  const c = copy[language];
  return <header className="project-builder-header">
    <BrandLogo language={language} />
    <a className="project-home-link" href={`/${language}`}>← {c.back}</a>
    <div className="project-header-actions">
      <ProjectThemeToggle language={language} />
      <LanguageMenu language={language} de={paths.de.select} en={paths.en.select} />
    </div>
  </header>;
}

function Selection({ language }: { language: Language }) {
  const c = copy[language];
  const pricing = useCountryPricing(language);
  const order: SolutionType[] = ["ai-tool", "website", "mobile-app"];
  const websiteDescription = language === "de"
    ? `Eine professionelle Website, Landingpage, Produktseite oder digitale Präsenz ${pricing.websitePackagePriceLabel} planen.`
    : `Plan a professional website, landing page, product site or digital presence ${pricing.websitePackagePriceLabel}.`;
  return <>
    <ProjectHeader language={language} />
    <main className="project-select-main">
      <div className="project-select-heading"><span>{c.eyebrow}</span><h1>{c.title}</h1><p>{c.intro}</p></div>
      <p className="project-select-label">01 · {c.choose}</p>
      <ProjectSolutionCards carousel={false} language={language} items={order.map((type) => ({ type, title: c.cards[type].title, description: type === "website" ? websiteDescription : c.cards[type].text, cta: c.cards[type].cta }))} />
      <p className="project-select-note">◇ {c.note}</p>
    </main>
  </>;
}

function ModelSelection({ language, projectType }: { language: Language; projectType: "mobile-app" | "ai-tool" }) {
  const back = language === "de" ? "Zurück zur Projektauswahl" : "Back to project selection";
  return <div className="project-builder-shell project-model-shell">
    <ProjectHeader language={language} />
    <main className="project-model-main">
      <a className="builder-back" href={paths[language].select}>← {back}</a>
      <PartnershipModels language={language} projectType={projectType} />
    </main>
  </div>;
}

export default function ProjectBuilderExperience({ language, view, model }: { language: Language; view: ProjectBuilderView; model?: CollaborationModel | null }) {
  if (view === "website") return <WebsiteProjectWizard language={language} />;
  if (view === "mobile-app") return model ? <MobileAppProjectWizard language={language} collaborationModel={model} /> : <ModelSelection language={language} projectType="mobile-app" />;
  if (view === "ai-tool") return model ? <AiToolProjectWizard language={language} collaborationModel={model} /> : <ModelSelection language={language} projectType="ai-tool" />;
  return <div className="project-builder-shell"><Selection language={language} /></div>;
}
