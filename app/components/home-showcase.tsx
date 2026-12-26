"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import BrandLogo from "./brand-logo";
import LanguageMenu from "./language-menu";
import SiteFooter from "./site-footer";
import useMobileMenuAccessibility from "./use-mobile-menu-accessibility";
import { AiArt, AppsArt, SceneCards, StatusSteps, WebArt } from "./home-showcase-art";

export default function HomeShowcase({ language = "de" }: { language?: "de" | "en" }) {
  const t = (de: string, en: string) => language === "de" ? de : en;
  const nav = language === "de" ? [
    ["Home", "/de"], ["Leistungen", "/de/leistungen"], ["Produkte", "/de/produkte"],
    ["Arbeitsweise", "/de/arbeitsweise"], ["Über uns", "/de/ueber-uns"], ["Kontakt", "/de/kontakt"],
  ] : [
    ["Home", "/en"], ["Services", "/en/services"], ["Products", "/en/products"],
    ["How we work", "/en/how-we-work"], ["About us", "/en/about"], ["Contact", "/en/contact"],
  ];
  const steps = language === "de" ? ["Idee", "Konzept", "Code", "Geprüft"] : ["Idea", "Concept", "Code", "Reviewed"];
  const contactPath = t("/de/kontakt", "/en/contact");
  const productsPath = t("/de/produkte", "/en/products");
  const projectPath = t("/de/projekt-starten", "/en/start-project");
  const offers = [
    { title: "Apps", text: t("Für iPhone und Android, vom ersten Screen bis zum Store.", "For iPhone and Android, from the first screen to the app store."), href: t("/de/leistungen/mobile-apps", "/en/services/mobile-apps"), Art: AppsArt },
    { title: t("KI-Tools", "AI tools"), text: t("Assistenten und Automationen für deinen Arbeitsalltag.", "Assistants and automation for your everyday work."), href: t("/de/leistungen/digitale-tools", "/en/services/digital-tools"), Art: AiArt },
    { title: "Websites", text: t("Schnell, klar und auf jedem Gerät gut lesbar.", "Fast, clear and easy to read on every device."), href: t("/de/leistungen/websites", "/en/services/websites"), Art: WebArt },
  ];
  const [menuOpen, setMenuOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(0);
  const touchStart = useRef(0);
  const stage = useRef<HTMLDivElement>(null);
  const { navRef, toggleRef } = useMobileMenuAccessibility(menuOpen, setMenuOpen);

  useEffect(() => {
    // This page is designed dark only. The stored preference stays untouched for all other pages.
    const root = document.documentElement;
    const previous = root.dataset.theme;
    root.lang = language;
    root.dataset.theme = "dark";
    return () => { if (previous) root.dataset.theme = previous; };
  }, [language]);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    // Scale the fixed-size 3D scene to the available width.
    const fit = () => element.style.setProperty("--s", String(Math.min(1.58, element.clientWidth / 800)));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Phones show one layer at a time and move on by themselves.
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setStep((current) => (current + 1) % steps.length), 3800);
    return () => window.clearTimeout(timer);
  }, [step, paused]);

  function swipe(distance: number) {
    if (Math.abs(distance) < 40) return;
    setStep((current) => (current + (distance < 0 ? 1 : steps.length - 1)) % steps.length);
  }

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    event.currentTarget.style.setProperty("--rx", `${6 - y * 12}deg`);
    event.currentTarget.style.setProperty("--ry", `${17 + x * 22}deg`);
  }

  function levelOut(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--rx");
    event.currentTarget.style.removeProperty("--ry");
  }

  return <div className={`hs${paused ? " hs-paused" : ""}`} id="top">
    <a className="skip-link" href="#main-content">{t("Zum Inhalt springen", "Skip to content")}</a>
    <header className="hs-header">
      <div className="hs-nav">
        <BrandLogo language={language} />
        <nav ref={navRef} id="main-navigation" className={menuOpen ? "hs-links hs-open" : "hs-links"} aria-label={t("Hauptnavigation", "Main navigation")}>
          {nav.map(([label, href]) => <Link key={href} href={href} aria-current={href === `/${language}` ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</Link>)}
        </nav>
        <div className="hs-actions">
          <LanguageMenu language={language} de="/de" en="/en" />
          <Link className="hs-cta" href={projectPath}>{t("Projekt starten", "Start a project")}</Link>
          <button ref={toggleRef} type="button" className="hs-burger" onClick={() => setMenuOpen(!menuOpen)} aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? t("Navigation schließen", "Close navigation") : t("Navigation öffnen", "Open navigation")}><span /><span /><span /></button>
        </div>
      </div>
    </header>

    <main id="main-content">
      <section className="hs-hero" aria-labelledby="hero-title">
        <h1 id="hero-title">{t("Ideen und Kontrolle beim Menschen.", "Ideas and control stay with people.")} <span>{t("Programmierung durch KI.", "Programming powered by AI.")}</span></h1>
        <p className="hs-rotor">{t("Aus deiner Idee wird", "Your idea becomes")} <span className="hs-words"><span className="hs-word">{t("deine Website.", "your website.")}</span><span className="hs-word">{t("deine App.", "your app.")}</span><span className="hs-word">{t("dein KI-Tool.", "your AI tool.")}</span></span></p>
        <p className="hs-lead">{t("Vom ersten Satz bis zur geprüften App: Du bestimmst die Richtung.", "From the first idea to a reviewed app: you set the direction.")}</p>
        <div className="hs-buttons">
          <Link className="hs-button hs-solid" href={contactPath}>{t("Deine Idee besprechen", "Discuss your idea")}</Link>
          <Link className="hs-button hs-line" href={productsPath}>{t("Unsere Tools", "Our tools")}</Link>
          <a className="hs-button hs-soft" href="#mehr">{t("Mehr erfahren", "Discover more")} <span aria-hidden="true">↓</span></a>
        </div>

        <div ref={stage} className="hs-stage" data-step={step} onPointerMove={tilt} onPointerLeave={levelOut} onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }} onTouchEnd={(event) => swipe(event.changedTouches[0].clientX - touchStart.current)}>
          <div className="hs-scene" role="img" aria-label={t("Beispiel in vier Schritten: Idee, Konzept, Code und geprüftes Finanz-Dashboard", "Example in four steps: idea, concept, code and a reviewed finance dashboard")}>
            <div className="hs-tilt" aria-hidden="true"><SceneCards language={language} /></div>
          </div>
        </div>
        <div className="hs-steps" role="group" aria-label={t("Schritt wählen", "Choose a step")}>
          {steps.map((label, index) => <button key={label} type="button" aria-pressed={step === index} onClick={() => setStep(index)}><b>{index + 1}</b>{label}</button>)}
        </div>
        <div className="hs-status" aria-hidden="true"><StatusSteps language={language} /></div>
        <button type="button" className="hs-pause" onClick={() => setPaused(!paused)} aria-pressed={paused}>{paused ? t("Animation fortsetzen", "Resume animation") : t("Animation pausieren", "Pause animation")}</button>
      </section>

      <section className="hs-offers" id="mehr" aria-labelledby="offers-title">
        <h2 id="offers-title">{t("Apps, KI-Tools und Websites", "Apps, AI tools and websites")}</h2>
        <div className="hs-grid">
          {offers.map(({ title, text, href, Art }) => <article key={title} className="hs-tile">
            <div className="hs-art" aria-hidden="true"><div><Art language={language} /></div></div>
            <h3><Link href={href}>{title}</Link></h3>
            <p>{text}</p>
          </article>)}
        </div>
      </section>

      <section className="hs-start" aria-labelledby="start-title">
        <h2 id="start-title">{t("Starte dein Projekt", "Start your project")}</h2>
        <ol><li>{t("Idee schildern", "Share your idea")}</li><li>{t("Konzept abstimmen", "Agree on the concept")}</li><li>{t("Ergebnis prüfen", "Review the result")}</li></ol>
        <Link className="hs-button hs-gradient" href={projectPath}>{t("Projekt starten", "Start a project")} <span aria-hidden="true">→</span></Link>
      </section>
    </main>

    <SiteFooter language={language} />
  </div>;
}
