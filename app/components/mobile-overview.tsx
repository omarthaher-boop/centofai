"use client";

// Phone-only view (max. 760px) of the German overview pages: hero image and a wallet-style card stack.
// The desktop markup stays untouched; mobile-overview.css switches between the two.
import Link from "next/link";
import type { ReactNode } from "react";

export type MobilePage = "produkte" | "leistungen" | "arbeitsweise" | "ueber-uns" | "kontakt";

const heroes: Partial<Record<MobilePage, { src: string; width: string; left: string }>> = {
  "leistungen": { src: "/centofai-services-blue-violet.webp", width: "213%", left: "-104%" },
  "arbeitsweise": { src: "/centofai-workflow-blue-violet.webp", width: "159%", left: "-57%" },
  "ueber-uns": { src: "/centofai-about-blue-violet.webp", width: "217%", left: "-117%" },
};

const heads: Record<MobilePage, [string, string]> = {
  produkte: ["Produkte von CentofAi", "Digitale Produkte, die Arbeit und Alltag vereinfachen."],
  leistungen: ["Leistungen", "Digitale Produkte, die echte Aufgaben lösen."],
  arbeitsweise: ["Unsere Arbeitsweise", "Vom Problem zur funktionierenden digitalen Lösung."],
  "ueber-uns": ["Über CentofAi", "Digitale Lösungen. Mit KI beschleunigt. Von Menschen verantwortet."],
  kontakt: ["Projektanfrage", "Ein klarer erster Schritt für Ihre digitale Idee."],
};

function Card({ title, tag, icon, open, children }: { title: string; tag?: string; icon?: string; open?: boolean; children: ReactNode }) {
  return <details name="mo-stack" open={open}>
    <summary><span>{icon && <img src={icon} alt="" width="32" height="32" loading="lazy" />}{title}</span>{tag && <small>{tag}</small>}</summary>
    <div className="mo-body">{children}</div>
  </details>;
}

const List = ({ items }: { items: string[] }) => <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
const Go = ({ href, children }: { href: string; children: ReactNode }) => <Link className="mo-go" href={href}>{children}</Link>;
const Step = ({ no, title, text }: { no: string; title: string; text: string }) => <p><b className="mo-no">{no}</b> <b>{title}</b><br />{text}</p>;

// Decorative placeholders, not screenshots of the apps.
const Art = ({ children }: { children: ReactNode }) => <svg className="mo-art" viewBox="0 0 320 104" aria-hidden="true">{children}</svg>;
const routeArt = <Art><path d="M30 80C80 80 70 30 130 34S190 82 240 60S280 24 292 22" fill="none" stroke="#7c3aed" strokeWidth="5" strokeLinecap="round" /><circle cx="30" cy="80" r="7" fill="#2563eb" /><circle cx="292" cy="22" r="7" fill="#db2777" /></Art>;
const barArt = <Art>{[40, 56, 34, 70, 48, 78].map((h, i) => <rect key={h} x={34 + i * 44} y={92 - h} width="18" height={h} rx="4" fill={i % 2 ? "#db2777" : "#0891b2"} />)}</Art>;
const cardArt = <Art><rect x="34" y="16" width="130" height="72" rx="12" fill="#1e1b4b" /><circle cx="62" cy="42" r="12" fill="#fb923c" /><rect x="82" y="36" width="62" height="6" rx="3" fill="#fff" /><rect x="82" y="48" width="42" height="5" rx="2" fill="#a5b4fc" /><rect x="52" y="68" width="92" height="5" rx="2" fill="#a5b4fc" />{Array.from({ length: 49 }, (_, n) => [n % 7, Math.floor(n / 7)]).filter(([x, y]) => (x * 3 + y * 5 + x * y) % 3 !== 1).map(([x, y]) => <rect key={`${x}-${y}`} x={214 + x * 10} y={17 + y * 10} width="9" height="9" fill="#111827" />)}</Art>;
const planArt = <Art>{["Mo", "Di", "Mi", "Do", "Fr"].map((day, d) => <text key={day} x={52 + d * 52} y="18" fontSize="11" textAnchor="middle" fill="#475569">{day}</text>)}{Array.from({ length: 15 }, (_, n) => [n % 5, Math.floor(n / 5)]).map(([d, r]) => <rect key={`${d}-${r}`} x={30 + d * 52} y={26 + r * 24} width="46" height="19" rx="6" fill={["#4ade80", "#93c5fd", "#f9a8d4", "#cbd5e1"][(d + r * 2) % 4]} />)}</Art>;

