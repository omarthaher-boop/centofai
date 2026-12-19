"use client";
import Link from "next/link";
import LanguageMenu from "./language-menu";

import { useEffect, useState } from "react";
import type { Language } from "./home-experience";
import BrandLogo from "./brand-logo";
import SiteFooter from "./site-footer";
import useMobileMenuAccessibility from "./use-mobile-menu-accessibility";
import { safeLocalStorage } from "./browser-storage";

export type LegalView = "imprint" | "privacy";
type Theme = "light" | "dark";

const paths = {
  imprint: { de: "/de/impressum", en: "/en/legal-notice" },
  privacy: { de: "/de/datenschutz", en: "/en/privacy" },
} as const;

const common = {
  de: {
    nav: ["Home", "Leistungen", "Produkte", "Arbeitsweise", "Über uns", "Kontakt"],
    navLinks: ["/de", "/de/leistungen", "/de/produkte", "/de/arbeitsweise", "/de/ueber-uns", "/de/kontakt"],
    contact: "Projekt starten",
    menu: "Navigation öffnen",
    language: "Sprache auswählen",
    light: "Helles Design aktivieren",
    dark: "Dunkles Design aktivieren",
    skip: "Zum Inhalt springen",
    back: "Zur Startseite",
    status: "Stand: Dezember 2026",
  },
  en: {
    nav: ["Home", "Services", "Products", "How we work", "About", "Contact"],
    navLinks: ["/en", "/en/services", "/en/products", "/en/how-we-work", "/en/about", "/en/contact"],
    contact: "Start a project",
    menu: "Open navigation",
    language: "Select language",
    light: "Switch to light design",
    dark: "Switch to dark design",
    skip: "Skip to content",
    back: "Back to homepage",
    status: "Last updated: December 2026",
  },
} as const;

