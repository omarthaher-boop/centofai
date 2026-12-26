"use client";
import MobileOverview from "./mobile-overview";
import MobileOverviewEnglish from "./mobile-overview-en";
import Link from "next/link";
import LanguageMenu from "./language-menu";

import { useEffect, useState } from "react";
import type { Language } from "./home-experience";
import SiteFooter from "./site-footer";
import BrandLogo from "./brand-logo";
import ProjectSolutionCards, { ProjectSolutionImage, type SolutionType } from "./project-solution-cards";
import WebsitePricing from "./website-pricing";
import useMobileMenuAccessibility from "./use-mobile-menu-accessibility";
import { safeLocalStorage } from "./browser-storage";

export type ServiceKey = "digital-tools" | "websites" | "mobile-apps";
export type ServicesView = "overview" | ServiceKey;
type Theme = "light" | "dark";

const servicePaths = {
  de: { overview: "/de/leistungen", "digital-tools": "/de/leistungen/digitale-tools", websites: "/de/leistungen/websites", "mobile-apps": "/de/leistungen/mobile-apps" },
  en: { overview: "/en/services", "digital-tools": "/en/services/digital-tools", websites: "/en/services/websites", "mobile-apps": "/en/services/mobile-apps" },
} as const;

const serviceProjectPaths = {
  de: { "digital-tools": "/de/projekt-starten/ki-tool", websites: "/de/projekt-starten/website", "mobile-apps": "/de/projekt-starten/mobile-app" },
  en: { "digital-tools": "/en/start-project/ai-tool", websites: "/en/start-project/website", "mobile-apps": "/en/start-project/mobile-app" },
} as const;

const serviceCardTypes: Record<ServiceKey, SolutionType> = {
  "digital-tools": "ai-tool",
  websites: "website",
  "mobile-apps": "mobile-app",
};

const shared = {
  de: {
    nav: ["Home", "Leistungen", "Produkte", "Arbeitsweise", "Über uns", "Kontakt"],
    contact: "Projekt starten", back: "Alle Leistungen", learnMore: "Leistung ansehen", related: "Weitere Leistungen",
    menu: "Navigation öffnen", language: "Sprache auswählen", light: "Helles Design aktivieren", dark: "Dunkles Design aktivieren",
    skip: "Zum Inhalt springen", footer: "Digitale Tools, Websites und mobile Apps – KI-beschleunigt und menschlich geführt.",
    closingEyebrow: "Ihr Projekt", closingTitle: "Welche digitale Lösung möchten Sie verwirklichen?",
    closingText: "Erzählen Sie uns von Ihrer Idee, Ihrem Problem oder einem bestehenden Produkt. Sie erhalten in der Regel innerhalb von 1–2 Werktagen eine persönliche erste Einschätzung.", closingCta: "Projekt starten",
  },
  en: {
    nav: ["Home", "Services", "Products", "How we work", "About", "Contact"],
    contact: "Start a project", back: "All services", learnMore: "Explore service", related: "Related services",
    menu: "Open navigation", language: "Select language", light: "Switch to light design", dark: "Switch to dark design",
    skip: "Skip to content", footer: "Digital tools, websites and mobile apps – AI-accelerated and human-led.",
    closingEyebrow: "Your project", closingTitle: "Which digital solution would you like to bring to life?",
    closingText: "Tell us about your idea, your challenge or an existing product. You will usually receive a personal initial assessment within 1–2 working days.", closingCta: "Start a project",
  },
} as const;

