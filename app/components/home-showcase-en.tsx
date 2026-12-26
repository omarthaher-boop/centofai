"use client";

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import Link from "next/link";
import BrandLogo from "./brand-logo";
import LanguageMenu from "./language-menu";
import SiteFooter from "./site-footer";
import useMobileMenuAccessibility from "./use-mobile-menu-accessibility";
import { AiArt, AppsArt, SceneCards, StatusSteps, WebArt } from "./home-showcase-art-en";

const nav = [
  ["Home", "/en"],
  ["Services", "/en/services"],
  ["Products", "/en/products"],
  ["How we work", "/en/how-we-work"],
  ["About us", "/en/about"],
  ["Contact", "/en/contact"],
] as const;

const steps = ["Idea", "Concept", "Code", "Reviewed"] as const;

const offers = [
  { title: "Apps", text: "For iPhone and Android, from the first screen to the store.", href: "/en/services/mobile-apps", Art: AppsArt },
  { title: "AI tools", text: "Assistants and automation for your working day.", href: "/en/services/digital-tools", Art: AiArt },
  { title: "Websites", text: "Fast, clear and easy to read on every device.", href: "/en/services/websites", Art: WebArt },
];

export default function HomeShowcaseEnglish() {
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
    root.lang = "en";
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

  return <div className={`hs hs-en${paused ? " hs-paused" : ""}`} id="top">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="hs-header">
      <div className="hs-nav">
        <BrandLogo language="en" />
        <nav ref={navRef} id="main-navigation" className={menuOpen ? "hs-links hs-open" : "hs-links"} aria-label="Main navigation">
          {nav.map(([label, href]) => <Link key={href} href={href} aria-current={href === "/en" ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</Link>)}
        </nav>
        <div className="hs-actions">
          <LanguageMenu language="en" de="/de" en="/en" />
          <Link className="hs-cta" href="/en/start-project">Start a project</Link>
          <button ref={toggleRef} type="button" className="hs-burger" onClick={() => setMenuOpen(!menuOpen)} aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"}><span /><span /><span /></button>
        </div>
      </div>
    </header>

    <main id="main-content">
      <section className="hs-hero" aria-labelledby="hero-title">
        <h1 id="hero-title">Ideas and control stay with people. <span>Programming by AI.</span></h1>
        <p className="hs-rotor">Your idea becomes <span className="hs-words"><span className="hs-word">your website.</span><span className="hs-word">your app.</span><span className="hs-word">your AI tool.</span></span></p>
        <p className="hs-lead">From the first idea to a reviewed app: you set the direction.</p>
        <div className="hs-buttons">
          <Link className="hs-button hs-solid" href="/en/contact">Discuss your idea</Link>
          <Link className="hs-button hs-line" href="/en/products">Our tools</Link>
          <Link className="hs-button hs-soft" href="/en/discover">Learn more <span aria-hidden="true">↓</span></Link>
        </div>

        <div ref={stage} className="hs-stage" data-step={step} onPointerMove={tilt} onPointerLeave={levelOut} onClick={openLayer}>
          <div className="hs-scene" role="img" aria-label="Example in four steps: idea, concept, code and reviewed finance dashboard">
            <div className="hs-tilt" aria-hidden="true"><SceneCards /></div>
          </div>
        </div>
        <div className="hs-steps" role="group" aria-label="Choose a step">
          {steps.map((label, index) => <button key={label} type="button" aria-pressed={step === index} onClick={() => setStep(index)}><b>{index + 1}</b>{label}</button>)}
        </div>
        <div className="hs-status" aria-hidden="true"><StatusSteps /></div>
        <button type="button" className="hs-pause" onClick={() => setPaused(!paused)} aria-pressed={paused}>{paused ? "Resume animation" : "Pause animation"}</button>
      </section>

      <section className="hs-offers" id="mehr" aria-labelledby="offers-title">
        <h2 id="offers-title">Apps, AI tools and websites</h2>
        <div className="hs-grid">
          {offers.map(({ title, text, href, Art }) => <article key={title} className="hs-tile">
            <div className="hs-art" aria-hidden="true"><div><Art /></div></div>
            <h3><Link href={href}>{title}</Link></h3>
            <p>{text}</p>
          </article>)}
        </div>
      </section>

      <section className="hs-start" aria-labelledby="start-title">
        <h2 id="start-title">Start your project</h2>
        <ol><li>Describe your idea</li><li>Agree on the concept</li><li>Review the result</li></ol>
        <Link className="hs-button hs-gradient" href="/en/start-project">Start a project <span aria-hidden="true">→</span></Link>
      </section>
    </main>

    <SiteFooter language="en" />
  </div>;
}