const content = {
  de: {
    imprint: {
      eyebrow: "Rechtliches",
      title: "Impressum",
      intro: "Angaben zur Anbieterkennzeichnung gemäß § 5 Digitale-Dienste-Gesetz (DDG).",
      sections: [
        ["Anbieter", <><p><strong>CentofAi</strong><br />Geschäftsführer: PD. Dr. Omar Thaher</p><p>Wuhlestrasse 7a<br />12683 Berlin<br />Deutschland</p></>],
        ["Kontakt", <p>E-Mail: <a href="mailto:info@centof.ai">info@centof.ai</a></p>],
        ["Verantwortlich für die Inhalte", <p>PD. Dr. Omar Thaher<br />Wuhlestrasse 7a<br />12683 Berlin</p>],
        ["Haftung für Inhalte", <p>Die Inhalte dieser Website werden mit größtmöglicher Sorgfalt erstellt. Eine Gewähr für Richtigkeit, Vollständigkeit und Aktualität kann dennoch nicht übernommen werden. Gesetzliche Verpflichtungen zur Entfernung oder Sperrung von Informationen bleiben unberührt.</p>],
        ["Haftung für externe Links", <p>Diese Website kann Links zu externen Websites enthalten. Für deren Inhalte sind ausschließlich die jeweiligen Betreiber verantwortlich. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Bei Bekanntwerden einer Rechtsverletzung werden entsprechende Links entfernt.</p>],
        ["Urheberrecht", <p>Die auf dieser Website erstellten Inhalte, Texte, Designs und Grafiken unterliegen dem Urheberrecht. Eine Vervielfältigung, Bearbeitung oder Verbreitung außerhalb der gesetzlichen Grenzen bedarf der vorherigen schriftlichen Zustimmung.</p>],
        ["Verbraucherstreitbeilegung", <p>Der Anbieter ist nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>],
      ],
    },
    privacy: {
      eyebrow: "Datenschutz",
      title: "Datenschutzerklärung",
      intro: "Diese Datenschutzerklärung informiert darüber, welche personenbezogenen Daten bei der Nutzung von CentofAi verarbeitet werden und welche Rechte Ihnen zustehen.",
      sections: [
        ["1. Verantwortlicher", <><p><strong>CentofAi</strong><br />Geschäftsführer: PD. Dr. Omar Thaher</p><p>Wuhlestrasse 7a<br />12683 Berlin<br />Deutschland</p><p>E-Mail: <a href="mailto:info@centof.ai">info@centof.ai</a></p></>],
        ["2. Bereitstellung der Website und Hosting", <><p>Beim Aufruf der Website werden technisch erforderliche Verbindungsdaten verarbeitet. Dazu können IP-Adresse, Datum und Uhrzeit, aufgerufene Seite oder Datei, Referrer-URL, Browsertyp, Betriebssystem und Spracheinstellungen gehören.</p><p>Die Verarbeitung erfolgt zur sicheren, stabilen und fehlerfreien Bereitstellung der Website auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Empfänger können die für Betrieb, Hosting, Sicherheit und Auslieferung eingesetzten technischen Dienstleister sein.</p></>],
        ["3. Sprache, Design und lokale Speicherung", <><p>Die gewählte Sprache wird in einem funktionalen Cookie gespeichert. Die Auswahl zwischen hellem und dunklem Design wird im lokalen Speicher des Browsers abgelegt. Bei der Projektplanung können außerdem Entwurfskennungen lokal gespeichert werden, damit ein begonnener Entwurf wieder geöffnet werden kann.</p><p>Diese Speicherungen dienen ausschließlich den ausdrücklich gewünschten Website-Funktionen. Rechtsgrundlagen sind Art. 6 Abs. 1 lit. f DSGVO und, soweit anwendbar, § 25 Abs. 2 TDDDG.</p></>],
        ["4. Kontakt- und Projektanfragen", <><p>Bei einer Kontakt- oder Projektanfrage werden die von Ihnen eingegebenen Angaben verarbeitet. Dazu können Name, E-Mail-Adresse, Telefonnummer, Unternehmen, Projektart, Zeitraum, Projektbeschreibung, ausgewählte Inhalte und Funktionen sowie weitere freiwillige Angaben gehören.</p><p>Die Verarbeitung erfolgt zur Bearbeitung Ihrer Anfrage und zur Durchführung vorvertraglicher Maßnahmen gemäß Art. 6 Abs. 1 lit. b DSGVO. Soweit eine Einwilligung abgefragt wird, beruht die Verarbeitung zusätzlich auf Art. 6 Abs. 1 lit. a DSGVO. Eine Einwilligung kann jederzeit mit Wirkung für die Zukunft widerrufen werden.</p></>],
        ["5. Projektentwürfe und Dateiuploads", <><p>Im Projektstarter können Entwürfe gespeichert und Dateien hochgeladen werden. Gespeicherte Projektdaten und Dateien werden ausschließlich zur Bearbeitung, Wiederaufnahme und Beantwortung Ihrer Anfrage verwendet. Download-Zugriffe sind durch individuelle, nicht öffentlich auffindbare Kennungen geschützt.</p><p>Laden Sie bitte nur Dateien hoch, die für die Anfrage erforderlich sind und keine unnötigen personenbezogenen oder besonders sensiblen Daten enthalten.</p></>],
        ["6. E-Mail-Kommunikation", <p>Zur Übermittlung und Bearbeitung von Nachrichten können E-Mail- und Benachrichtigungsdienstleister eingesetzt werden. Dabei werden die zur Zustellung erforderlichen Kontakt- und Nachrichtendaten verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO beziehungsweise Art. 6 Abs. 1 lit. f DSGVO.</p>],
        ["7. Schriftarten", <p>Zur einheitlichen Darstellung verwendet die Website lokal auf dem eigenen Hosting bereitgestellte Schriftdateien. Beim Laden der Schriftarten wird keine Verbindung zu Google Fonts oder anderen externen Schriftanbietern hergestellt.</p>],
        ["8. Empfänger und Drittlandübermittlungen", <p>Personenbezogene Daten erhalten nur Stellen, die sie für den Betrieb der Website oder die Bearbeitung Ihrer Anfrage benötigen. Werden Dienstleister außerhalb der Europäischen Union oder des Europäischen Wirtschaftsraums eingesetzt, erfolgt die Übermittlung nur auf Grundlage der gesetzlichen Voraussetzungen, insbesondere eines Angemessenheitsbeschlusses oder geeigneter Garantien.</p>],
        ["9. Speicherdauer", <p>Personenbezogene Daten werden nur so lange gespeichert, wie dies für den jeweiligen Zweck erforderlich ist. Anfrage- und Projektdaten können darüber hinaus gespeichert werden, soweit gesetzliche Aufbewahrungsfristen bestehen oder die Daten zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen benötigt werden.</p>],
        ["10. Ihre Rechte", <><p>Sie haben im Rahmen der gesetzlichen Voraussetzungen das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Erteilte Einwilligungen können jederzeit mit Wirkung für die Zukunft widerrufen werden.</p><p>Zur Ausübung Ihrer Rechte genügt eine Nachricht an <a href="mailto:info@centof.ai">info@centof.ai</a>.</p></>],
        ["11. Beschwerderecht", <p>Sie haben das Recht, sich bei einer Datenschutzaufsichtsbehörde zu beschweren, insbesondere in dem Mitgliedstaat Ihres Aufenthaltsorts, Ihres Arbeitsplatzes oder des Orts des vermuteten Verstoßes.</p>],
        ["12. Sicherheit und Aktualisierung", <p>CentofAi setzt angemessene technische und organisatorische Maßnahmen ein, um personenbezogene Daten vor Verlust, Missbrauch und unbefugtem Zugriff zu schützen. Diese Datenschutzerklärung wird angepasst, wenn sich Funktionen, Dienstleister oder rechtliche Anforderungen ändern.</p>],
      ],
    },
  },
  en: {
    imprint: {
      eyebrow: "Legal",
      title: "Legal notice",
      intro: "Provider information pursuant to Section 5 of the German Digital Services Act (DDG).",
      sections: [
        ["Provider", <><p><strong>CentofAi</strong><br />Managing Director: PD Dr Omar Thaher</p><p>Wuhlestrasse 7a<br />12683 Berlin<br />Germany</p></>],
        ["Contact", <p>Email: <a href="mailto:info@centof.ai">info@centof.ai</a></p>],
        ["Responsible for content", <p>PD Dr Omar Thaher<br />Wuhlestrasse 7a<br />12683 Berlin</p>],
        ["Liability for content", <p>The content of this website is prepared with the greatest possible care. Nevertheless, no guarantee can be given for its accuracy, completeness or currentness. Statutory obligations to remove or block information remain unaffected.</p>],
        ["External links", <p>This website may contain links to external websites. The respective providers are solely responsible for their content. No unlawful content was identifiable when a link was added. Links will be removed if a legal infringement becomes known.</p>],
        ["Copyright", <p>Content, text, designs and graphics created for this website are protected by copyright. Reproduction, adaptation or distribution beyond statutory limits requires prior written consent.</p>],
        ["Consumer dispute resolution", <p>The provider is neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.</p>],
      ],
    },
    privacy: {
      eyebrow: "Privacy",
      title: "Privacy policy",
      intro: "This policy explains which personal data is processed when you use CentofAi and which rights are available to you.",
      sections: [
        ["1. Controller", <><p><strong>CentofAi</strong><br />Managing Director: PD Dr Omar Thaher</p><p>Wuhlestrasse 7a<br />12683 Berlin<br />Germany</p><p>Email: <a href="mailto:info@centof.ai">info@centof.ai</a></p></>],
        ["2. Website delivery and hosting", <><p>When you access this website, technically necessary connection data is processed. This may include your IP address, date and time, requested page or file, referrer URL, browser type, operating system and language settings.</p><p>The data is processed to provide the website securely, reliably and without errors on the basis of Article 6(1)(f) GDPR. Recipients may include technical providers used for operation, hosting, security and content delivery.</p></>],
        ["3. Language, theme and local storage", <><p>Your language choice is stored in a functional cookie. The light or dark theme preference is stored locally in your browser. During project planning, draft identifiers may also be saved locally so that an unfinished draft can be reopened.</p><p>These storage operations are used only for functions expressly requested by the user. The legal bases are Article 6(1)(f) GDPR and, where applicable, Section 25(2) TDDDG.</p></>],
        ["4. Contact and project enquiries", <><p>When you submit a contact or project enquiry, we process the information you provide. This may include your name, email address, telephone number, company, project type, timeline, project description, selected content and functions, and other voluntary details.</p><p>Processing is necessary to respond to your enquiry and take steps prior to entering into a contract under Article 6(1)(b) GDPR. Where consent is requested, processing is additionally based on Article 6(1)(a) GDPR. Consent may be withdrawn at any time with future effect.</p></>],
        ["5. Project drafts and file uploads", <><p>The project starter allows you to save drafts and upload files. Stored project data and files are used solely to process, resume and respond to your enquiry. Download access is protected by individual identifiers that are not publicly discoverable.</p><p>Please upload only files that are necessary for the enquiry and do not contain unnecessary personal or particularly sensitive data.</p></>],
        ["6. Email communication", <p>Email and notification service providers may be used to transmit and process messages. The contact and message data required for delivery is processed on the basis of Article 6(1)(b) GDPR or Article 6(1)(f) GDPR.</p>],
        ["7. Fonts", <p>The website uses font files served locally from its own hosting for consistent presentation. Loading the fonts does not establish a connection to Google Fonts or other external font providers.</p>],
        ["8. Recipients and international transfers", <p>Personal data is disclosed only to parties that require it to operate the website or respond to your enquiry. If providers outside the European Union or European Economic Area are used, a transfer takes place only in accordance with the legal requirements, particularly an adequacy decision or appropriate safeguards.</p>],
        ["9. Retention", <p>Personal data is retained only for as long as necessary for the relevant purpose. Enquiry and project data may be retained for longer where statutory retention requirements apply or where it is required to establish, exercise or defend legal claims.</p>],
        ["10. Your rights", <><p>Subject to the statutory requirements, you have the right of access, rectification, erasure, restriction of processing, data portability and objection. Consent may be withdrawn at any time with future effect.</p><p>To exercise your rights, email <a href="mailto:info@centof.ai">info@centof.ai</a>.</p></>],
        ["11. Right to lodge a complaint", <p>You have the right to lodge a complaint with a data protection supervisory authority, particularly in the Member State of your habitual residence, place of work or the place of the alleged infringement.</p>],
        ["12. Security and updates", <p>CentofAi uses appropriate technical and organisational measures to protect personal data against loss, misuse and unauthorised access. This policy will be updated when functions, providers or legal requirements change.</p>],
      ],
    },
  },
} as const;