const overview = {
  de: {
    eyebrow: "Leistungen von CentofAi", title: "Digitale Produkte, die echte Aufgaben lösen.",
    intro: "Von einem klar abgegrenzten Tool bis zur vollständigen Website oder mobilen App: Wir planen, gestalten und entwickeln digitale Lösungen mit moderner KI und menschlicher Qualitätskontrolle.",
    imageAlt: "Visualisierung eines KI-gestützten Automationsprozesses mit Auslösern, Daten, Integrationen und Aktionen",
    proof: ["Individuell geplant", "Responsiv entwickelt", "Langfristig erweiterbar"],
    sectionEyebrow: "Drei Leistungsbereiche", sectionTitle: "Die passende Form für Ihre Idee.",
    sectionText: "Jede Leistung folgt derselben Grundidee: verständliche Ziele, klare Nutzerführung und eine technisch verlässliche Umsetzung.",
    valueEyebrow: "Ein gemeinsamer Anspruch", valueTitle: "Nicht einfach mehr Technik. Sondern eine bessere Lösung.",
    valueText: "Wir wählen Technologie, KI und Funktionsumfang passend zu Ihrem tatsächlichen Bedarf. Das Ergebnis soll nicht nur modern aussehen, sondern im Alltag verständlich und nützlich sein.",
    values: [["01", "Klarer Nutzen"], ["02", "Professionelles Design"], ["03", "Saubere Funktion"], ["04", "Erweiterbare Basis"]],
  },
  en: {
    eyebrow: "CentofAi services", title: "Digital products that solve real tasks.",
    intro: "From a focused digital tool to a complete website or mobile app: we plan, design and develop digital solutions with modern AI and human quality control.",
    imageAlt: "Visualisation of an AI-powered automation workflow with triggers, data, integrations and actions",
    proof: ["Individually planned", "Responsively built", "Designed to grow"],
    sectionEyebrow: "Three service areas", sectionTitle: "The right format for your idea.",
    sectionText: "Every service follows the same principle: clear goals, intuitive user journeys and technically reliable delivery.",
    valueEyebrow: "One shared standard", valueTitle: "Not simply more technology. A better solution.",
    valueText: "We select technology, AI and functionality according to your actual needs. The result should not only look modern, but remain clear and useful in everyday work.",
    values: [["01", "Clear value"], ["02", "Professional design"], ["03", "Reliable function"], ["04", "Extensible foundation"]],
  },
} as const;

