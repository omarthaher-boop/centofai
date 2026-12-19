import type { Language } from "./home-experience";
import Link from "next/link";
import BrandLogo from "./brand-logo";
import LanguagePreferenceLink from "./language-preference-link";

const footerContent = {
  de: {
    description: "Digitale Tools, professionelle Websites und mobile Apps – entwickelt mit KI und menschlicher Qualitätskontrolle.",
    signature: "Human clarity · AI power",
    exploreTitle: "Entdecken",
    explore: [
      ["Home", "/de"],
      ["Leistungen", "/de/leistungen"],
      ["Produkte", "/de/produkte"],
      ["Arbeitsweise", "/de/arbeitsweise"],
      ["Über uns", "/de/ueber-uns"],
      ["Kontakt", "/de/kontakt"],
    ],
    servicesTitle: "Leistungen",
    services: [
      ["Digitale Tools", "/de/leistungen/digitale-tools"],
      ["Websites", "/de/leistungen/websites"],
      ["Mobile Apps", "/de/leistungen/mobile-apps"],
    ],
    contactTitle: "Kontakt",
    contact: "Projekt starten",
    legalLabel: "Rechtliches",
    legal: [["Impressum", "/de/impressum"], ["Datenschutz", "/de/datenschutz"]],
    languages: "Deutsch · English",
  },
  en: {
    description: "Digital tools, professional websites and mobile apps – developed with AI and human quality control.",
    signature: "Human clarity · AI power",
    exploreTitle: "Explore",
    explore: [
      ["Home", "/en"],
      ["Services", "/en/services"],
      ["Products", "/en/products"],
      ["How we work", "/en/how-we-work"],
      ["About", "/en/about"],
      ["Contact", "/en/contact"],
    ],
    servicesTitle: "Services",
    services: [
      ["Digital tools", "/en/services/digital-tools"],
      ["Websites", "/en/services/websites"],
      ["Mobile apps", "/en/services/mobile-apps"],
    ],
    contactTitle: "Contact",
    contact: "Start a project",
    legalLabel: "Legal",
    legal: [["Legal notice", "/en/legal-notice"], ["Privacy", "/en/privacy"]],
    languages: "Deutsch · English",
  },
} as const;

export default function SiteFooter({ language }: { language: Language }) {
  const copy = footerContent[language];
  const contactHref = language === "de" ? "/de/projekt-starten" : "/en/start-project";

  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand-block">
        <BrandLogo language={language} className="footer-logo" />
        <p>{copy.description}</p>
        <span className="footer-signature"><i aria-hidden="true" />{copy.signature}</span>
      </div>

      <nav className="footer-column" aria-label={copy.exploreTitle}>
        <h2>{copy.exploreTitle}</h2>
        {copy.explore.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
      </nav>

      <nav className="footer-column" aria-label={copy.servicesTitle}>
        <h2>{copy.servicesTitle}</h2>
        {copy.services.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
      </nav>

      <div className="footer-column footer-contact">
        <h2>{copy.contactTitle}</h2>
        <Link className="footer-contact-link" href={contactHref}>{copy.contact}<span aria-hidden="true">↗</span></Link>
        <a href="mailto:info@centof.ai">info@centof.ai</a>
      </div>
    </div>

    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} CentofAi</span>
      <div className="footer-legal" aria-label={copy.legalLabel}>{copy.legal.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}</div>
      <div className="footer-languages" aria-label={copy.languages}>
        <LanguagePreferenceLink language="de" href="/de" active={language === "de"}>DE</LanguagePreferenceLink><span>·</span><LanguagePreferenceLink language="en" href="/en" active={language === "en"}>EN</LanguagePreferenceLink>
      </div>
    </div>
  </footer>;
}
