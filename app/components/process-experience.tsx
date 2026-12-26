"use client";
import MobileOverview from "./mobile-overview";
import MobileOverviewEnglish from "./mobile-overview-en";
import { MessageSquare, Users, Layers, PenTool, Code, ShieldCheck, Rocket, Settings } from "lucide-react";
import SwipeGallery from "./swipe-gallery";
import Link from "next/link";
import LanguageMenu from "./language-menu";

import { useEffect, useState } from "react";
import type { Language } from "./home-experience";
import SiteFooter from "./site-footer";
import BrandLogo from "./brand-logo";
import useMobileMenuAccessibility from "./use-mobile-menu-accessibility";

type Theme = "light" | "dark";

const paths = { de: "/de/arbeitsweise", en: "/en/how-we-work" } as const;

const content = {
  de: {
    nav: ["Home", "Leistungen", "Produkte", "Arbeitsweise", "Über uns", "Kontakt"],
    navLinks: ["/de", "/de/leistungen", "/de/produkte", "/de/arbeitsweise", "/de/ueber-uns", "/de/kontakt"],
    contact: "Projekt starten", menu: "Navigation öffnen", language: "Sprache auswählen", light: "Helles Design aktivieren", dark: "Dunkles Design aktivieren", skip: "Zum Inhalt springen",
    heroEyebrow: "Unsere Arbeitsweise", heroTitle: "Vom Problem zur funktionierenden digitalen Lösung.",
    heroText: "Wir verbinden eine klare Produktstrategie, professionelle Gestaltung, KI-gestützte Entwicklung und menschliche Qualitätskontrolle zu einem nachvollziehbaren Projektablauf.",
    heroProof: ["Klare Projektphasen", "Regelmäßige Zwischenstände", "Menschlich geprüft"],
    processEyebrow: "Der Projektprozess", processTitle: "Ein klarer Weg in acht Schritten.",
    processText: "Jedes Projekt ist individuell. Der grundlegende Ablauf bleibt jedoch transparent, damit Entscheidungen, Fortschritt und nächste Schritte jederzeit verständlich sind.",
    phases: [
      ["01", "Erstgespräch & Analyse", "Wir verstehen Ihre Idee, das bestehende Problem und den geschäftlichen oder persönlichen Kontext.", "Verstehen"],
      ["02", "Zielgruppe & Anforderungen", "Wir definieren Nutzer, Kernfunktionen, Prioritäten und den sinnvollen Umfang der ersten Version.", "Verstehen"],
      ["03", "Produktkonzept", "Aus den Anforderungen entsteht eine klare Struktur mit Nutzerwegen, Funktionen und technischer Richtung.", "Planen"],
      ["04", "UX- & UI-Design", "Wir gestalten eine moderne Oberfläche, die verständlich, responsiv und konsistent bedienbar ist.", "Planen"],
      ["05", "KI-gestützte Entwicklung", "Moderne KI beschleunigt geeignete Aufgaben in Recherche, Umsetzung, Dokumentation und Optimierung.", "Entwickeln"],
      ["06", "Menschliche Qualitätsprüfung", "Funktion, Inhalt, Nutzerführung und technische Entscheidungen werden sorgfältig kontrolliert und verfeinert.", "Entwickeln"],
      ["07", "Tests & Veröffentlichung", "Wir prüfen wichtige Geräte, Abläufe und Inhalte und bereiten die Lösung für den produktiven Einsatz vor.", "Starten"],
      ["08", "Betreuung & Weiterentwicklung", "Nach dem Start können Erfahrungen ausgewertet, Funktionen verbessert und das Produkt erweitert werden.", "Starten"],
    ],
    modulesEyebrow: "CentofAi-Arbeitsmodule", modulesTitle: "Vier Module, flexibel für Ihr Projekt kombiniert.",
    modulesText: "Die Module sind keine starren Pakete. Wir setzen sie abhängig von Produkt, Ziel und Projektphase dort ein, wo sie einen konkreten Nutzen schaffen.",
    modules: [
      ["AI Automation", "Wiederkehrende Abläufe analysieren, strukturieren und sinnvoll automatisieren – vom einzelnen Arbeitsschritt bis zum verbundenen Workflow.", ["Prozesse strukturieren", "Manuelle Schritte reduzieren", "Dienste verbinden"], "✦"],
      ["AI Content Creation", "Texte, Inhaltsstrukturen und kreative Konzepte mit KI beschleunigen und anschließend redaktionell sowie fachlich menschlich verfeinern.", ["Inhalte konzipieren", "Varianten entwickeln", "Qualität prüfen"], "Aa"],
      ["Smart Analytics", "Daten und Nutzungsverhalten verständlich aufbereiten, damit Muster sichtbar und fundierte Entscheidungen möglich werden.", ["Daten strukturieren", "Dashboards gestalten", "Erkenntnisse ableiten"], "⌁"],
      ["Scale Effortlessly", "Produkte modular und erweiterbar aufbauen, damit neue Inhalte, Nutzer oder Funktionen später kontrolliert ergänzt werden können.", ["Modular entwickeln", "Wachstum vorbereiten", "Systeme erweitern"], "↗"],
    ],
    humanEyebrow: "KI + menschliche Verantwortung", humanTitle: "Beschleunigung ohne Kontrollverlust.",
    humanText: "KI unterstützt unsere Arbeit, ersetzt aber nicht fachliche Entscheidungen, Qualitätskontrolle oder Verantwortung. Wichtige Ergebnisse werden immer menschlich beurteilt und angepasst.",
    principles: [["Transparenz", "Sie wissen, woran gearbeitet wird und welcher Schritt als Nächstes folgt."], ["Zwischenstände", "Nutzbare Fortschritte werden früh sichtbar und gemeinsam überprüfbar."], ["Fokus", "Wir priorisieren Funktionen, die für Nutzer und Produktziel wirklich relevant sind."], ["Qualität", "Design, Inhalt und Funktion werden nicht nur erzeugt, sondern sorgfältig geprüft."]],
    closingEyebrow: "Gemeinsam starten", closingTitle: "Ihr Problem ist der Ausgangspunkt. Fortschritt ist das Ziel.",
    closingText: "Beschreiben Sie uns Ihre Idee oder den Ablauf, den Sie verbessern möchten. Sie erhalten in der Regel innerhalb von 1–2 Werktagen eine persönliche erste Einschätzung.", closingCta: "Projekt starten",
    footer: "Digitale Tools, Websites und mobile Apps – KI-beschleunigt und menschlich geführt.",
  },
  en: {
    nav: ["Home", "Services", "Products", "How we work", "About", "Contact"],
    navLinks: ["/en", "/en/services", "/en/products", "/en/how-we-work", "/en/about", "/en/contact"],
    contact: "Start a project", menu: "Open navigation", language: "Select language", light: "Switch to light design", dark: "Switch to dark design", skip: "Skip to content",
    heroEyebrow: "How we work", heroTitle: "From a real problem to a working digital solution.",
    heroText: "We combine clear product strategy, professional design, AI-supported development and human quality control in a transparent project journey.",
    heroProof: ["Clear project phases", "Regular checkpoints", "Human-reviewed"],
    processEyebrow: "The project process", processTitle: "A clear journey in eight steps.",
    processText: "Every project is individual. The underlying process remains transparent so decisions, progress and next steps are understandable at all times.",
    phases: [
      ["01", "Discovery & analysis", "We understand your idea, the existing problem and its business or personal context.", "Understand"],
      ["02", "Audience & requirements", "We define users, core functions, priorities and a sensible scope for the first version.", "Understand"],
      ["03", "Product concept", "Requirements become a clear structure with user journeys, functions and a technical direction.", "Plan"],
      ["04", "UX & UI design", "We design a modern interface that remains clear, responsive and consistent to use.", "Plan"],
      ["05", "AI-supported development", "Modern AI accelerates suitable tasks in research, implementation, documentation and optimisation.", "Build"],
      ["06", "Human quality review", "Functionality, content, user journeys and technical decisions are carefully reviewed and refined.", "Build"],
      ["07", "Testing & launch", "We check key devices, journeys and content and prepare the solution for production use.", "Launch"],
      ["08", "Support & evolution", "After launch, feedback can be evaluated, functions improved and the product expanded.", "Launch"],
    ],
    modulesEyebrow: "CentofAi working modules", modulesTitle: "Four modules, flexibly combined for your project.",
    modulesText: "These modules are not rigid packages. We apply them according to the product, goal and project phase wherever they create concrete value.",
    modules: [
      ["AI Automation", "Analyse, structure and purposefully automate recurring activities – from a single task to a connected workflow.", ["Structure processes", "Reduce manual steps", "Connect services"], "✦"],
      ["AI Content Creation", "Accelerate copy, content structures and creative concepts with AI, then refine them through human editorial and subject expertise.", ["Plan content", "Develop variants", "Review quality"], "Aa"],
      ["Smart Analytics", "Present data and usage patterns clearly so meaningful insights become visible and support better decisions.", ["Structure data", "Design dashboards", "Derive insights"], "⌁"],
      ["Scale Effortlessly", "Build products on a modular, extensible foundation so content, users and functions can grow in a controlled way.", ["Build modularly", "Prepare for growth", "Extend systems"], "↗"],
    ],
    humanEyebrow: "AI + human responsibility", humanTitle: "Acceleration without losing control.",
    humanText: "AI supports our work, but does not replace professional judgement, quality control or responsibility. Important results are always assessed and refined by people.",
    principles: [["Transparency", "You understand what is being worked on and which step comes next."], ["Checkpoints", "Useful progress becomes visible early and can be reviewed together."], ["Focus", "We prioritise functions that genuinely matter to users and the product goal."], ["Quality", "Design, content and function are not simply generated, but carefully reviewed."]],
    closingEyebrow: "Start together", closingTitle: "Your problem is the starting point. Progress is the goal.",
    closingText: "Tell us about your idea or the workflow you would like to improve. You will usually receive a personal initial assessment within 1–2 working days.", closingCta: "Start a project",
    footer: "Digital tools, websites and mobile apps – AI-accelerated and human-led.",
  },
} as const;

