"use client";
import MobileOverview from "./mobile-overview";
import MobileOverviewEnglish from "./mobile-overview-en";
import Link from "next/link";
import LanguageMenu from "./language-menu";

import { useEffect, useState } from "react";
import type { Language } from "./home-experience";
import BrandLogo from "./brand-logo";
import ContactForm from "./contact-form";
import SiteFooter from "./site-footer";
import useMobileMenuAccessibility from "./use-mobile-menu-accessibility";
import { safeLocalStorage } from "./browser-storage";

type Theme = "light" | "dark";

const paths = { de: "/de/kontakt", en: "/en/contact" } as const;

const content = {
  de: {
    nav: ["Home", "Leistungen", "Produkte", "Arbeitsweise", "Über uns", "Kontakt"],
    navLinks: ["/de", "/de/leistungen", "/de/produkte", "/de/arbeitsweise", "/de/ueber-uns", paths.de],
    contact: "Projekt starten",
    menu: "Navigation öffnen",
    language: "Sprache auswählen",
    light: "Helles Design aktivieren",
    dark: "Dunkles Design aktivieren",
    skip: "Zum Kontaktformular springen",
  },
  en: {
    nav: ["Home", "Services", "Products", "How we work", "About", "Contact"],
    navLinks: ["/en", "/en/services", "/en/products", "/en/how-we-work", "/en/about", paths.en],
    contact: "Start a project",
    menu: "Open navigation",
    language: "Select language",
    light: "Switch to light design",
    dark: "Switch to dark design",
    skip: "Skip to the contact form",
  },
} as const;

function ThemeIcon({ theme }: { theme: Theme }) {
  return theme === "dark"
    ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a7 7 0 1 0 9 9 8.7 8.7 0 0 1-9-9Z" /></svg>
    : <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
}

export default function ContactExperience({ language }: { language: Language }) {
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

  return <div className="site-shell contact-site" id="top">
    <a className="skip-link" href="#contact">{copy.skip}</a>
    <header className="site-header"><div className="header-inner">
      <BrandLogo language={language} />
      <nav ref={navRef} id="main-navigation" className={menuOpen ? "main-nav open" : "main-nav"} aria-label={language === "de" ? "Hauptnavigation" : "Main navigation"}>
        {copy.nav.map((item, index) => <Link key={item} className={index === 5 ? "current" : ""} href={copy.navLinks[index]} onClick={() => setMenuOpen(false)}>{item}</Link>)}
      </nav>
      <div className="header-actions">
        <LanguageMenu language={language} de={paths.de} en={paths.en} />
        <a className="header-cta" href={language === "de" ? "/de/projekt-starten" : "/en/start-project"}>{copy.contact}</a>
        <button className="theme-toggle" onClick={toggleTheme} aria-label={theme === "dark" ? copy.light : copy.dark}><ThemeIcon theme={theme} /></button>
        <button ref={toggleRef} className={menuOpen ? "menu-toggle active" : "menu-toggle"} onClick={() => setMenuOpen(!menuOpen)} aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? (language === "de" ? "Navigation schließen" : "Close navigation") : copy.menu}><span /><span /><span /></button>
      </div>
    </div></header>

    <main className="contact-page-main">
      {language === "de" ? <MobileOverview page="kontakt" /> : <MobileOverviewEnglish page="kontakt" />}
      <ContactForm language={language} />
    </main>

    <SiteFooter language={language} />
  </div>;
}
