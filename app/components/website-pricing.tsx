"use client";

import { ArrowRight, Check, Layers3, ShieldCheck, Sparkles } from "lucide-react";
import type { Language } from "./home-experience";
import { useCountryPricing } from "./country-pricing";
import { formatMarketMoney, websitePackagePrice, websiteSupportPrice, type WebsitePackageId } from "./website-pricing-config";
import { safeLocalStorage, safeSessionStorage } from "./browser-storage";

export type WebsitePackage = {
  id: WebsitePackageId;
  name: string;
  eyebrow: readonly [string, string];
  lead: readonly [string, string];
  features: readonly [readonly string[], readonly string[]];
  featured?: boolean;
};

export const websitePackages: readonly WebsitePackage[] = [
  {
    id: "starter", name: "Starter", eyebrow: ["Klarer Einstieg", "Clear start"],
    lead: ["Für einen professionellen schnellen Webauftritt", "For a fast, professional web presence"],
    features: [["Professionelles Responsive Design", "Mobile optimiert", "Basis-SEO & Kontaktmöglichkeit", "Technische Grundeinrichtung"], ["Professional responsive design", "Mobile optimised", "SEO foundation & contact option", "Technical foundation"]],
  },
  {
    id: "business", name: "Business", eyebrow: ["Beliebteste Wahl", "Most popular"], featured: true,
    lead: ["Für Unternehmen mit klaren Wachstumszielen", "For companies with clear growth goals"],
    features: [["Mehrseitige Unternehmenswebsite", "Individuelle Inhaltsstruktur", "Conversion-orientierte Kontaktwege", "Erweiterbar um Tools und Integrationen"], ["Multi-page company website", "Custom content structure", "Conversion-focused contact routes", "Ready for tools and integrations"]],
  },
  {
    id: "business-plus", name: "Business Plus", eyebrow: ["Mehr Möglichkeiten", "More capability"],
    lead: ["Für Unternehmen mit höheren Anforderungen", "For companies with more advanced requirements"],
    features: [["Umfangreiche Website-Struktur", "Komplexere Inhalte und Nutzerwege", "Technisch skalierbare Grundlage", "Persönliche Qualitätsprüfung"], ["Extensive website structure", "More complex content and journeys", "Scalable technical foundation", "Personal quality review"]],
  },
] as const;

export const allWebsitePackages = websitePackages;

function packageHref(language: Language, packageId: WebsitePackageId) {
  const base = language === "de" ? "/de/projekt-starten/website" : "/en/start-project/website";
  return `${base}?package=${packageId}&step=1&new=1`;
}

function rememberPackage(language: Language, offer: WebsitePackage, packagePrice: string) {
  safeLocalStorage.removeItem("centof-project-draft");
  safeSessionStorage.removeItem("centof-website-wizard");
  safeLocalStorage.setItem("centof-website-package", JSON.stringify({
    packageId: offer.id,
    packageName: offer.name,
    packagePrice: language === "de" ? `ab ${packagePrice} einmalig` : `from ${packagePrice} one-time`,
  }));
}