const services = {
  de: {
    "digital-tools": {
      title: "Digitale Tools", short: "Individuelle Werkzeuge für bessere Abläufe, klare Daten und wiederkehrende Aufgaben.",
      eyebrow: "Digitale Tools & Automatisierung", headline: "Ein Tool, das genau zu Ihrer Aufgabe passt.",
      intro: "Wir entwickeln individuelle Web-Tools, interne Anwendungen und KI-gestützte Funktionen, wenn Standardsoftware zu kompliziert, zu unflexibel oder schlicht nicht passend ist.",
      audienceTitle: "Wann ein individuelles Tool sinnvoll ist", audience: ["Ein Prozess wird noch mit Tabellen, E-Mails oder mehreren Einzellösungen organisiert.", "Mitarbeitende müssen Informationen mehrfach übertragen oder kontrollieren.", "Eine bestehende Software bildet den eigenen Ablauf nicht sinnvoll ab."],
      capabilitiesTitle: "Was wir entwickeln können", capabilities: [["Interne Web-Tools", "Dashboards, Portale und übersichtliche Arbeitsoberflächen für Teams."], ["Prozessautomatisierung", "Wiederkehrende Schritte strukturieren und sinnvoll automatisieren."], ["KI-Integration", "KI-Funktionen gezielt in bestehende oder neue Abläufe integrieren."], ["Daten & Berichte", "Informationen erfassen, auswerten und verständlich darstellen."], ["Dokument-Workflows", "Dateien, Formulare, Freigaben und Exporte zentral organisieren."], ["Schnittstellen", "Geeignete Dienste und vorhandene Systeme miteinander verbinden."]],
      deliverTitle: "Was Sie erhalten", deliverText: "Eine verständliche, getestete Anwendung mit klarer Nutzerführung und einer technischen Basis, die später erweitert werden kann.",
      deliverables: ["Produkt- und Funktionskonzept", "Responsives Interface", "Entwicklung und Tests", "Dokumentierte Übergabe"],
      resultLabel: "Ziel", resultTitle: "Weniger Reibung. Mehr Überblick.", resultText: "Das Tool soll Zeit sparen, Fehler reduzieren und einen konkreten Arbeitsablauf nachvollziehbar verbessern.",
    },
    websites: {
      title: "Professionelle Websites", short: "Moderne Websites und Web-Erlebnisse, die Marke, Inhalt und Funktion überzeugend verbinden.",
      eyebrow: "Websites & Web-Erlebnisse", headline: "Ihre Website soll nicht nur gut aussehen. Sie soll überzeugen.",
      intro: "Wir entwickeln schnelle, responsive und klar strukturierte Websites, die Ihre Leistung verständlich machen, Vertrauen schaffen und Besucher gezielt zur nächsten Handlung führen.",
      audienceTitle: "Für wen wir Websites entwickeln", audience: ["Unternehmen und Selbstständige, die professioneller auftreten und besser gefunden werden möchten.", "Marken und Produkte, die eine klare digitale Präsentation benötigen.", "Bestehende Websites, deren Design, Struktur oder Funktion nicht mehr zeitgemäß ist."],
      capabilitiesTitle: "Welche Websites wir realisieren", capabilities: [["Unternehmenswebsites", "Klare Positionierung, Leistungen, Referenzen und Kontaktwege."], ["Landingpages", "Fokussierte Seiten für Produkte, Kampagnen oder konkrete Angebote."], ["Produktwebsites", "Digitale Produkte verständlich präsentieren und zur Nutzung führen."], ["Persönliche Marken", "Expertise, Persönlichkeit und Leistungen hochwertig darstellen."], ["Mehrsprachige Seiten", "Inhalte und Nutzerführung konsequent für mehrere Sprachen aufbauen."], ["Funktionale Webbereiche", "Formulare, Terminwege, Uploads oder individuelle Interaktionen integrieren."]],
      deliverTitle: "Was Sie erhalten", deliverText: "Eine professionelle Webpräsenz mit klarer Inhaltsarchitektur, konsistentem Design und zuverlässiger Darstellung auf allen wichtigen Geräten.",
      deliverables: ["Seiten- und Inhaltsstruktur", "Individuelles UI-Design", "Responsive Entwicklung", "SEO- und Performance-Basis"],
      resultLabel: "Ziel", resultTitle: "Mehr Klarheit. Mehr Vertrauen.", resultText: "Ihre Website erklärt schnell, wer Sie sind, welchen Wert Sie bieten und wie Interessenten den nächsten Schritt machen können.",
    },
    "mobile-apps": {
      title: "Mobile Apps", short: "Intuitive Apps für iOS und Android – vom Produktkonzept bis zur einsatzfähigen Anwendung.",
      eyebrow: "Mobile Apps für iOS & Android", headline: "Eine App, die Menschen gerne und zuverlässig nutzen.",
      intro: "Wir verbinden Produktstrategie, modernes Interface-Design und plattformübergreifende Entwicklung zu mobilen Anwendungen, die klar bedienbar und langfristig weiterentwickelbar sind.",
      audienceTitle: "Wann eine mobile App die richtige Lösung ist", audience: ["Die Anwendung soll unterwegs regelmäßig und besonders einfach genutzt werden.", "Gerätefunktionen wie Kamera, Standort, Benachrichtigungen oder Offline-Nutzung sind wichtig.", "Ein digitales Produkt soll für iOS und Android mit einer konsistenten Erfahrung verfügbar sein."],
      capabilitiesTitle: "Welche Apps wir entwickeln", capabilities: [["Business-Apps", "Mobile Arbeitsabläufe, Erfassung und Kommunikation für Unternehmen."], ["Produktivitäts-Apps", "Aufgaben, Dokumentation und persönliche Organisation vereinfachen."], ["Service-Apps", "Kunden einen direkten, komfortablen Zugang zu Leistungen bieten."], ["Datenbasierte Apps", "Informationen mobil erfassen, auswerten und übersichtlich anzeigen."], ["Offline-Funktionen", "Wichtige Abläufe auch bei eingeschränkter Verbindung ermöglichen."], ["Geräte-Integration", "Kamera, Standort, Push-Nachrichten und weitere Funktionen sinnvoll nutzen."]],
      deliverTitle: "Was Sie erhalten", deliverText: "Eine durchdachte mobile Anwendung mit konsistenter Bedienung, zuverlässiger technischer Grundlage und Vorbereitung für die Veröffentlichung.",
      deliverables: ["App- und Funktionskonzept", "UX- und Interface-Design", "iOS- und Android-Entwicklung", "Tests und Launch-Vorbereitung"],
      resultLabel: "Ziel", resultTitle: "Einfach unterwegs. Stark im Alltag.", resultText: "Die App macht einen relevanten Vorgang mobil schneller, klarer und leichter zugänglich.",
    },
  },
  en: {
    "digital-tools": {
      title: "Digital tools", short: "Custom tools for better workflows, clearer data and recurring tasks.",
      eyebrow: "Digital tools & automation", headline: "A tool designed around your exact task.",
      intro: "We develop custom web tools, internal applications and AI-supported functions when standard software is too complicated, too inflexible or simply not suited to the job.",
      audienceTitle: "When a custom tool makes sense", audience: ["A process still depends on spreadsheets, email or multiple disconnected solutions.", "Teams repeatedly transfer, reconcile or verify the same information.", "Existing software does not meaningfully reflect the way your organisation works."],
      capabilitiesTitle: "What we can build", capabilities: [["Internal web tools", "Dashboards, portals and focused workspaces for teams."], ["Process automation", "Structure recurring steps and automate them where it creates value."], ["AI integration", "Add useful AI functions to new or existing workflows."], ["Data & reporting", "Capture, evaluate and present information clearly."], ["Document workflows", "Organise files, forms, approvals and exports in one place."], ["Integrations", "Connect suitable services and existing systems through reliable interfaces."]],
      deliverTitle: "What you receive", deliverText: "A clear, tested application with intuitive user journeys and a technical foundation that can be extended later.",
      deliverables: ["Product and feature concept", "Responsive interface", "Development and testing", "Documented handover"],
      resultLabel: "Goal", resultTitle: "Less friction. More clarity.", resultText: "The tool should save time, reduce errors and measurably improve a specific workflow.",
    },
    websites: {
      title: "Professional websites", short: "Modern websites and web experiences that bring brand, content and functionality together.",
      eyebrow: "Websites & web experiences", headline: "Your website should do more than look good. It should persuade.",
      intro: "We create fast, responsive and clearly structured websites that explain your value, establish trust and guide visitors towards the right next step.",
      audienceTitle: "Who we build websites for", audience: ["Companies and professionals who want a stronger presence and better visibility.", "Brands and products that need a clear digital presentation.", "Existing websites whose design, structure or functionality is no longer effective."],
      capabilitiesTitle: "What we can deliver", capabilities: [["Company websites", "Clear positioning, services, references and contact journeys."], ["Landing pages", "Focused pages for products, campaigns or specific offers."], ["Product websites", "Explain digital products clearly and lead users towards adoption."], ["Personal brands", "Present expertise, personality and services with a premium feel."], ["Multilingual websites", "Build content and navigation consistently across languages."], ["Functional web areas", "Add forms, booking journeys, uploads or custom interactions."]],
      deliverTitle: "What you receive", deliverText: "A professional web presence with clear content architecture, consistent design and reliable presentation across important devices.",
      deliverables: ["Site and content structure", "Individual UI design", "Responsive development", "SEO and performance foundation"],
      resultLabel: "Goal", resultTitle: "More clarity. More trust.", resultText: "Your website quickly explains who you are, what value you provide and how interested visitors can take the next step.",
    },
    "mobile-apps": {
      title: "Mobile apps", short: "Intuitive iOS and Android apps – from product concept to a production-ready application.",
      eyebrow: "Mobile apps for iOS & Android", headline: "An app people can use confidently every day.",
      intro: "We combine product strategy, modern interface design and cross-platform development to create mobile applications that are intuitive and ready to evolve.",
      audienceTitle: "When a mobile app is the right solution", audience: ["The product needs to be used regularly and effortlessly while people are on the move.", "Device features such as camera, location, notifications or offline access are important.", "A digital product should offer a consistent experience on both iOS and Android."],
      capabilitiesTitle: "What we can build", capabilities: [["Business apps", "Mobile workflows, capture and communication for organisations."], ["Productivity apps", "Simplify tasks, documentation and personal organisation."], ["Service apps", "Give customers direct and convenient access to services."], ["Data-driven apps", "Capture, evaluate and present information on mobile devices."], ["Offline features", "Keep important workflows available with limited connectivity."], ["Device integration", "Use camera, location, push notifications and other functions purposefully."]],
      deliverTitle: "What you receive", deliverText: "A well-designed mobile application with consistent interaction, a reliable technical foundation and preparation for release.",
      deliverables: ["App and feature concept", "UX and interface design", "iOS and Android development", "Testing and launch preparation"],
      resultLabel: "Goal", resultTitle: "Simple on the move. Valuable every day.", resultText: "The app makes a relevant process faster, clearer and more accessible on mobile devices.",
    },
  },
} as const;

