"use client";
import MobileOverview from "./mobile-overview";
import MobileOverviewEnglish from "./mobile-overview-en";
import Link from "next/link";
import LanguageMenu from "./language-menu";

import { useEffect, useState } from "react";
import type { Language } from "./home-experience";
import BrandLogo from "./brand-logo";
import SiteFooter from "./site-footer";
import useMobileMenuAccessibility from "./use-mobile-menu-accessibility";
import { safeLocalStorage } from "./browser-storage";

type Theme = "light" | "dark";

const paths = { de: "/de/ueber-uns", en: "/en/about" } as const;

const content = {
  de: {
    nav: ["Home", "Leistungen", "Produkte", "Arbeitsweise", "Über uns", "Kontakt"],
    navLinks: ["/de", "/de/leistungen", "/de/produkte", "/de/arbeitsweise", paths.de, "/de/kontakt"],
    contact: "Projekt starten",
    menu: "Navigation öffnen",
    language: "Sprache auswählen",
    light: "Helles Design aktivieren",
    dark: "Dunkles Design aktivieren",
    skip: "Zum Inhalt springen",
    hero: {
      eyebrow: "Über CentofAi",
      title: "Digitale Lösungen. Mit KI beschleunigt. Von Menschen verantwortet.",
      text: "CentofAi ist eine Digitalagentur für die Entwicklung individueller Websites, mobiler Apps und KI-gestützter Tools. Eigene Anwendungen wie FahrtDoc sind eigenständige Produkte im Portfolio; CentofAi selbst ist kein Fahrtenbuch- oder Fahrzeug-Hardwaresystem. CentofAi begleitet Unternehmen, Selbstständige und Ideengeber von der Konzeption über Design und technische Umsetzung bis zur laufenden Pflege und Optimierung.",
      proof: ["Strategisch gedacht", "Menschlich geprüft", "Nachhaltig entwickelt"],
      imageAlt: "Vernetzte digitale Anwendungen rund um das Prinzip AI plus Human",
    },
    approach: {
      eyebrow: "Unsere Haltung",
      title: "Technologie ist dann wertvoll, wenn sie ein echtes Problem besser löst.",
      text: "Wir beginnen nicht mit einem Trend oder einem bestimmten Werkzeug. Wir beginnen mit dem Ziel, den Menschen und der Aufgabe. Erst danach entscheiden wir, welche Technologie und welche KI-Unterstützung sinnvoll sind.",
      secondText: "Das Ergebnis soll klar verständlich, professionell gestaltet und technisch verlässlich sein – von der ersten Idee bis zur nutzbaren Lösung.",
      pillars: [
        ["01", "Zweck vor Technik", "Jede Funktion braucht einen nachvollziehbaren Nutzen für Nutzer und Produktziel."],
        ["02", "Klarheit im Design", "Gute digitale Produkte erklären sich schnell und führen sicher zum nächsten Schritt."],
        ["03", "Qualität im Detail", "Inhalt, Gestaltung und Funktion werden geprüft, verfeinert und konsistent umgesetzt."],
      ],
    },
    collaboration: {
      eyebrow: "AI + Human",
      title: "Die Stärke liegt im Zusammenspiel.",
      text: "KI schafft Geschwindigkeit und neue Möglichkeiten. Menschliche Erfahrung gibt Richtung, Kontext und Verantwortung.",
      aiTitle: "Was KI beschleunigt",
      aiPoints: ["Recherche und Analyse", "Ideen und Varianten", "Entwicklung und Optimierung"],
      humanTitle: "Was Menschen sichern",
      humanPoints: ["Strategische Entscheidungen", "Qualität und Verständlichkeit", "Verantwortung und Vertrauen"],
      signature: "Human clarity · AI power",
    },
    values: {
      eyebrow: "Wofür wir stehen",
      title: "Ein klarer Anspruch an jedes digitale Produkt.",
      text: "Unabhängig davon, ob eine Website, App oder ein individuelles Tool entsteht: Diese Prinzipien führen unsere Arbeit.",
      items: [
        ["01", "Verständlichkeit", "Menschen sollen schnell erkennen, was ein Produkt leistet und wie es ihnen hilft."],
        ["02", "Verantwortung", "Wichtige Ergebnisse und Entscheidungen bleiben menschlich kontrolliert."],
        ["03", "Verlässlichkeit", "Design und Technik werden für reale Nutzung, wichtige Geräte und klare Abläufe entwickelt."],
        ["04", "Weiterentwicklung", "Produkte erhalten eine saubere Basis, damit sie kontrolliert wachsen können."],
      ],
    },
    closing: {
      eyebrow: "Gemeinsam digital weiterdenken",
      title: "Sie haben eine Idee oder ein Problem, das digital besser gelöst werden kann?",
      text: "Erzählen Sie uns kurz von Ihrem Vorhaben. Sie erhalten in der Regel innerhalb von 1–2 Werktagen eine persönliche erste Einschätzung mit einem sinnvollen nächsten Schritt.",
      cta: "Projekt starten",
    },
  },
  en: {
    nav: ["Home", "Services", "Products", "How we work", "About", "Contact"],
    navLinks: ["/en", "/en/services", "/en/products", "/en/how-we-work", paths.en, "/en/contact"],
    contact: "Start a project",
    menu: "Open navigation",
    language: "Select language",
    light: "Switch to light design",
    dark: "Switch to dark design",
    skip: "Skip to content",
    hero: {
      eyebrow: "About CentofAi",
      title: "Digital solutions. Accelerated by AI. Accountable to people.",
      text: "CentofAi is a digital agency developing custom websites, mobile apps and AI-powered tools. Applications such as FahrtDoc are separate products in the portfolio; CentofAi itself is not a mileage logbook or in-car hardware system. CentofAi supports businesses, self-employed professionals and idea owners from concept and design through technical implementation to ongoing maintenance and optimisation.",
      proof: ["Strategically guided", "Human-reviewed", "Built to last"],
      imageAlt: "Connected digital applications surrounding the principle of AI plus Human",
    },
    approach: {
      eyebrow: "Our perspective",
      title: "Technology creates value when it solves a real problem better.",
      text: "We do not begin with a trend or a predefined tool. We begin with the goal, the people and the task. Only then do we decide which technology and AI support genuinely make sense.",
      secondText: "The result should be easy to understand, professionally designed and technically reliable – from the initial idea to the usable solution.",
      pillars: [
        ["01", "Purpose before technology", "Every function needs a clear benefit for users and the product goal."],
        ["02", "Clarity in design", "Strong digital products explain themselves quickly and guide people to the next step."],
        ["03", "Quality in every detail", "Content, design and functionality are reviewed, refined and delivered consistently."],
      ],
    },
    collaboration: {
      eyebrow: "AI + Human",
      title: "The strength lies in the combination.",
      text: "AI creates speed and new possibilities. Human experience provides direction, context and accountability.",
      aiTitle: "What AI accelerates",
      aiPoints: ["Research and analysis", "Ideas and variations", "Development and optimisation"],
      humanTitle: "What people safeguard",
      humanPoints: ["Strategic decisions", "Quality and clarity", "Responsibility and trust"],
      signature: "Human clarity · AI power",
    },
    values: {
      eyebrow: "What we stand for",
      title: "A clear standard for every digital product.",
      text: "Whether we are creating a website, app or custom tool, these principles guide our work.",
      items: [
        ["01", "Clarity", "People should quickly understand what a product does and how it helps them."],
        ["02", "Responsibility", "Important outcomes and decisions remain under human oversight."],
        ["03", "Reliability", "Design and technology are built around real use, key devices and clear workflows."],
        ["04", "Evolution", "Products receive a clean foundation so they can grow in a controlled way."],
      ],
    },
    closing: {
      eyebrow: "Think digitally together",
      title: "Do you have an idea or a problem that could be solved better digitally?",
      text: "Tell us briefly about your project. You will usually receive a personal initial assessment with a sensible next step within 1–2 working days.",
      cta: "Start a project",
    },
  },
} as const;

