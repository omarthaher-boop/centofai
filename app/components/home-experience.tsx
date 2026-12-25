"use client";
import LanguageMenu from "./language-menu";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import SiteFooter from "./site-footer";
import BrandLogo from "./brand-logo";
import ProductCarousel from "./product-carousel";
import ProjectSolutionCards from "./project-solution-cards";
import useMobileMenuAccessibility from "./use-mobile-menu-accessibility";
import { safeLocalStorage } from "./browser-storage";

export type Language = "de" | "en";
type Theme = "light" | "dark";

const content = {
  de: {
    nav: ["Home", "Leistungen", "Produkte", "Arbeitsweise", "Über uns", "Kontakt"],
    contact: "Projekt starten",
    eyebrow: "KI-gestützte digitale Produktentwicklung",
    titleStart: "Websites, Apps & KI-Tools.",
    titleAccent: "Mit KI gebaut. Von Menschen perfektioniert.",
    intro: "CentofAi ist eine Digitalagentur für die Entwicklung individueller Websites, mobiler Apps und KI-gestützter Tools. Wir verbinden die Geschwindigkeit moderner KI mit menschlicher Strategie, Verantwortung und konsequenter Qualitätskontrolle.",
    primary: "Projekt starten",
    secondary: "Leistungen entdecken",
    proof: ["KI-beschleunigt", "Menschlich geführt", "Für Web & Mobile"],
    imageAlt: "Leuchtendes digitales Gehirn auf einer CentofAi-Plattform als Symbol für KI und menschliche Klarheit",
    imageLabel: "Human clarity · AI power",
    imageText: "Intelligenz wird wertvoll, wenn sie Menschen wirklich weiterbringt.",
    aiHuman: "KI + Mensch",
    humanFirst: "Human-first",
    servicesEyebrow: "Unsere Leistungen",
    servicesTitle: "Was wir für Sie entwickeln",
    servicesText: "Wir übersetzen Probleme und Ideen in klare, nutzerfreundliche digitale Produkte – individuell geplant und professionell umgesetzt.",
    services: [
      ["Digitale Tools", "Individuelle Web-Tools, Automatisierungen und KI-gestützte Lösungen für konkrete Aufgaben und Arbeitsabläufe.", "KI-Tool planen"],
      ["Professionelle Websites", "Moderne, schnelle und responsive Websites mit klarer Nutzerführung, starker Marke und durchdachter Funktion.", "Website planen"],
      ["Mobile Apps", "Intuitive mobile Anwendungen für iOS und Android – von der ersten Idee bis zum einsatzfähigen Produkt.", "Mobile App planen"],
    ],
    whyEyebrow: "Warum CentofAi",
    whyTitle: "KI liefert Geschwindigkeit. Menschen schaffen Qualität.",
    whyText: "Wir setzen KI gezielt dort ein, wo sie Analyse, Gestaltung und Entwicklung beschleunigt. Entscheidungen, Qualität und Verantwortung bleiben dabei immer menschlich geführt.",
    principles: [
      ["Klare Strategie", "Wir beginnen mit dem Problem, der Zielgruppe und einem realistischen Produktziel."],
      ["Intelligente Umsetzung", "Moderne KI unterstützt Recherche, Konzeption, Entwicklung und Optimierung."],
      ["Menschliche Kontrolle", "Jeder wichtige Schritt wird geprüft, verfeinert und nachvollziehbar entschieden."],
      ["Nachhaltige Produkte", "Wir bauen Lösungen, die verständlich, erweiterbar und langfristig nutzbar sind."],
    ],
    productEyebrow: "Unsere Produkte",
    productTitle: "Digitale Produkte für konkrete Aufgaben.",
    productText: "CentofAi entwickelt eigene Apps, Tools und Plattformen, die alltägliche und berufliche Abläufe einfacher, klarer und effizienter machen.",
    productPoints: ["Praxisnah und nutzerfreundlich", "Mit KI entwickelt und menschlich geprüft", "Schrittweise erweiterbar"],
    productCta: "Unsere Produkte entdecken",
    productHubLabel: "Produktwelt",
    productFamilies: [["Apps", "Mobile Lösungen"], ["Tools", "Intelligente Helfer"], ["Plattformen", "Digitale Systeme"]],
    processEyebrow: "So entsteht Fortschritt",
    processTitle: "Von Ihrer Idee zu einer funktionierenden digitalen Lösung.",
    processText: "Hier sehen Sie den Weg bewusst kompakt. Den vollständigen Ablauf mit acht transparenten Projektphasen finden Sie auf der Seite Arbeitsweise.",
    processSteps: [
      ["01", "Ihr Problem", "Wir verstehen Ziel, Nutzer und die Aufgabe, die wirklich gelöst werden soll."],
      ["02", "Unsere Lösung", "Wir verbinden Produktstrategie, Design, KI und professionelle Entwicklung."],
      ["03", "Ihr Fortschritt", "Sie erhalten eine getestete Lösung, die genutzt und weiterentwickelt werden kann."],
    ],
    processCta: "Arbeitsweise ansehen",
    closingEyebrow: "Lassen Sie uns beginnen",
    closing: "Aus Ihrer Idee kann das nächste hilfreiche digitale Produkt entstehen.",
    closingText: "Beschreiben Sie uns kurz Ihr Vorhaben. Sie erhalten in der Regel innerhalb von 1–2 Werktagen eine persönliche erste Einschätzung.",
    closingCta: "Projekt starten",
    footer: "KI verstehen. Digital weiterdenken.",
    footerNote: "Digitale Tools, Websites und mobile Apps – KI-beschleunigt und menschlich geführt.",
    legal: ["Impressum", "Datenschutz"],
    themeLight: "Helles Design aktivieren",
    themeDark: "Dunkles Design aktivieren",
    languageLabel: "Sprache auswählen",
    menuLabel: "Navigation öffnen",
    skip: "Zum Inhalt springen",
  },
  en: {
    nav: ["Home", "Services", "Products", "How we work", "About", "Contact"],
    contact: "Start a project",
    eyebrow: "AI-supported digital product development",
    titleStart: "Websites, Apps & AI Tools.",
    titleAccent: "Built with AI. Perfected by people.",
    intro: "CentofAi is a digital agency developing custom websites, mobile apps and AI-powered tools. We combine the speed of modern AI with human strategy, responsibility and rigorous quality control.",
    primary: "Start a project",
    secondary: "Explore our services",
    proof: ["AI-accelerated", "Human-led", "Built for web & mobile"],
    imageAlt: "Glowing digital brain on a CentofAi platform symbolising AI and human clarity",
    imageLabel: "Human clarity · AI power",
    imageText: "Intelligence becomes valuable when it genuinely helps people move forward.",
    aiHuman: "AI + Human",
    humanFirst: "Human-first",
    servicesEyebrow: "Our services",
    servicesTitle: "What we build for you",
    servicesText: "We translate problems and ideas into clear, user-friendly digital products – individually planned and professionally delivered.",
    services: [
      ["Digital tools", "Custom web tools, automations and AI-supported solutions for specific tasks and workflows.", "Plan an AI tool"],
      ["Professional websites", "Modern, fast and responsive websites with clear user journeys, strong branding and thoughtful functionality.", "Plan a website"],
      ["Mobile apps", "Intuitive mobile applications for iOS and Android – from the first idea to a production-ready product.", "Plan a mobile app"],
    ],
    whyEyebrow: "Why CentofAi",
    whyTitle: "AI delivers speed. People create quality.",
    whyText: "We use AI where it meaningfully accelerates analysis, design and development. Decisions, quality and responsibility always remain human-led.",
    principles: [
      ["Clear strategy", "We begin with the problem, the audience and a realistic product goal."],
      ["Intelligent delivery", "Modern AI supports research, concept development, implementation and optimisation."],
      ["Human oversight", "Every important step is reviewed, refined and decided transparently."],
      ["Sustainable products", "We build solutions that remain clear, extensible and useful over time."],
    ],
    productEyebrow: "Our products",
    productTitle: "Digital products for real-world tasks.",
    productText: "CentofAi develops its own apps, tools and platforms that make everyday and professional workflows simpler, clearer and more efficient.",
    productPoints: ["Practical and user-friendly", "Built with AI and reviewed by people", "Designed to grow step by step"],
    productCta: "Explore our products",
    productHubLabel: "Product family",
    productFamilies: [["Apps", "Mobile solutions"], ["Tools", "Intelligent assistants"], ["Platforms", "Digital systems"]],
    processEyebrow: "How progress is built",
    processTitle: "From your idea to a working digital solution.",
    processText: "This is a concise overview. Explore the complete journey with eight transparent project phases on our How we work page.",
    processSteps: [
      ["01", "Your problem", "We understand the goal, the users and the task that truly needs to be solved."],
      ["02", "Our solution", "We combine product strategy, design, AI and professional development."],
      ["03", "Your progress", "You receive a tested solution that can be used, measured and developed further."],
    ],
    processCta: "Explore how we work",
    closingEyebrow: "Let’s get started",
    closing: "Your idea can become the next genuinely useful digital product.",
    closingText: "Tell us briefly about your project. You will usually receive a personal initial assessment within 1–2 working days.",
    closingCta: "Start a project",
    footer: "Understand AI. Think digitally.",
    footerNote: "Digital tools, websites and mobile apps – AI-accelerated and human-led.",
    legal: ["Legal notice", "Privacy"],
    themeLight: "Switch to light design",
    themeDark: "Switch to dark design",
    languageLabel: "Select language",
    menuLabel: "Open navigation",
    skip: "Skip to content",
  },
} as const;