function Logo({ language }: { language: Language }) {
  return <BrandLogo language={language} />;
}

function ThemeIcon({ theme }: { theme: Theme }) {
  return theme === "dark" ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a7 7 0 1 0 9 9 8.7 8.7 0 0 1-9-9Z" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
}

function ServiceSymbol({ service }: { service: ServiceKey }) {
  return <span className={`service-symbol ${service}`} aria-hidden="true">{service === "digital-tools" ? "✦" : service === "websites" ? "⌘" : "C"}</span>;
}

export default function ServicesExperience({ language, view }: { language: Language; view: ServicesView }) {
  const copy = shared[language];
  const [theme, setTheme] = useState<Theme>("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const { navRef, toggleRef } = useMobileMenuAccessibility(menuOpen, setMenuOpen);
  const home = `/${language}`;
  const contactPath = language === "de" ? "/de/kontakt" : "/en/contact";
  const projectPath = language === "de" ? "/de/projekt-starten" : "/en/start-project";
  const closingProjectPath = view === "overview" ? projectPath : serviceProjectPaths[language][view];
  const navLinks = [home, servicePaths[language].overview, language === "de" ? "/de/produkte" : "/en/products", language === "de" ? "/de/arbeitsweise" : "/en/how-we-work", language === "de" ? "/de/ueber-uns" : "/en/about", contactPath];

  useEffect(() => {
    document.documentElement.lang = language;
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, [language]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next); safeLocalStorage.setItem("centof-theme", next); document.documentElement.dataset.theme = next;
  }
  function saveLanguage(next: Language) { document.cookie = `centof-language=${next}; path=/; max-age=31536000; samesite=lax`; }

  return <div className="site-shell service-site" id="top">
    <a className="skip-link" href="#main-content">{copy.skip}</a>
    <header className="site-header"><div className="header-inner"><Logo language={language} />
      <nav ref={navRef} id="main-navigation" className={menuOpen ? "main-nav open" : "main-nav"} aria-label={language === "de" ? "Hauptnavigation" : "Main navigation"}>{copy.nav.map((item, index) => <Link key={item} className={index === 1 ? "current" : ""} href={navLinks[index]} onClick={() => setMenuOpen(false)}>{item}</Link>)}</nav>
      <div className="header-actions"><LanguageMenu language={language} de={servicePaths.de[view]} en={servicePaths.en[view]} />
        <a className="header-cta" href={projectPath}>{copy.contact}</a><button className="theme-toggle" onClick={toggleTheme} aria-label={theme === "dark" ? copy.light : copy.dark}><ThemeIcon theme={theme} /></button><button ref={toggleRef} className={menuOpen ? "menu-toggle active" : "menu-toggle"} onClick={() => setMenuOpen(!menuOpen)} aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? (language === "de" ? "Navigation schließen" : "Close navigation") : copy.menu}><span /><span /><span /></button>
      </div>
    </div></header>

    <main id="main-content" className={view === "overview" ? "has-mo" : undefined}>{view === "overview" && (language === "de" ? <MobileOverview page="leistungen" /> : <MobileOverviewEnglish page="leistungen" />)}{view === "overview" ? <ServicesOverview language={language} /> : <ServiceDetail language={language} service={view} />}</main>

    <section className="service-closing"><div><span className="section-label">{copy.closingEyebrow}</span><h2>{copy.closingTitle}</h2><p>{copy.closingText}</p></div><a className="button light" href={closingProjectPath}>{copy.closingCta}</a></section>
    <SiteFooter language={language} />
  </div>;
}

