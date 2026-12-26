"use client";
import MobileOverview from "./mobile-overview";
import MobileOverviewEnglish from "./mobile-overview-en";
import Link from "next/link";
import LanguageMenu from "./language-menu";

import { useEffect, useState } from "react";
import type { Language } from "./home-experience";
import ProductCarousel from "./product-carousel";
import SiteFooter from "./site-footer";
import BrandLogo from "./brand-logo";
import useMobileMenuAccessibility from "./use-mobile-menu-accessibility";
import { safeLocalStorage } from "./browser-storage";

export type ProductsView = "overview" | "fahrtdoc";
type Theme = "light" | "dark";

const paths = {
  de: { overview: "/de/produkte", fahrtdoc: "/de/produkte/fahrtdoc" },
  en: { overview: "/en/products", fahrtdoc: "/en/products/fahrtdoc" },
} as const;

const content = {
  de: {
    nav: ["Home", "Leistungen", "Produkte", "Arbeitsweise", "Über uns", "Kontakt"],
    navLinks: ["/de", "/de/leistungen", "/de/produkte", "/de/arbeitsweise", "/de/ueber-uns", "/de/kontakt"],
    contact: "Projekt starten", menu: "Navigation öffnen", language: "Sprache auswählen", light: "Helles Design aktivieren", dark: "Dunkles Design aktivieren", skip: "Zum Inhalt springen",
    overview: {
      eyebrow: "Produkte von CentofAi", title: "Digitale Produkte, die Arbeit und Alltag vereinfachen.",
      intro: "Neben individuellen Kundenprojekten entwickelt CentofAi eigene digitale Produkte. FahrtDoc, DABTLIST, Centoly und Plalendo gehören zu diesem Portfolio – CentofAi bleibt die Digitalagentur dahinter. Jedes Produkt beginnt mit einem konkreten Problem und wird auf klare Nutzung, verlässliche Funktion und langfristige Erweiterbarkeit ausgerichtet.",
      imageAlt: "CentofAi Produktwelt mit Smartphone und modularen digitalen Anwendungen",
      proof: ["Konkretes Problem", "Klare Nutzerführung", "Erweiterbare Produktbasis"],
      portfolioEyebrow: "Unser Produktportfolio", portfolioTitle: "Digitale Produkte von CentofAi.",
      portfolioText: "Vier eigenständige Lösungen für Mobilität, Finanzen, digitale Kontakte und Teamplanung.",
      fahrtdocLabel: "Mobilitäts- & Dokumentations-App", fahrtdocTitle: "FahrtDoc", fahrtdocText: "Fahrten erfassen, sinnvoll kategorisieren und übersichtlich für persönliche, geschäftliche oder steuerliche Zwecke dokumentieren.",
      fahrtdocPoints: ["Fahrterfassung", "Private & geschäftliche Kategorien", "PDF-, CSV- und E-Mail-Export"], productCta: "FahrtDoc ansehen",
      dabtlistLabel: "Finanz- & Budget-Tool", dabtlistTitle: "DABTLIST", dabtlistText: "Einnahmen, Ausgaben, Budgets und Verträge übersichtlich verwalten – für private und geschäftliche Finanzen.",
      dabtlistPoints: ["Finanzen & Budgets im Überblick", "Belege, Verträge & wiederkehrende Zahlungen", "PDF- und CSV-Berichte"], dabtlistCta: "DABTLIST ansehen", dabtlistDownload: "Download",
      centolyLabel: "Digitale Visitenkarte", centolyTitle: "Centoly", centolyText: "Centoly ersetzt die klassische Visitenkarte: Kundinnen und Kunden scannen den QR-Code und speichern Ihre freigegebenen Kontaktdaten ohne Abtippen. So finden sie Sie nach dem Gespräch schnell wieder.",
      centolyPoints: ["Berufliche und private Karten getrennt verwalten", "Vor dem Teilen Angaben auswählen", "Kontakt per QR-Code ins Adressbuch übernehmen"],
      centolyCta: "Centoly ansehen",
      plalendoLabel: "Team- & Dienstplanung", plalendoTitle: "Plalendo", plalendoText: "Ein übersichtliches Tool, um Teams und Dienstpläne gemeinsam zu organisieren und Einsätze klar zuzuordnen.",
      plalendoPoints: ["Teamübersicht", "Dienstplan im Wochenblick", "Klare Einsatzplanung"],
      previewLabel: "Konzeptvorschau", projectCta: "Projekt anfragen",
      futureEyebrow: "Erweiterbare Struktur", futureTitle: "Ein Portfolio, das weiterwächst.",
      futureText: "CentofAi entwickelt weitere digitale Produkte für konkrete Aufgaben in Arbeit und Alltag.",
      values: [["01", "Eigenständige Produktseite"], ["02", "Zweisprachige Präsentation"], ["03", "Flexible Erweiterung"], ["04", "Klare Produktzuordnung"]],
    },
    fahrtdoc: {
      back: "Alle Produkte", status: "In Entwicklung · iOS & Android", eyebrow: "Die intelligente Mobilitäts-App",
      title: "Die smarte App für automatische Fahrterfassung.",
      intro: "FahrtDoc ist die moderne All-in-One-Lösung für intelligente Fahrtendokumentation, professionelle Kostenverwaltung und übersichtliche Steuerunterlagen – einfach, sicher und zuverlässig.",
      primary: "Funktionen entdecken", secondary: "Über den Start informieren",
      heroAlt: "FahrtDoc Dashboard während einer aktiven Fahrt", heroAltTwo: "FahrtDoc Schnellstart für einen Arbeitsweg",
      highlights: [["Automatisch", "GPS-Fahrterfassung"], ["3 Kategorien", "Privat, Arbeitsweg, geschäftlich"], ["Kosten", "Fahrzeugausgaben im Blick"], ["PDF & CSV", "Berichte direkt exportieren"]],
      problemEyebrow: "Alles in einer App", problemTitle: "Fahren statt nachtragen.",
      problemText: "Vergessen Sie manuelle Aufzeichnungen und unübersichtliche Tabellen. FahrtDoc begleitet den gesamten Ablauf: Fahrt starten, Strecke erfassen, Zweck zuordnen, Kosten dokumentieren und strukturierte Unterlagen exportieren.",
      audiences: [["Privatpersonen", "Private Fahrten und Arbeitswege sauber trennen und die persönliche Mobilität überblicken."], ["Selbstständige", "Geschäftliche Kilometer, Zwecke und Fahrzeugkosten nachvollziehbar dokumentieren."], ["Unternehmen", "Fahrten und Kosten strukturiert erfassen und für Buchhaltung oder Steuerberatung aufbereiten."]],
      featureEyebrow: "So funktioniert FahrtDoc", featureTitle: "Vier Ansichten. Ein lückenloser Ablauf.",
      features: [
        ["Ihr Dashboard für jede Fahrt", "Über den Schnellstart wählen Sie Arbeitsweg, Geschäftsreise oder private Fahrt. Kilometer, Verteilung und letzte Fahrten bleiben auf der Startseite sofort sichtbar.", ["Fahrt mit einem Tipp starten", "Statistik nach Zeitraum und Kategorie", "Letzte Fahrten direkt öffnen"], "/fahrtdoc-app-01-dashboard.webp", "FahrtDoc Dashboard mit Schnellstart und Fahrtstatistik"],
        ["GPS-Aufzeichnung in Echtzeit", "Während der Fahrt zeichnet FahrtDoc die Route automatisch auf. Sie sehen Fahrzeit, Strecke und aktuelles Tempo und können die Erfassung jederzeit pausieren oder beenden.", ["Start- und Zielort automatisch erfassen", "Strecke und Dauer live verfolgen", "Aufzeichnung sicher pausieren oder stoppen"], "/fahrtdoc-app-02-live-gps.webp", "FahrtDoc GPS-Aufzeichnung mit Karte"],
        ["Fahrtenbuch und Steuerübersicht", "Alle Fahrten lassen sich durchsuchen, nach Kategorie filtern und nach Zeitraum gruppieren. Relevante Arbeitswege und Geschäftsfahrten werden transparent zusammengefasst.", ["Geschäftlich, Arbeitsweg und Privat filtern", "Steuerlich relevante Kilometer überblicken", "Zeiträume frei auswählen"], "/fahrtdoc-app-03-trips.webp", "FahrtDoc Fahrtenbuch mit Filtern und Steuerübersicht"],
        ["Berichte, die sofort weiterhelfen", "Erstellen Sie aus Ihrer Auswahl professionelle PDF-Berichte, CSV-Dateien oder E-Mail-Zusammenfassungen – inklusive Kilometer-, Kategorien- und Kostenübersicht.", ["PDF für strukturierte Unterlagen", "CSV für eigene Auswertungen", "Auswahl direkt per E-Mail teilen"], "/fahrtdoc-app-04-export.webp", "FahrtDoc Exportmöglichkeiten für PDF, CSV und E-Mail"],
      ],
      costEyebrow: "Kostenverwaltung", costTitle: "Nicht nur Kilometer. Ihre gesamten Fahrzeugkosten.",
      costText: "Erfassen Sie Kraftstoff, Wartung, Versicherung, Parkgebühren und weitere Ausgaben direkt beim Fahrzeug. FahrtDoc zeigt, wie sich Ihre Kosten zusammensetzen, und erstellt auf Wunsch einen übersichtlichen PDF-Bericht.",
      costPoints: [["Kraftstoff & Laden", "Tank- und Ladekosten kategorisiert speichern."], ["Wartung & Versicherung", "Regelmäßige und einmalige Ausgaben nachvollziehen."], ["Belege erfassen", "Belege scannen oder Ausgaben manuell ergänzen."], ["Kostenberichte", "Ausgaben nach Fahrzeug, Kategorie und Zeitraum auswerten."]],
      flowEyebrow: "In vier Schritten startklar", flowTitle: "So nutzen Sie FahrtDoc im Alltag.",
      flow: [["01", "Konto & Fahrzeug", "Registrieren, Land wählen und Ihr Fahrzeug einmalig anlegen."], ["02", "Fahrtzweck wählen", "Privat, Arbeitsweg oder Geschäftsreise antippen."], ["03", "Automatisch aufzeichnen", "GPS erfasst Route, Strecke, Zeit sowie Start- und Zielort."], ["04", "Prüfen & exportieren", "Einträge ergänzen, filtern und als PDF oder CSV ausgeben."]],
      galleryEyebrow: "FahrtDoc im Alltag", galleryTitle: "Jede Funktion ist für einen klaren nächsten Schritt gebaut.",
      galleryText: "Von der sicheren Anmeldung bis zum fertigen Bericht: Die Oberfläche bleibt bewusst verständlich, schnell und auf das Wesentliche konzentriert.",
      posters: [
        ["Kontrolle", "Jede Fahrt bleibt korrigierbar.", "Route, Start, Ziel, Kategorie, Kilometer und Dauer können vor dem Speichern geprüft und ergänzt werden.", "/fahrtdoc-app-05-edit-route.webp", "FahrtDoc Fahrt bearbeiten"],
        ["Export", "Ein Bericht. Wenige Sekunden.", "PDF oder CSV auswählen, steuerlich relevante Beträge einblenden und die gewünschte Fahrtengruppe exportieren.", "/fahrtdoc-app-07-export-dialog.webp", "FahrtDoc Exportdialog"],
        ["Flexibilität", "Auch ohne GPS vollständig.", "Eine vergessene Fahrt lässt sich mit Datum, Adressen, Kategorie, Zweck und Fahrzeug bequem nachtragen.", "/fahrtdoc-app-08-manual-trip.webp", "FahrtDoc Fahrt manuell nachtragen"],
        ["Kosten", "Belege erfassen statt Zettel sammeln.", "Kosten kategorisieren, einen Beleg scannen und die Ausgabe auf Wunsch direkt mit einer Fahrt verknüpfen.", "/fahrtdoc-app-09-add-cost.webp", "FahrtDoc Fahrzeugkosten hinzufügen"],
        ["Einrichtung", "In wenigen Schritten startklar.", "Registrieren, Land und Steuerland festlegen und anschließend das erste Fahrzeug einrichten.", "/fahrtdoc-app-10-register.webp", "FahrtDoc Registrierung"],
        ["Sicherheit", "Persönlicher Zugang. Schnell geschützt.", "Melden Sie sich klassisch oder biometrisch mit Face ID beziehungsweise Fingerabdruck an.", "/fahrtdoc-app-11-login.webp", "FahrtDoc Anmeldung mit biometrischem Zugang"],
      ],
      regionEyebrow: "Datenschutz & DACH", regionTitle: "Ihre Daten. Ihre Kontrolle.",
      regionText: "Der Zugriff ist per Face ID, Fingerabdruck oder Passwort möglich. Standortdaten werden nur für die aktive Fahrterfassung verwendet. Ihre Daten bleiben einsehbar, exportierbar und auf Wunsch löschbar.",
      regionPoints: ["Für Schweiz, Deutschland und Österreich", "Daten jederzeit exportierbar", "Standort nur während aktiver Fahrten", "Steuerliche Werte transparent ausgewiesen"],
      closingEyebrow: "FahrtDoc", closingTitle: "Smarter dokumentieren. Klarer nachweisen. Zeit sparen.", closingText: "Sie möchten FahrtDoc testen oder über den Veröffentlichungstermin informiert werden? Senden Sie uns Ihre Anfrage über das vorbereitete Kontaktformular.", closingCta: "FahrtDoc-Updates anfragen",
    },
    footer: "Eigene digitale Produkte und individuelle Lösungen – entwickelt von CentofAi.",
  },
  en: {
    nav: ["Home", "Services", "Products", "How we work", "About", "Contact"],
    navLinks: ["/en", "/en/services", "/en/products", "/en/how-we-work", "/en/about", "/en/contact"],
    contact: "Start a project", menu: "Open navigation", language: "Select language", light: "Switch to light design", dark: "Switch to dark design", skip: "Skip to content",
    overview: {
      eyebrow: "Products by CentofAi", title: "Digital products that simplify work and everyday life.",
      intro: "Alongside individual client projects, CentofAi develops its own digital products. FahrtDoc, DABTLIST, Centoly and Plalendo are part of this portfolio, while CentofAi remains the digital agency behind it. Each product begins with a specific problem and is designed for clear use, reliable function and long-term extensibility.",
      imageAlt: "CentofAi product ecosystem with a smartphone and modular digital applications",
      proof: ["Specific problem", "Clear user journey", "Extensible product foundation"],
      portfolioEyebrow: "Our product portfolio", portfolioTitle: "Digital products by CentofAi.",
      portfolioText: "Four distinct solutions for mobility, finance, digital connections and team planning.",
      fahrtdocLabel: "Mobility & documentation app", fahrtdocTitle: "FahrtDoc", fahrtdocText: "Capture journeys, categorise them meaningfully and document them clearly for personal, business or tax-related purposes.",
      fahrtdocPoints: ["Journey tracking", "Private & business categories", "PDF, CSV and email export"], productCta: "Explore FahrtDoc",
      dabtlistLabel: "Finance & budget tool", dabtlistTitle: "DABTLIST", dabtlistText: "Manage income, expenses, budgets and contracts clearly – for personal and business finances.",
      dabtlistPoints: ["Finances & budgets at a glance", "Receipts, contracts & recurring payments", "PDF and CSV reports"], dabtlistCta: "Explore DABTLIST", dabtlistDownload: "Download",
      centolyLabel: "Digital business card", centolyTitle: "Centoly", centolyText: "Centoly replaces the traditional business card: customers scan a QR code and save the contact details you choose to share without typing. They can find you again after the conversation.",
      centolyPoints: ["Separate work and personal cards", "Choose details before sharing", "Save a contact from a QR code"],
      centolyCta: "Explore Centoly (DE)",
      plalendoLabel: "Team & shift planning", plalendoTitle: "Plalendo", plalendoText: "A clear tool for organising teams and shift schedules together and assigning work with confidence.",
      plalendoPoints: ["Team overview", "Weekly shift schedule", "Clear assignments"],
      previewLabel: "Concept preview", projectCta: "Enquire about this project",
      futureEyebrow: "Extensible structure", futureTitle: "A growing product portfolio.",
      futureText: "CentofAi develops more digital products for specific tasks at work and in everyday life.",
      values: [["01", "Dedicated product page"], ["02", "Bilingual presentation"], ["03", "Flexible expansion"], ["04", "Clear product ownership"]],
    },
    fahrtdoc: {
      back: "All products", status: "In development · iOS & Android", eyebrow: "The intelligent mobility app",
      title: "The smart app for automatic journey tracking.",
      intro: "FahrtDoc is the modern all-in-one solution for intelligent mileage tracking, professional vehicle cost management and clear tax documentation – simple, secure and reliable.",
      primary: "Explore the features", secondary: "Get launch updates",
      heroAlt: "FahrtDoc dashboard during an active journey", heroAltTwo: "FahrtDoc quick start for a commute",
      highlights: [["Automatic", "GPS journey tracking"], ["3 categories", "Personal, commute, business"], ["Costs", "Vehicle expenses at a glance"], ["PDF & CSV", "Export reports instantly"]],
      problemEyebrow: "Everything in one app", problemTitle: "Drive instead of reconstructing records.",
      problemText: "Forget manual notes and confusing spreadsheets. FahrtDoc supports the entire workflow: start a journey, capture the route, assign its purpose, document costs and export structured records.",
      audiences: [["Individuals", "Keep personal journeys and commutes separate and understand your mobility."], ["Self-employed", "Document business mileage, purposes and vehicle costs transparently."], ["Companies", "Prepare structured journey and cost records for accounting or tax advisers."]],
      featureEyebrow: "How FahrtDoc works", featureTitle: "Four views. One complete workflow.",
      features: [
        ["Your dashboard for every journey", "Use quick start to choose commute, business or personal travel. Mileage, category distribution and recent journeys remain visible on the home screen.", ["Start with one tap", "Statistics by period and category", "Open recent journeys instantly"], "/fahrtdoc-app-01-dashboard.webp", "FahrtDoc dashboard with quick start and journey statistics"],
        ["Real-time GPS tracking", "FahrtDoc records the route automatically while you drive. See time, distance and current speed, and pause or stop tracking at any time.", ["Capture start and destination automatically", "Follow distance and duration live", "Pause or stop tracking safely"], "/fahrtdoc-app-02-live-gps.webp", "FahrtDoc GPS tracking with map"],
        ["Mileage log and tax overview", "Search every journey, filter by category and group by period. Relevant commutes and business journeys are summarised transparently.", ["Filter business, commute and personal", "Review tax-relevant mileage", "Choose flexible reporting periods"], "/fahrtdoc-app-03-trips.webp", "FahrtDoc journey log with filters and tax overview"],
        ["Reports that are ready to use", "Turn your selection into professional PDF reports, CSV files or email summaries including mileage, categories and vehicle costs.", ["PDF for structured records", "CSV for your own analysis", "Share a selection by email"], "/fahrtdoc-app-04-export.webp", "FahrtDoc export options for PDF, CSV and email"],
      ],
      costEyebrow: "Vehicle cost management", costTitle: "More than mileage. Your complete vehicle costs.",
      costText: "Record fuel, maintenance, insurance, parking and other expenses directly against a vehicle. FahrtDoc shows how costs are distributed and can create a clear PDF report.",
      costPoints: [["Fuel & charging", "Store fuel and charging costs by category."], ["Maintenance & insurance", "Track recurring and one-off expenses."], ["Receipts", "Scan a receipt or add an expense manually."], ["Cost reports", "Analyse costs by vehicle, category and period."]],
      flowEyebrow: "Ready in four steps", flowTitle: "How to use FahrtDoc every day.",
      flow: [["01", "Account & vehicle", "Register, choose your country and add a vehicle once."], ["02", "Choose the purpose", "Tap personal, commute or business travel."], ["03", "Track automatically", "GPS captures route, mileage, time, start and destination."], ["04", "Review & export", "Complete entries, filter them and export PDF or CSV reports."]],
      galleryEyebrow: "FahrtDoc in everyday use", galleryTitle: "Every function is built around a clear next step.",
      galleryText: "From secure access to the finished report, the interface stays deliberately clear, fast and focused on what matters.",
      posters: [
        ["Control", "Every journey remains editable.", "Review and complete the route, start, destination, category, mileage and duration before saving.", "/fahrtdoc-app-05-edit-route.webp", "Edit a journey in FahrtDoc"],
        ["Export", "One report. A few seconds.", "Choose PDF or CSV, include deductible values and export the selected set of journeys.", "/fahrtdoc-app-07-export-dialog.webp", "FahrtDoc export dialog"],
        ["Flexibility", "Complete even without GPS.", "Add a missed journey with date, addresses, category, purpose and vehicle.", "/fahrtdoc-app-08-manual-trip.webp", "Add a journey manually in FahrtDoc"],
        ["Costs", "Capture receipts instead of collecting paper.", "Categorise costs, scan a receipt and optionally link the expense to a journey.", "/fahrtdoc-app-09-add-cost.webp", "Add a vehicle cost in FahrtDoc"],
        ["Setup", "Ready in just a few steps.", "Register, choose your country and tax country, then set up the first vehicle.", "/fahrtdoc-app-10-register.webp", "FahrtDoc registration"],
        ["Security", "Personal access. Quickly protected.", "Sign in traditionally or use Face ID and fingerprint authentication.", "/fahrtdoc-app-11-login.webp", "FahrtDoc login with biometric access"],
      ],
      regionEyebrow: "Privacy & DACH", regionTitle: "Your data. Your control.",
      regionText: "Access is available through Face ID, fingerprint or password. Location is used only for active journey tracking. Your data remains viewable, exportable and deletable on request.",
      regionPoints: ["Built for Switzerland, Germany and Austria", "Data can be exported at any time", "Location used only during active journeys", "Tax-related values shown transparently"],
      closingEyebrow: "FahrtDoc", closingTitle: "Document smarter. Prove clearly. Save time.", closingText: "Would you like to test FahrtDoc or receive release updates? Send your enquiry through the prepared contact form.", closingCta: "Request FahrtDoc updates",
    },
    footer: "Own digital products and individual solutions – developed by CentofAi.",
  },
} as const;