const navTargets = {
  de: ["/de", "/de/leistungen", "/de/produkte", "/de/arbeitsweise", "/de/ueber-uns", "/de/kontakt"],
  en: ["/en", "/en/services", "/en/products", "/en/how-we-work", "/en/about", "/en/contact"],
} as const;

function Logo({ language }: { language: Language }) {
  return <BrandLogo language={language} />;
}

function ThemeIcon({ theme }: { theme: Theme }) {
  return theme === "dark" ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a7 7 0 1 0 9 9 8.7 8.7 0 0 1-9-9Z" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
}

export default function HomeExperience({ language, discover = false }: { language: Language; discover?: boolean }) {
  const motionRoot = useRef<HTMLDivElement>(null);
  const copy = content[language];
  const projectStartPath = language === "de" ? "/de/projekt-starten" : "/en/start-project";
  const [theme, setTheme] = useState<Theme>("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const { navRef, toggleRef } = useMobileMenuAccessibility(menuOpen, setMenuOpen);

  useEffect(() => {
    document.documentElement.lang = language;
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, [language]);

  useEffect(() => {
    const root = motionRoot.current;
    if (!root) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    const hero = root.querySelector<HTMLElement>(".studio-hero");
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const update = () => {
      frame = 0;
      if (!hero) return;
      const disabled = preference.matches || motionPaused;
      const bounds = hero.getBoundingClientRect();
      const progress = disabled ? 0 : Math.max(0, Math.min(1, -bounds.top / bounds.height));
      hero.style.setProperty("--scene-scroll", String(progress));
      hero.style.setProperty("--scene-x", `${disabled ? 0 : pointerX}px`);
      hero.style.setProperty("--scene-y", `${disabled ? 0 : pointerY}px`);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || preference.matches || motionPaused || !hero) return;
      const rect = hero.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - .5) * 20;
      pointerY = ((event.clientY - rect.top) / rect.height - .5) * 14;
      schedule();
    };
    const reset = () => { pointerX = pointerY = 0; schedule(); };
    const stop = () => {
      if (preference.matches || motionPaused) animations.forEach(animation => animation.cancel());
      schedule();
    };
    const observer = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        observer?.unobserve(entry.target);
        if (preference.matches || motionPaused || !("animate" in entry.target)) return;
        const animation = entry.target.animate([
          { opacity: .2, transform: "translateY(38px)" },
          { opacity: 1, transform: "translateY(0)" }
        ], { duration: 350, easing: "cubic-bezier(.16,1,.3,1)" });
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      });
    }, { threshold: .12 }) : null;
    root.querySelectorAll(".studio-reveal, .studio-home .solution-card, .studio-project, .studio-principle").forEach(node => observer?.observe(node));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    hero?.addEventListener("pointermove", move, { passive: true });
    hero?.addEventListener("pointerleave", reset);
    preference.addEventListener("change", stop);
    schedule();
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      animations.forEach(animation => animation.cancel());
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      hero?.removeEventListener("pointermove", move);
      hero?.removeEventListener("pointerleave", reset);
      preference.removeEventListener("change", stop);
    };
  }, [motionPaused]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    safeLocalStorage.setItem("centof-theme", next);
    document.documentElement.dataset.theme = next;
  }

  function saveLanguage(next: Language) {
    document.cookie = `centof-language=${next}; path=/; max-age=31536000; samesite=lax`;
  }

  return <div ref={motionRoot} className={`site-shell studio-home ${discover ? "studio-discover" : "studio-landing"}${!discover && language === "de" ? " intro-refresh" : ""}${motionPaused ? " motion-paused" : ""}`} id="top">
    <a className="skip-link" href="#main-content">{copy.skip}</a>
    <header className="site-header"><div className="header-inner"><Logo language={language} />
      <nav ref={navRef} id="main-navigation" className={menuOpen ? "main-nav open" : "main-nav"} aria-label={language === "de" ? "Hauptnavigation" : "Main navigation"}>{copy.nav.map((item, index) => <Link key={item} className={index === 0 && !discover ? "current" : ""} href={navTargets[language][index]} onClick={() => setMenuOpen(false)}>{item}</Link>)}</nav>
      <div className="header-actions"><LanguageMenu language={language} de={discover ? "/de/entdecken" : "/de"} en={discover ? "/en/discover" : "/en"} />
        <a className="header-cta" href={projectStartPath}>{copy.contact}</a>

        <button className="theme-toggle" onClick={toggleTheme} aria-label={theme === "dark" ? copy.themeLight : copy.themeDark} title={theme === "dark" ? copy.themeLight : copy.themeDark}><ThemeIcon theme={theme} /></button><button ref={toggleRef} className={menuOpen ? "menu-toggle active" : "menu-toggle"} onClick={() => setMenuOpen(!menuOpen)} aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? (language === "de" ? "Navigation schließen" : "Close navigation") : copy.menuLabel}><span /><span /><span /></button>
      </div>
    </div></header>

    <main id="main-content">
      {!discover && <section className="studio-hero" aria-labelledby="hero-title">
        <div className="studio-hero-layout">
          <div className="studio-hero-copy">
            {language === "de" ? <>
              <h1 id="hero-title"><span>Ideen und Kontrolle beim Menschen.</span><span className="intro-accent">Programmierung durch KI.</span></h1>
              <div className="intro-description">
                <p>Wir beginnen mit dem, was Menschen brauchen. Aus echten Alltagsproblemen entwickeln wir einfache digitale Lösungen, die Zeit und Geld sparen.</p>
                <p>Für Start-ups, kleine Unternehmen und Privatpersonen bauen wir gemeinsam bezahlbare Websites, Apps und Tools – passend zu deinen Bedürfnissen und mit deiner Mitgestaltung.</p>
              </div>
              <div className="studio-hero-actions intro-actions">
                <Link className="button intro-tools" href="/de/produkte">Unsere Tools entdecken</Link>
                <Link className="button primary" href="/de/kontakt">Deine Idee besprechen</Link>
              </div>
              <p className="intro-note">Du brauchst keine Programmier- oder KI-Kenntnisse.</p>
            </> : <>
            <h1 id="hero-title"><span>Human clarity.</span><span>AI <em>power.</em></span></h1>
            <p className="studio-hero-description">{copy.titleStart}<br />{copy.titleAccent}</p>
            <div className="studio-hero-actions"><a className="button primary" href={projectStartPath}>{copy.primary}</a><Link className="button primary" href={language === "de" ? "/de/entdecken" : "/en/discover"}>{language === "de" ? "Mehr entdecken" : "Discover more"}</Link></div>
            </>}
          </div>
          <div className="studio-stage" role="group" aria-label={copy.imageAlt}>
            <button className="motion-control" onClick={() => setMotionPaused(!motionPaused)} aria-pressed={motionPaused} aria-label={language === "de" ? (motionPaused ? "Animation fortsetzen" : "Animation pausieren") : (motionPaused ? "Resume animation" : "Pause animation")}>{motionPaused ? "▷" : "Ⅱ"}</button>
            <div className="studio-stage-art">
              <div className="studio-brain-art" />
              <span className="studio-orbit orbit-a" /><span className="studio-orbit orbit-b" /><span className="studio-spark spark-a" /><span className="studio-spark spark-b" />
            </div>
          </div>
        </div>
        <div className="studio-masthead" aria-hidden="true">CENTOF<span>Ai</span></div>
      </section>}

      {!discover && language === "de" && <section className="intro-direction studio-container" aria-labelledby="intro-direction-title">
        <h2 id="intro-direction-title">Deine Bedürfnisse geben die Richtung vor.</h2>
        <p>Die Programmierung übernimmt KI. Konzept, Funktionen und Architektur werden von Menschen bestimmt, geprüft und kontrolliert. So können wir den Entwicklungsaufwand und die Kosten senken.</p>
      </section>}

      {discover && <>
      <section className="studio-intro studio-container" id="studio-intro" aria-labelledby="studio-intro-title">
        <span className="section-label">{language === "de" ? "Technologie mit Haltung" : "Technology with purpose"}</span>
        <div className="studio-reveal"><h1 id="studio-intro-title">{language === "de" ? <>Digital gedacht.<br />Für Menschen gemacht.</> : <>Digital by design.<br />Human by nature.</>}</h1><p>{copy.intro}</p><div className="studio-proof">{copy.proof.map(item => <span key={item}>{item}</span>)}</div></div>
      </section>

      <section className="studio-services studio-container" id="services" aria-labelledby="services-title">
        <div className="studio-section-head studio-reveal"><span className="section-label">{copy.servicesEyebrow}</span><h2 id="services-title">{copy.servicesTitle}</h2><p>{copy.servicesText}</p></div>
        <ProjectSolutionCards language={language} items={copy.services.map(([title, description, cta], index) => ({ type: (["ai-tool", "website", "mobile-app"] as const)[index], title, description, cta }))} />
      </section>

      <section className="studio-products studio-container" id="products" aria-labelledby="product-title">
        <div className="studio-section-head studio-reveal"><span className="section-label">{copy.productEyebrow}</span><h2 id="product-title">{language === "de" ? <>Aus Ideen.<br />Wird Alltag.</> : <>From ideas.<br />Into everyday life.</>}</h2><p>{copy.productText}</p></div>
        <ProductCarousel language={language} />
        <a className="studio-text-link" href={language === "de" ? "/de/produkte" : "/en/products"}>{copy.productCta}</a>
      </section>

      <section className="studio-philosophy studio-container" id="why" aria-labelledby="why-title"><span className="section-label">{copy.whyEyebrow}</span><h2 className="studio-reveal" id="why-title">{language === "de" ? <>Intelligente Technik.<br /><em>Menschliches Gespür.</em></> : <>Intelligent technology.<br /><em>A human touch.</em></>}</h2><div className="studio-philosophy-bottom"><p>{copy.whyText}</p><div className="studio-principles">{copy.principles.map(([title, description]) => <article className="studio-principle" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>

      <section className="studio-process studio-container" id="process" aria-labelledby="process-title"><div className="studio-section-head studio-reveal"><span className="section-label">{copy.processEyebrow}</span><h2 id="process-title">{copy.processTitle}</h2><p>{copy.processText}</p></div><div className="studio-process-grid">{copy.processSteps.map(([number, title, description]) => <article className="studio-reveal" key={number}><h3>{title}</h3><p>{description}</p></article>)}</div><a className="studio-text-link" href={language === "de" ? "/de/arbeitsweise" : "/en/how-we-work"}>{copy.processCta}</a></section>

      <section className="studio-contact studio-container" aria-labelledby="studio-contact-title"><span className="section-label">{copy.closingEyebrow}</span><h2 className="studio-reveal" id="studio-contact-title">{language === "de" ? <>Was haben<br />Sie <em>vor?</em></> : <>What’s<br /><em>next?</em></>}</h2><div><p>{copy.closingText}</p><a className="button primary" href={projectStartPath}>{copy.closingCta}</a></div></section>
      </>}
    </main>

    {discover && <SiteFooter language={language} />}
  </div>;
}