function ServicesOverview({ language }: { language: Language }) {
  const copy = overview[language];
  const common = shared[language];
  const list = services[language];
  const keys: ServiceKey[] = ["digital-tools", "websites", "mobile-apps"];
  const cardPaths: Record<SolutionType, string> = {
    "ai-tool": servicePaths[language]["digital-tools"],
    website: servicePaths[language].websites,
    "mobile-app": servicePaths[language]["mobile-apps"],
  };
  return <>
    <section className="services-hero approved-visual-hero" data-language={language} aria-labelledby="services-hero-title">
      <div className="services-hero-media" role="img" aria-label={copy.imageAlt}>
        <img className="services-hero-image" src="/centofai-services-blue-violet.webp" width="2139" height="735" loading="eager" decoding="async" fetchPriority="high" alt="" />
      </div>
      <div className="services-hero-inner"><span className="section-label">{copy.eyebrow}</span><h1 id="services-hero-title">{copy.title}</h1><p>{copy.intro}</p><div className="services-proof">{copy.proof.map((item) => <span key={item}><i>✓</i>{item}</span>)}</div></div>
    </section>
    <section className="services-catalog"><div className="section-heading"><span>{copy.sectionEyebrow}</span><h2>{copy.sectionTitle}</h2><p>{copy.sectionText}</p></div><ProjectSolutionCards language={language} paths={cardPaths} items={keys.map((key) => ({ type: serviceCardTypes[key], title: list[key].title, description: list[key].short, cta: common.learnMore }))} /></section>
    <section className="service-value"><div className="service-value-copy"><span className="section-label">{copy.valueEyebrow}</span><h2>{copy.valueTitle}</h2><p>{copy.valueText}</p></div><div className="service-values">{copy.values.map(([number, title]) => <div key={number}><b>{title}</b></div>)}</div></section>
  </>;
}