function Cards({ page }: { page: MobilePage }) {
  if (page === "produkte") return <>
    <Card open title="FahrtDoc" tag="In Entwicklung · iOS & Android" icon="/products/fahrtdoc-icon.png">
      {routeArt}
      <p>Fahrten erfassen, kategorisieren und übersichtlich dokumentieren.</p>
      <List items={["Fahrterfassung", "Private & geschäftliche Kategorien", "PDF-, CSV- und E-Mail-Export"]} />
      <Go href="/de/produkte/fahrtdoc">FahrtDoc ansehen</Go>
    </Card>
    <Card title="DABTLIST" tag="Finanz- & Budget-Tool" icon="/dabtlist-app-icon.webp">
      {barArt}
      <p>Einnahmen, Ausgaben, Budgets und Verträge übersichtlich verwalten.</p>
      <List items={["Finanzen & Budgets im Überblick", "Belege, Verträge & wiederkehrende Zahlungen", "PDF- und CSV-Berichte"]} />
      <Go href="https://dabtlist.de">DABTLIST ansehen</Go>
    </Card>
    <Card title="Centoly" tag="Digitale Visitenkarte" icon="/centoly-logo.png">
      {cardArt}
      <p>Kontaktdaten gezielt auswählen und per QR-Code teilen.</p>
      <List items={["Berufliche und private Karten getrennt", "Vor dem Teilen Angaben auswählen", "Kontakt per QR-Code ins Adressbuch"]} />
      <Go href="/de/produkte/centoly">Centoly ansehen</Go>
    </Card>
    <Card title="Plalendo" tag="Konzeptvorschau" icon="/products/plalendo-icon.png">
      {planArt}
      <p>Teams und Dienstpläne gemeinsam organisieren.</p>
      <List items={["Teamübersicht", "Dienstplan im Wochenblick", "Klare Einsatzplanung"]} />
      <Go href="/de/kontakt?project=plalendo#contact">Projekt anfragen</Go>
    </Card>
  </>;
  if (page === "leistungen") return <>
    <Card open title="Digitale Tools" tag="Automatisierung">
      <p>Individuelle Werkzeuge für bessere Abläufe, klare Daten und wiederkehrende Aufgaben.</p>
      <List items={["Interne Web-Tools", "Prozessautomatisierung", "KI-Integration"]} />
      <Go href="/de/projekt-starten/ki-tool">KI-Tool starten</Go>
      <Link className="mo-more" href="/de/leistungen/digitale-tools">Mehr erfahren</Link>
    </Card>
    <Card title="Websites" tag="Web-Erlebnisse">
      <p>Moderne Websites, die Marke, Inhalt und Funktion verbinden.</p>
      <List items={["Unternehmenswebsites", "Landingpages", "Produktwebsites"]} />
      <Go href="/de/projekt-starten/website">Website starten</Go>
      <Link className="mo-more" href="/de/leistungen/websites">Mehr erfahren</Link>
    </Card>
    <Card title="Mobile Apps" tag="iOS & Android">
      <p>Intuitive Apps vom Produktkonzept bis zur Anwendung.</p>
      <List items={["Business-Apps", "Produktivitäts-Apps", "Service-Apps"]} />
      <Go href="/de/projekt-starten/mobile-app">App starten</Go>
      <Link className="mo-more" href="/de/leistungen/mobile-apps">Mehr erfahren</Link>
    </Card>
  </>;
  if (page === "arbeitsweise") return <>
    <Card open title="Verstehen" tag="Schritt 1–2">
      <Step no="01" title="Erstgespräch & Analyse" text="Wir verstehen Ihre Idee, das Problem und den Kontext." />
      <Step no="02" title="Zielgruppe & Anforderungen" text="Wir definieren Nutzer, Kernfunktionen und Umfang." />
    </Card>
    <Card title="Planen" tag="Schritt 3–4">
      <Step no="03" title="Produktkonzept" text="Klare Struktur mit Nutzerwegen, Funktionen und technischer Richtung." />
      <Step no="04" title="UX- & UI-Design" text="Eine verständliche, responsive Oberfläche." />
    </Card>
    <Card title="Entwickeln" tag="Schritt 5–6">
      <Step no="05" title="KI-gestützte Entwicklung" text="KI beschleunigt Recherche, Umsetzung und Dokumentation." />
      <Step no="06" title="Menschliche Qualitätsprüfung" text="Funktion, Inhalt und Technik werden sorgfältig kontrolliert." />
    </Card>
    <Card title="Starten" tag="Schritt 7–8">
      <Step no="07" title="Tests & Veröffentlichung" text="Wir prüfen Geräte, Abläufe und Inhalte." />
      <Step no="08" title="Betreuung & Weiterentwicklung" text="Erfahrungen auswerten, Funktionen verbessern." />
    </Card>
  </>;
  if (page === "ueber-uns") return <>
    <Card open title="Unsere Haltung" tag="Zweck vor Technik">
      <p>Technologie ist dann wertvoll, wenn sie ein echtes Problem besser löst.</p>
      <List items={["Zweck vor Technik", "Klarheit im Design", "Qualität im Detail"]} />
    </Card>
    <Card title="AI + Human" tag="Zusammenspiel">
      <p><b>Was KI beschleunigt</b></p>
      <List items={["Recherche und Analyse", "Ideen und Varianten", "Entwicklung und Optimierung"]} />
      <p><b>Was Menschen sichern</b></p>
      <List items={["Strategische Entscheidungen", "Qualität und Verständlichkeit", "Verantwortung und Vertrauen"]} />
    </Card>
    <Card title="Wofür wir stehen" tag="4 Prinzipien">
      <List items={["Verständlichkeit", "Verantwortung", "Verlässlichkeit", "Weiterentwicklung"]} />
    </Card>
    <Card title="Ihr Vorhaben" tag="Gemeinsam weiterdenken">
      <p>Erzählen Sie uns kurz davon. Antwort in der Regel innerhalb von 1–2 Werktagen.</p>
      <Go href="/de/projekt-starten">Projekt starten</Go>
    </Card>
  </>;
  return <>
    <Card title="1 · Leistung wählen">
      <div className="mo-chips"><Link href="/de/projekt-starten/website">Website</Link><Link href="/de/projekt-starten/mobile-app">App</Link><Link href="/de/projekt-starten/ki-tool">KI-Tool</Link><Link href="/de/projekt-starten">Bestehendes Produkt</Link></div>
    </Card>
    <Card open title="2 · Vorhaben beschreiben">
      <p>Ziel, Problem und gewünschtes Ergebnis kurz zusammenfassen.</p>
      <a className="mo-go" href="#contact">Zum Kontaktformular</a>
    </Card>
    <Card title="3 · Rückmeldung erhalten">
      <List items={["Kostenloses Erstgespräch", "Antwort in der Regel in 1–2 Werktagen", "Vertrauliche Bearbeitung"]} />
    </Card>
  </>;
}

export default function MobileOverview({ page }: { page: MobilePage }) {
  const hero = heroes[page];
  const [eyebrow, title] = heads[page];
  return <div className="mo">
    {hero && <div className="mo-hero" aria-hidden="true"><img src={hero.src} alt="" style={{ width: hero.width, left: hero.left }} /></div>}
    <div className="mo-head"><span>{eyebrow}</span><div role="heading" aria-level={1}>{title}</div></div>
    <div className="mo-stack"><Cards page={page} /></div>
    {page === "arbeitsweise" && <Link className="mo-go mo-outline" href="/de/projekt-starten">Projekt starten</Link>}
  </div>;
}