function Logo({ language }: { language: Language }) {
  return <BrandLogo language={language} />;
}

function ThemeIcon({ theme }: { theme: Theme }) {
  return theme === "dark" ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a7 7 0 1 0 9 9 8.7 8.7 0 0 1-9-9Z" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
}

export default function ProcessExperience({ language }: { language: Language }) {
  const copy = content[language];
  const [theme, setTheme] = useState<Theme>("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const { navRef, toggleRef } = useMobileMenuAccessibility(menuOpen, setMenuOpen);
  useEffect(() => {
    document.documentElement.lang = language;
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, [language]);
  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("centof-theme", next); } catch { /* Keep the active theme even when storage is unavailable. */ }
  }
  function saveLanguage(next: Language) { document.cookie = `centof-language=${next}; path=/; max-age=31536000; samesite=lax`; }

  return <div className="site-shell work-site" id="top">
    <a className="skip-link" href="#main-content">{copy.skip}</a>
    <header className="site-header"><div className="header-inner"><Logo language={language} />
      <nav ref={navRef} id="main-navigation" className={menuOpen ? "main-nav open" : "main-nav"} aria-label={language === "de" ? "Hauptnavigation" : "Main navigation"}>{copy.nav.map((item, index) => <Link key={item} className={index === 3 ? "current" : ""} href={copy.navLinks[index]} onClick={() => setMenuOpen(false)}>{item}</Link>)}</nav>
      <div className="header-actions"><LanguageMenu language={language} de={paths.de} en={paths.en} /><a className="header-cta" href={language === "de" ? "/de/projekt-starten" : "/en/start-project"}>{copy.contact}</a><button className="theme-toggle" onClick={toggleTheme} aria-label={theme === "dark" ? copy.light : copy.dark}><ThemeIcon theme={theme} /></button><button ref={toggleRef} className={menuOpen ? "menu-toggle active" : "menu-toggle"} onClick={() => setMenuOpen(!menuOpen)} aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? (language === "de" ? "Navigation schließen" : "Close navigation") : copy.menu}><span /><span /><span /></button></div>
    </div></header>

    <main id="main-content" className={"has-mo"}>
      {language === "de" ? <MobileOverview page="arbeitsweise" /> : <MobileOverviewEnglish page="arbeitsweise" />}
      <section className="work-hero work-hero-image-mode approved-work-hero" data-language={language} aria-labelledby="work-hero-title">
        <h1 className="sr-only" id="work-hero-title">{copy.heroTitle}</h1>
        <div className="work-hero-media" role="img" aria-label={language === "de" ? "Unsere Arbeitsweise: strukturierte, KI-gestützte und menschlich geprüfte Entwicklung digitaler Lösungen" : "Our workflow: structured, AI-supported and human-reviewed development of digital solutions"}>
          <img className="work-hero-image approved-work-image" src="/centofai-workflow-blue-violet.webp" width="1774" height="887" loading="eager" decoding="async" fetchPriority="high" alt="" />
        </div>
        <div className="work-hero-mobile-copy"><span className="section-label">{copy.heroEyebrow}</span><h2>{copy.heroTitle}</h2><p>{copy.heroText}</p><div className="services-proof">{copy.heroProof.map((item) => <span key={item}><i>✓</i>{item}</span>)}</div></div>
      </section>

      <section className="full-process"><div className="section-heading"><span>{copy.processEyebrow}</span><h2>{copy.processTitle}</h2><p>{copy.processText}</p></div><SwipeGallery language={language} label={language === "de" ? "Unsere Arbeitsweise" : "Our process"} variant="process">{copy.phases.map(([number, title, text, stage], index) => <article key={number}><div className="process-illustration" aria-hidden="true">{[MessageSquare, Users, Layers, PenTool, Code, ShieldCheck, Rocket, Settings].map((Icon, i) => i === index ? <Icon key={i} /> : null)}</div><div className="phase-top"><small>{stage}</small></div><h3>{title}</h3><p>{text}</p></article>)}</SwipeGallery></section>

      <section className="work-modules"><div className="module-heading"><span className="section-label">{copy.modulesEyebrow}</span><h2>{copy.modulesTitle}</h2><p>{copy.modulesText}</p></div><div className="module-grid">{copy.modules.map(([title, text, points, symbol], index) => <article key={title} className={`module-card module-${index + 1}`}><div className="module-icon" aria-hidden="true">{symbol}</div><h3>{title}</h3><p>{text}</p><div>{points.map((point) => <span key={point}>✓ {point}</span>)}</div></article>)}</div></section>

      <section className="human-control"><div className="human-copy"><span className="section-label">{copy.humanEyebrow}</span><h2>{copy.humanTitle}</h2><p>{copy.humanText}</p></div><div className="human-principles">{copy.principles.map(([title, text], index) => <article key={title}><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>
    </main>

    <section className="service-closing"><div><span className="section-label">{copy.closingEyebrow}</span><h2>{copy.closingTitle}</h2><p>{copy.closingText}</p></div><a className="button light" href={language === "de" ? "/de/projekt-starten" : "/en/start-project"}>{copy.closingCta}</a></section>
    <SiteFooter language={language} />
  </div>;
}
