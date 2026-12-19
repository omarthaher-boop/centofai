"use client";
import LanguageMenu from "./language-menu";

import Link from "next/link";
import { useParams } from "next/navigation";
import BrandLogo from "./brand-logo";
import LanguagePreferenceLink from "./language-preference-link";
import SiteFooter from "./site-footer";
import type { Language } from "./home-experience";

const copy = {
  de: {
    navigation: "Navigation für nicht gefundene Seite",
    home: "Startseite",
    contact: "Projekt starten",
    eyebrow: "Seite nicht gefunden",
    title: "Diese Seite gibt es leider nicht.",
    text: "Die aufgerufene Adresse ist möglicherweise veraltet oder wurde falsch eingegeben. Über die folgenden Wege gelangen Sie direkt zurück zu CentofAi.",
    primary: "Zur Startseite",
    secondary: "Leistungen entdecken",
    languages: "Sprache auswählen",
    skip: "Zum Inhalt springen",
  },
  en: {
    navigation: "Not found page navigation",
    home: "Home",
    contact: "Start a project",
    eyebrow: "Page not found",
    title: "This page does not exist.",
    text: "The address may be outdated or mistyped. Use one of the following links to return directly to CentofAi.",
    primary: "Back to home",
    secondary: "Explore services",
    languages: "Select language",
    skip: "Skip to content",
  },
} as const;

export default function NotFoundExperience() {
  const params = useParams<{ language?: string | string[] }>();
  const routeLanguage = Array.isArray(params.language) ? params.language[0] : params.language;
  const language: Language = routeLanguage === "en" ? "en" : "de";
  const content = copy[language];
  const homeHref = `/${language}`;
  const servicesHref = language === "de" ? "/de/leistungen" : "/en/services";
  const projectHref = language === "de" ? "/de/projekt-starten" : "/en/start-project";
  const pageTitle = language === "de" ? "Seite nicht gefunden — CentofAi" : "Page Not Found — CentofAi";

  return <><title>{pageTitle}</title><div className="site-shell not-found-shell" id="top">
    <a className="skip-link" href="#main-content">{content.skip}</a>
    <header className="site-header">
      <div className="header-inner">
        <BrandLogo language={language} />
        <nav className="not-found-nav" aria-label={content.navigation}>
          <Link href={homeHref}>{content.home}</Link>
        </nav>
        <div className="header-actions">
          <LanguageMenu language={language} de="/de" en="/en" />
          <Link className="header-cta" href={projectHref}>{content.contact}</Link>
        </div>
      </div>
    </header>

    <main id="main-content" className="not-found-main">
      <section className="not-found-card" aria-labelledby="not-found-title">
        <div className="not-found-code" aria-hidden="true">404</div>
        <div className="not-found-copy">
          <span className="section-label">{content.eyebrow}</span>
          <h1 id="not-found-title">{content.title}</h1>
          <p>{content.text}</p>
          <div className="not-found-actions">
            <Link className="button primary" href={homeHref}>{content.primary}<span aria-hidden="true">→</span></Link>
            <Link className="button secondary" href={servicesHref}>{content.secondary}<span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </main>

    <SiteFooter language={language} />
  </div></>;
}