function ThemeIcon({ theme }: { theme: Theme }) {
  return theme === "dark"
    ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a7 7 0 1 0 9 9 8.7 8.7 0 0 1-9-9Z" /></svg>
    : <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
}

export default function AboutExperience({ language }: { language: Language }) {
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
    safeLocalStorage.setItem("centof-theme", next);
    document.documentElement.dataset.theme = next;
  }

  function saveLanguage(next: Language) {
    document.cookie = `centof-language=${next}; path=/; max-age=31536000; samesite=lax`;
  }

  return <div className="site-shell about-site" id="top">
    <a className="skip-link" href="#main-content">{copy.skip}</a>
    <header className="site-header"><div className="header-inner">
      <BrandLogo language={language} />
      <nav ref={navRef} id="main-navigation" className={menuOpen ? "main-nav open" : "main-nav"} aria-label={language === "de" ? "Hauptnavigation" : "Main navigation"}>
        {copy.nav.map((item, index) => <Link key={item} className={index === 4 ? "current" : ""} href={copy.navLinks[index]} onClick={() => setMenuOpen(false)}>{item}</Link>)}
      </nav>
      <div className="header-actions">
        <LanguageMenu language={language} de={paths.de} en={paths.en} />
        <a className="header-cta" href={language === "de" ? "/de/projekt-starten" : "/en/start-project"}>{copy.contact}</a>
        <button className="theme-toggle" onClick={toggleTheme} aria-label={theme === "dark" ? copy.light : copy.dark}><ThemeIcon theme={theme} /></button>
        <button ref={toggleRef} className={menuOpen ? "menu-toggle active" : "menu-toggle"} onClick={() => setMenuOpen(!menuOpen)} aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? (language === "de" ? "Navigation schließen" : "Close navigation") : copy.menu}><span /><span /><span /></button>
      </div>
    </div></header>

    <main id="main-content" className={"has-mo"}>
      {language === "de" ? <MobileOverview page="ueber-uns" /> : <MobileOverviewEnglish page="ueber-uns" />}
      <section className="about-hero approved-visual-hero" data-language={language} aria-labelledby="about-hero-title">
        <div className="about-hero-media" role="img" aria-label={copy.hero.imageAlt}><img src="/centofai-about-blue-violet.webp" width="2172" height="724" loading="eager" decoding="async" fetchPriority="high" alt="" /></div>
        <div className="about-hero-inner"><div className="about-hero-copy">
          <span className="section-label">{copy.hero.eyebrow}</span>
          <h1 id="about-hero-title">{copy.hero.title}</h1>
          <p>{copy.hero.text}</p>
          <div className="services-proof">{copy.hero.proof.map((item) => <span key={item}><i>✓</i>{item}</span>)}</div>
        </div></div>
      </section>

      <section className="about-approach">
        <div className="about-approach-copy"><span className="section-label">{copy.approach.eyebrow}</span><h2>{copy.approach.title}</h2><p>{copy.approach.text}</p><p>{copy.approach.secondText}</p></div>
        <div className="about-pillar-list">{copy.approach.pillars.map(([number, title, text]) => <article key={number}><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      </section>

      <section className="about-collaboration"><div className="about-collaboration-inner">
        <div className="about-collaboration-heading"><span>{copy.collaboration.eyebrow}</span><h2>{copy.collaboration.title}</h2><p>{copy.collaboration.text}</p></div>
        <div className="about-collaboration-grid">
          <article><div className="collaboration-icon" aria-hidden="true">AI</div><h3>{copy.collaboration.aiTitle}</h3><ul>{copy.collaboration.aiPoints.map((point) => <li key={point}>✓ {point}</li>)}</ul></article>
          <div className="collaboration-plus" aria-hidden="true">+</div>
          <article><div className="collaboration-icon human" aria-hidden="true">H</div><h3>{copy.collaboration.humanTitle}</h3><ul>{copy.collaboration.humanPoints.map((point) => <li key={point}>✓ {point}</li>)}</ul></article>
        </div>
        <p className="about-signature"><i aria-hidden="true" />{copy.collaboration.signature}<i aria-hidden="true" /></p>
      </div></section>

      <section className="about-values">
        <div className="section-heading"><span>{copy.values.eyebrow}</span><h2>{copy.values.title}</h2><p>{copy.values.text}</p></div>
        <div className="about-values-grid">{copy.values.items.map(([number, title, text]) => <article key={number}><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
    </main>

    <section className="service-closing"><div><span className="section-label">{copy.closing.eyebrow}</span><h2>{copy.closing.title}</h2><p>{copy.closing.text}</p></div><a className="button light" href={language === "de" ? "/de/projekt-starten" : "/en/start-project"}>{copy.closing.cta}</a></section>
    <SiteFooter language={language} />
  </div>;
}