function ServiceDetail({ language, service }: { language: Language; service: ServiceKey }) {
  const copy = services[language][service];
  const common = shared[language];
  const keys: ServiceKey[] = ["digital-tools", "websites", "mobile-apps"];
  return <>
    <section className={`service-detail-hero ${service}`}><div className="detail-hero-inner"><div className="breadcrumb"><a href={servicePaths[language].overview}>{common.back}</a><span>／</span><b>{copy.title}</b></div><span className="section-label">{copy.eyebrow}</span><h1>{copy.headline}</h1><p>{copy.intro}</p><a className="button primary" href={serviceProjectPaths[language][service]}>{common.contact}</a></div><div className={`detail-visual detail-reference-visual detail-reference-${service}`}><ProjectSolutionImage type={serviceCardTypes[service]} language={language} priority /></div></section>
    <section className="audience-section"><div><span className="section-label">{copy.eyebrow}</span><h2>{copy.audienceTitle}</h2></div><ul>{copy.audience.map((item) => <li key={item}><span>✓</span><p>{item}</p></li>)}</ul></section>
    {service === "websites" && <WebsitePricing language={language} />}
    <section className="capabilities-section"><div className="section-heading"><span>CentofAi</span><h2>{copy.capabilitiesTitle}</h2></div><div className="capability-grid">{copy.capabilities.map(([title, text], index) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="delivery-section"><div className="delivery-copy"><span className="section-label">CentofAi</span><h2>{copy.deliverTitle}</h2><p>{copy.deliverText}</p><div className="deliverables">{copy.deliverables.map((item) => <span key={item}>✓ {item}</span>)}</div></div><div className={`result-card ${service}`}><span>{copy.resultLabel}</span><h3>{copy.resultTitle}</h3><p>{copy.resultText}</p><ServiceSymbol service={service} /></div></section>
    <section className="related-section"><span className="section-label">{common.related}</span><div>{keys.filter((key) => key !== service).map((key) => <a key={key} href={servicePaths[language][key]}><ServiceSymbol service={key} /><span><b>{services[language][key].title}</b><small>{services[language][key].short}</small></span><i>↗</i></a>)}</div></section>
  </>;
}
