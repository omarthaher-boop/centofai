"use client";

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import Link from "next/link";
import BrandLogo from "./brand-logo";
import LanguageMenu from "./language-menu";
import SiteFooter from "./site-footer";
import useMobileMenuAccessibility from "./use-mobile-menu-accessibility";
import { AiArt, AppsArt, SceneCards, StatusSteps, WebArt } from "./home-showcase-art";

const nav = [
  ["Home", "/de"],
  ["Leistungen", "/de/leistungen"],
  ["Produkte", "/de/produkte"],
  ["Arbeitsweise", "/de/arbeitsweise"],
  ["Über uns", "/de/ueber-uns"],
  ["Kontakt", "/de/kontakt"],
] as const;

const steps = ["Idee", "Konzept", "Code", "Geprüft"] as const;

const offers = [
  { title: "Apps", text: "Für iPhone und Android, vom ersten Screen bis zum Store.", href: "/de/leistungen/mobile-apps", Art: AppsArt },
  { title: "KI-Tools", text: "Assistenten und Automationen für Ihren Arbeitsalltag.", href: "/de/leistungen/digitale-tools", Art: AiArt },
  { title: "Websites", text: "Schnell, klar und auf jedem Gerät gut lesbar.", href: "/de/leistungen/websites", Art: WebArt },
];

export default function HomeShowcase() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  // Phones stack the four layers; the checked result is open first.
  const [step, setStep] = useState(3);
  const stage = useRef<HTMLDivElement>(null);
  const { navRef, toggleRef } = useMobileMenuAccessibility(menuOpen, setMenuOpen);

  useEffect(() => {
    // This page is designed dark only. The stored preference stays untouched for all other pages.
    const root = document.documentElement;
    const previous = root.dataset.theme;
    root.lang = "de";
    root.dataset.theme = "dark";
    return () => { if (previous) root.dataset.theme = previous; };
  }, []);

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

  function openLayer(event: MouseEvent<HTMLDivElement>) {
    const slot = (event.target as Element).closest(".hs-slot");
    if (slot?.parentElement) setStep(Array.from(slot.parentElement.children).indexOf(slot));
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
    <a className="skip-link" href="#main-content">Zum Inhalt springen</a>
    <header className="hs-header">
      <div className="hs-nav">
        <BrandLogo language="de" />
        <nav ref={navRef} id="main-navigation" className={menuOpen ? "hs-links hs-open" : "hs-links"} aria-label="Hauptnavigation">
          {nav.map(([label, href]) => <Link key={href} href={href} aria-current={href === "/de" ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</Link>)}
        </nav>
        <div className="hs-actions">
          <LanguageMenu language="de" de="/de" en="/en" />
          <Link className="hs-cta" href="/de/projekt-starten">Projekt starten</Link>
          <button ref={toggleRef} type="button" className="hs-burger" onClick={() => setMenuOpen(!menuOpen)} aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? "Navigation schließen" : "Navigation öffnen"}><span /><span /><span /></button>
        </div>
      </div>
    </header>

    <main id="main-content">
      <section className="hs-hero" aria-labelledby="hero-title">
        <h1 id="hero-title">Ideen und Kontrolle beim Menschen. <span>Programmierung durch KI.</span></h1>
        <p className="hs-rotor">Aus Ihrer Idee wird <span className="hs-words"><span className="hs-word">Ihre Website.</span><span className="hs-word">Ihre App.</span><span className="hs-word">Ihr KI-Tool.</span></span></p>
        <p className="hs-lead">Vom ersten Satz bis zur geprüften App: Sie bestimmen die Richtung.</p>
        <div className="hs-buttons">
          <Link className="hs-button hs-solid" href="/de/kontakt">Ihre Idee besprechen</Link>
          <Link className="hs-button hs-line" href="/de/produkte">Unsere Tools</Link>
          <Link className="hs-button hs-soft" href="/de/entdecken">Mehr erfahren <span aria-hidden="true">↓</span></Link>
        </div>

        <div ref={stage} className="hs-stage" data-step={step} onPointerMove={tilt} onPointerLeave={levelOut} onClick={openLayer}>
          <div className="hs-scene" role="img" aria-label="Beispiel in vier Schritten: Idee, Konzept, Code und geprüftes Finanz-Dashboard">
            <div className="hs-tilt" aria-hidden="true"><SceneCards /></div>
          </div>
        </div>
        <div className="hs-steps" role="group" aria-label="Schritt wählen">
          {steps.map((label, index) => <button key={label} type="button" aria-pressed={step === index} onClick={() => setStep(index)}><b>{index + 1}</b>{label}</button>)}
        </div>
        <div className="hs-status" aria-hidden="true"><StatusSteps /></div>
        <button type="button" className="hs-pause" onClick={() => setPaused(!paused)} aria-pressed={paused}>{paused ? "Animation fortsetzen" : "Animation pausieren"}</button>
      </section>

      <section className="hs-offers" id="mehr" aria-labelledby="offers-title">
        <h2 id="offers-title">Apps, KI-Tools und Websites</h2>
        <div className="hs-grid">
          {offers.map(({ title, text, href, Art }) => <article key={title} className="hs-tile">
            <div className="hs-art" aria-hidden="true"><div><Art /></div></div>
            <h3><Link href={href}>{title}</Link></h3>
            <p>{text}</p>
          </article>)}
        </div>
      </section>

      <section className="hs-start" aria-labelledby="start-title">
        <h2 id="start-title">Starten Sie Ihr Projekt</h2>
        <ol><li>Idee schildern</li><li>Konzept abstimmen</li><li>Ergebnis prüfen</li></ol>
        <Link className="hs-button hs-gradient" href="/de/projekt-starten">Projekt starten <span aria-hidden="true">→</span></Link>
      </section>
    </main>

    <SiteFooter language="de" />
  </div>;
}