function Logo({ language }: { language: Language }) {
  return <BrandLogo language={language} />;
}
function ThemeIcon({ theme }: { theme: Theme }) {
  return theme === "dark" ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a7 7 0 1 0 9 9 8.7 8.7 0 0 1-9-9Z" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
}

export default function ProductsExperience({ language, view }: { language: Language; view: ProductsView }) {
  const copy = content[language];
  const [theme, setTheme] = useState<Theme>("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const { navRef, toggleRef } = useMobileMenuAccessibility(menuOpen, setMenuOpen);
  useEffect(() => {
    document.documentElement.lang = language;
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, [language]);
  function toggleTheme() { const next = theme === "dark" ? "light" : "dark"; setTheme(next); safeLocalStorage.setItem("centof-theme", next); document.documentElement.dataset.theme = next; }
  function saveLanguage(next: Language) { document.cookie = `centof-language=${next}; path=/; max-age=31536000; samesite=lax`; }
  return <div className="site-shell products-site" id="top"><a className="skip-link" href="#main-content">{copy.skip}</a>
    <header className="site-header"><div className="header-inner"><Logo language={language} /><nav ref={navRef} id="main-navigation" className={menuOpen ? "main-nav open" : "main-nav"} aria-label={language === "de" ? "Hauptnavigation" : "Main navigation"}>{copy.nav.map((item, index) => <Link key={item} className={index === 2 ? "current" : ""} href={copy.navLinks[index]} onClick={() => setMenuOpen(false)}>{item}</Link>)}</nav><div className="header-actions"><LanguageMenu language={language} de={paths.de[view]} en={paths.en[view]} /><a className="header-cta" href={language === "de" ? "/de/projekt-starten" : "/en/start-project"}>{copy.contact}</a><button className="theme-toggle" onClick={toggleTheme} aria-label={theme === "dark" ? copy.light : copy.dark}><ThemeIcon theme={theme} /></button><button ref={toggleRef} className={menuOpen ? "menu-toggle active" : "menu-toggle"} onClick={() => setMenuOpen(!menuOpen)} aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? (language === "de" ? "Navigation schließen" : "Close navigation") : copy.menu}><span /><span /><span /></button></div></div></header>
    <main id="main-content" className={view === "overview" ? "has-mo" : undefined}>{view === "overview" && (language === "de" ? <MobileOverview page="produkte" /> : <MobileOverviewEnglish page="produkte" />)}{view === "overview" ? <ProductsOverview language={language} /> : <FahrtDocPage language={language} />}</main>
    <SiteFooter language={language} />
  </div>;
}

function ProductsOverview({ language }: { language: Language }) {
 return <section className="product-gallery-page"><span className="section-label">{language === "de" ? "Produkte von CentofAi" : "Products by CentofAi"}</span><h1>{language === "de" ? <>Digitale Produkte. <em>Klar im Fokus.</em></> : <>Digital products. <em>Clearly in focus.</em></>}</h1><ProductCarousel language={language}/></section>;
}

function FahrtDocPage({ language }: { language: Language }) {
  const copy = content[language].fahrtdoc;
  return <>
    <section className="fahrtdoc-hero"><div className="fahrtdoc-hero-copy"><div className="breadcrumb"><a href={paths[language].overview}>{copy.back}</a><span>／</span><b>FahrtDoc</b></div><div className="fahrtdoc-brand"><img src="/fahrtdoc-logo.jpeg" width="1024" height="1024" decoding="async" alt="FahrtDoc" /><div><span>{copy.eyebrow}</span><b>FahrtDoc</b></div></div><span className="product-status">{copy.status}</span><h1>{copy.title}</h1><p>{copy.intro}</p><div className="fd-hero-slogan">FahrtDoc · {language === "de" ? "Einfach fahren, clever erfassen" : "Drive simply, capture smartly"}</div><div className="hero-actions"><a className="button primary" href="#fahrtdoc-features">{copy.primary}</a><a className="button secondary" href={language === "de" ? "/de/kontakt?project=fahrtdoc#contact" : "/en/contact?project=fahrtdoc#contact"}>{copy.secondary}</a></div></div><div className="fahrtdoc-hero-stage"><div className="fahrtdoc-glow" /><div className="fd-phone main"><img src="/fahrtdoc-app-06-active-dashboard.webp" width="921" height="2048" loading="eager" decoding="async" fetchPriority="high" alt={copy.heroAlt} /></div><div className="fd-phone side"><img src="/fahrtdoc-app-12-commute-start.webp" width="921" height="2048" loading="eager" decoding="async" alt={copy.heroAltTwo} /></div><div className="fd-route" aria-hidden="true"><i /><i /><i /></div></div></section>
    <section className="fahrtdoc-highlights">{copy.highlights.map(([value, label]) => <div key={value}><strong>{value}</strong><span>{label}</span></div>)}</section>
    <section className="fahrtdoc-problem"><div><span className="section-label">{copy.problemEyebrow}</span><h2>{copy.problemTitle}</h2><p>{copy.problemText}</p></div><div>{copy.audiences.map(([title, text], index) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="fahrtdoc-features" id="fahrtdoc-features"><div className="section-heading"><span>{copy.featureEyebrow}</span><h2>{copy.featureTitle}</h2></div><div className="fd-feature-list">{copy.features.map(([title, text, points, image, alt], index) => <article key={title} className={index % 2 ? "reverse" : ""}><div className="fd-feature-copy"><h3>{title}</h3><p>{text}</p><ul>{points.map((point) => <li key={point}><i>✓</i>{point}</li>)}</ul></div><div className="fd-feature-phone"><img src={image} width="921" height="2048" loading="lazy" decoding="async" alt={alt} /></div></article>)}</div></section>
    <section className="fahrtdoc-costs"><div className="fd-cost-visual"><div className="fd-cost-phone"><img src="/fahrtdoc-app-13-costs.webp" width="921" height="2048" loading="lazy" decoding="async" alt={language === "de" ? "FahrtDoc Kostenübersicht für ein Fahrzeug" : "FahrtDoc vehicle cost overview"} /></div><span className="fd-cost-badge">{language === "de" ? "Alles im Blick" : "Everything at a glance"}<b>CHF · EUR</b></span></div><div className="fd-cost-copy"><span className="section-label">{copy.costEyebrow}</span><h2>{copy.costTitle}</h2><p>{copy.costText}</p><div className="fd-cost-points">{copy.costPoints.map(([title, text], index) => <article key={title}><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>
    <section className="fahrtdoc-flow"><div className="section-heading"><span>{copy.flowEyebrow}</span><h2>{copy.flowTitle}</h2></div><div>{copy.flow.map(([number, title, text], index) => <article key={number}><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="fahrtdoc-posters"><div className="gallery-heading"><span className="section-label">{copy.galleryEyebrow}</span><h2>{copy.galleryTitle}</h2><p>{copy.galleryText}</p></div><div className="fd-poster-grid">{copy.posters.map(([eyebrow, title, text, image, alt], index) => <article key={title} className={`fd-poster-card poster-${index + 1}`}><div className="fd-poster-copy"><span>{eyebrow}</span><h3>{title}</h3><p>{text}</p></div><div className="fd-poster-phone"><img src={image} width="921" height="2048" loading="lazy" decoding="async" alt={alt} /></div></article>)}</div></section>
    <section className="fahrtdoc-region"><div className="region-map" aria-hidden="true"><span>DE</span><span>AT</span><span>CH</span><i /></div><div><span className="section-label">{copy.regionEyebrow}</span><h2>{copy.regionTitle}</h2><p>{copy.regionText}</p><ul className="fd-region-points">{copy.regionPoints.map((point) => <li key={point}>✓ {point}</li>)}</ul></div></section>
    <section className="service-closing"><div><span className="section-label">{copy.closingEyebrow}</span><h2>{copy.closingTitle}</h2><p>{copy.closingText}</p></div><a className="button light" href={language === "de" ? "/de/kontakt?project=fahrtdoc#contact" : "/en/contact?project=fahrtdoc#contact"}>{copy.closingCta}</a></section>
  </>;
}
