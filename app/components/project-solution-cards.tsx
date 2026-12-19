import SwipeGallery from "./swipe-gallery";
import type { Language } from "./home-experience";

export type SolutionType = "ai-tool" | "website" | "mobile-app";

export type SolutionCardItem = {
  type: SolutionType;
  title: string;
  description: string;
  cta: string;
};

const plannerPaths = {
  de: {
    "ai-tool": "/de/projekt-starten/ki-tool",
    website: "/de/projekt-starten/website",
    "mobile-app": "/de/projekt-starten/mobile-app",
  },
  en: {
    "ai-tool": "/en/start-project/ai-tool",
    website: "/en/start-project/website",
    "mobile-app": "/en/start-project/mobile-app",
  },
} as const;

const previewImages = {
  "ai-tool": { src: "/project-ai-tool-frameless-v2.webp", width: 2032, height: 774 },
  website: { src: "/project-website-frameless-v2.webp", width: 1965, height: 800 },
  "mobile-app": { src: "/project-mobile-app-frameless-v2.webp", width: 1796, height: 876 },
} as const;

const previewLabels = {
  de: {
    "ai-tool": "Realistische Vorschau eines CentofAi KI-Tools mit Workflow und Analyse-Dashboard",
    website: "Realistische Vorschau einer professionellen CentofAi Website",
    "mobile-app": "Realistische Vorschau einer mobilen CentofAi App mit Performance-Dashboard",
  },
  en: {
    "ai-tool": "Realistic preview of a CentofAi AI tool with workflow and analytics dashboard",
    website: "Realistic preview of a professional CentofAi website",
    "mobile-app": "Realistic preview of a CentofAi mobile app with a performance dashboard",
  },
} as const;

export function ProjectSolutionImage({ type, language, priority = false }: { type: SolutionType; language: Language; priority?: boolean }) {
  return <img {...previewImages[type]} alt={previewLabels[language][type]} loading={priority ? "eager" : "lazy"} decoding="async" fetchPriority={priority ? "high" : "auto"} />;
}

function Preview({ type, language }: { type: SolutionType; language: Language }) {
  return <div className={`solution-preview solution-reference-preview solution-reference-${type}`}>
    <ProjectSolutionImage type={type} language={language} />
  </div>;
}

export default function ProjectSolutionCards({ language, items, paths, carousel = true }: { language: Language; items: SolutionCardItem[]; paths?: Record<SolutionType, string>; carousel?: boolean }) {
  const cards = items.map((item) => <a className={`solution-card solution-${item.type}`} href={(paths ?? plannerPaths[language])[item.type]} key={item.type}>
      <Preview type={item.type} language={language} />
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <span className="solution-card-link"><b>{item.cta}</b></span>
    </a>);
  return carousel ? <SwipeGallery language={language} label={language === "de" ? "Leistungen" : "Services"}>{cards}</SwipeGallery> : <div className="solution-card-grid">{cards}</div>;
}