export default function WebsitePricing({ language, compact = false }: { language: Language; compact?: boolean }) {
  const de = language === "de";
  const pricing = useCountryPricing(language);
  const baseOperations = formatMarketMoney(websiteSupportPrice(pricing.market, "basis"), pricing.market);

  return <section className={`website-pricing website-catalog website-pricing-v2${compact ? " pricing-flow" : ""}`} id="website-pricing" aria-labelledby="website-pricing-title">
    <div className="pricing-v2-intro">
      <span className="pricing-v2-kicker"><Sparkles aria-hidden="true" />{de ? "Transparent planen. Sicher entscheiden." : "Plan transparently. Decide with confidence."}</span>
      {compact ? <h1 id="website-pricing-title">{de ? <>Ihre Website. <em>Ihr passendes Paket.</em></> : <>Your website. <em>Your right package.</em></>}</h1> : <h2 id="website-pricing-title">{de ? <>Ihre Website. <em>Ihr passendes Paket.</em></> : <>Your website. <em>Your right package.</em></>}</h2>}
      <p>{de ? "Wählen Sie eine klare Ausgangsbasis und ergänzen Sie nur die Funktionen, die Ihr Projekt wirklich benötigt." : "Choose a clear starting point and add only the functions your project genuinely needs."}</p>
      <div className="pricing-v2-trust" aria-label={de ? "Enthaltene Qualitätsmerkmale" : "Included quality standards"}>
        {(de ? ["Responsive inklusive", "Basis-SEO inklusive", "Datenschutzorientiert", "Persönlich geprüft"] : ["Responsive included", "SEO foundation included", "Privacy-conscious", "Personally reviewed"]).map((item) => <span key={item}><Check aria-hidden="true" />{item}</span>)}
      </div>
    </div>

    <div className="pricing-card-grid">
      {websitePackages.map((offer) => {
        const price = formatMarketMoney(websitePackagePrice(pricing.market, offer.id), pricing.market);
        return <article className={`pricing-package-card${offer.featured ? " featured" : ""}`} key={offer.id}>
          {offer.featured && <span className="pricing-recommended"><Sparkles aria-hidden="true" />{de ? "Empfohlen" : "Recommended"}</span>}
          <div className="pricing-package-head"><span>{offer.eyebrow[de ? 0 : 1]}</span><h3>{offer.name}</h3><p>{offer.lead[de ? 0 : 1]}</p></div>
          <div className="pricing-package-price"><small>{de ? "ab" : "from"}</small><strong>{price}</strong><span>{de ? "einmalig" : "one-time"}</span></div>
          <ul>{offer.features[de ? 0 : 1].map((feature) => <li key={feature}><Check aria-hidden="true" /><span>{feature}</span></li>)}</ul>
          <a href={packageHref(language, offer.id)} onClick={() => rememberPackage(language, offer, price)}>{offer.id === "business" ? (de ? "Business Website planen" : "Plan a Business website") : `${offer.name} ${de ? "konfigurieren" : "configure"}`}<ArrowRight aria-hidden="true" /></a>
        </article>;
      })}
    </div>

    <div className="pricing-v2-message">
      <div><Layers3 aria-hidden="true" /><span><strong>{de ? "Ihre Website. Ihr Funktionsumfang. Ihr transparenter Preis." : "Your website. Your feature set. Your transparent price."}</strong><small>{de ? "Keine versteckten Paketkosten – die aktuelle Summe bleibt während der Konfiguration sichtbar." : "No hidden package costs — your current total stays visible while you configure."}</small></span></div>
      <a href={packageHref(language, "business")} onClick={() => { const offer = websitePackages[1]; rememberPackage(language, offer, formatMarketMoney(websitePackagePrice(pricing.market, offer.id), pricing.market)); }}>{de ? "Website planen & Preis berechnen" : "Plan a website & calculate price"}<ArrowRight aria-hidden="true" /></a>
    </div>

    <div className="pricing-operations-card">
      <div><ShieldCheck aria-hidden="true" /><span><small>{de ? "Technischer Betrieb" : "Technical operations"}</small><strong>{de ? `ab ${baseOperations} / Monat` : `from ${baseOperations} / month`}</strong></span></div>
      <p>{de ? "Betrieb, SSL, Deployment, grundlegendes Monitoring und technische Betreuung im definierten Umfang. Care und Care Plus stehen im Konfigurator zur Auswahl." : "Operations, SSL, deployment, essential monitoring and technical care within the agreed scope. Care and Care Plus are available in the configurator."}</p>
    </div>

    <div className="website-referral"><div><span>10 %</span></div><div><h3>{de ? "Empfehlen & 10 % sparen" : "Refer & save 10%"}</h3><p>{de ? "Empfehlen Sie CentofAi erfolgreich weiter, erhalten Sie als bestehender Kunde 10 % Rabatt auf Ihr nächstes Projekt." : "Successfully refer CentofAi and, as an existing client, receive 10% off your next project."}</p><small>{de ? "Für Neukunden entsteht dadurch kein automatischer Preisnachlass." : "The new client does not receive an automatic discount."}</small></div></div>

    <div className="website-price-notes pricing-v2-notes">
      <p><b>{de ? "Zusätzliche Funktionen:" : "Additional functions:"}</b> {de ? "Terminbuchung, Kundenbereiche, Shops, Automatisierungen oder KI-Funktionen lassen sich individuell ergänzen." : "Booking, customer areas, shops, automations and AI functions can be added individually."}</p>
      <p><b>{de ? "Externe Kosten:" : "External costs:"}</b> {de ? "Domains, Lizenzen, Zahlungsanbieter, APIs und verbrauchsabhängige Dienste werden separat ausgewiesen." : "Domains, licences, payment providers, APIs and usage-based services are shown separately."}</p>
      <p><b>{de ? "Verbindlichkeit:" : "Final quote:"}</b> {de ? "Mit ‚ab‘ gekennzeichnete Leistungen werden nach Prüfung des konkreten Umfangs verbindlich bestätigt." : "Services marked ‘from’ are confirmed after the specific scope has been reviewed."}</p>
    </div>
  </section>;
}