function ThemeIcon({ theme }: { theme: Theme }) {
  return theme === "dark"
    ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a7 7 0 1 0 9 9 8.7 8.7 0 0 1-9-9Z" /></svg>
    : <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
}

export default function LegalExperience({ language, view }: { language: Language; view: LegalView }) {
  const copy = common[language];
  const page = content[language][view];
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

  return <div className="site-shell legal-site" id="top">
    <a className="skip-link" href="#main-content">{copy.skip}</a>
    <header className="site-header"><div className="header-inner">
      <BrandLogo language={language} />
      <nav ref={navRef} id="main-navigation" className={menuOpen ? "main-nav open" : "main-nav"} aria-label={language === "de" ? "Hauptnavigation" : "Main navigation"}>
        {copy.nav.map((item, index) => <Link key={item} href={copy.navLinks[index]} onClick={() => setMenuOpen(false)}>{item}</Link>)}
      </nav>
      <div className="header-actions">
        <LanguageMenu language={language} de={paths[view].de} en={paths[view].en} />
        <a className="header-cta" href={language === "de" ? "/de/projekt-starten" : "/en/start-project"}>{copy.contact}</a>
        <button className="theme-toggle" onClick={toggleTheme} aria-label={theme === "dark" ? copy.light : copy.dark}><ThemeIcon theme={theme} /></button>
        <button ref={toggleRef} className={menuOpen ? "menu-toggle active" : "menu-toggle"} onClick={() => setMenuOpen(!menuOpen)} aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? (language === "de" ? "Navigation schließen" : "Close navigation") : copy.menu}><span /><span /><span /></button>
      </div>
    </div></header>

    <main id="main-content" className="legal-main">
      <section className="legal-hero">
        <a href={`/${language}`}>← {copy.back}</a>
        <span className="section-label">{page.eyebrow}</span>
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
        <small>{copy.status}</small>
      </section>
      <section className="legal-content" aria-label={page.title}>
        {page.sections.map(([title, body], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h2>{title}</h2>{body}</div></article>)}
      </section>
    </main>
    <SiteFooter language={language} />
  </div>;
}
