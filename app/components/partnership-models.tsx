import { ArrowUpRight, Check, Handshake, Lightbulb, ShieldCheck, Sparkles } from "lucide-react";
import type { Language } from "./home-experience";

export type CollaborationModel = "full-ownership" | "co-build" | "idea-partner";

type Model = {
  id: CollaborationModel;
  title: string;
  claim: string;
  conditions: readonly string[];
  benefits: readonly string[];
  cta: string;
  featured?: boolean;
  note?: string;
};

const content = {
  de: {
    eyebrow: "App-Entwicklung & KI-Tools",
    title: "Das passende Modell für Ihre App- oder KI-Idee",
    intro: "Der Preis entsteht nicht nach Schema F – sondern auf Basis Ihrer Idee, Ihrer Ziele und des tatsächlichen Projektumfangs.",
    trust: ["Individuelle Beratung auf Augenhöhe", "Transparente Zusammenarbeit", "Langfristige Wertschöpfung"],
    pricingNote: "Keine Standardpreise – jedes Projekt wird individuell kalkuliert.",
    recommended: "Empfohlen",
    conditions: "Konditionen",
    benefits: "Ihre Vorteile",
    models: [
      {
        id: "full-ownership", title: "Full Ownership", claim: "Ihr Produkt. Ihr Umsatz. Ihre Entscheidung.",
        conditions: ["Sie übernehmen die vollständigen vereinbarten Entwicklungskosten.", "Nach dem Launch zahlen Sie einen individuell vereinbarten monatlichen Beitrag für technische Pflege, Wartung und Optimierung.", "100 % der wirtschaftlichen Erlöse und Gewinne des Projekts verbleiben bei Ihnen.", "CentofAi erhält keine laufende Umsatz- oder Gewinnbeteiligung."],
        benefits: ["Maximale wirtschaftliche Kontrolle über Ihr Produkt", "100 % Ihrer Projekterlöse bleiben bei Ihnen", "Volle unternehmerische Entscheidungsfreiheit", "Professionelle technische Betreuung nach dem Launch", "Laufende Optimierung und Weiterentwicklung möglich", "Besonders geeignet für Unternehmen, die ihr digitales Produkt vollständig selbst wirtschaftlich nutzen möchten"],
        cta: "Modell anfragen",
      },
      {
        id: "co-build", title: "Co-Build Partnership", claim: "Weniger investieren. Gemeinsam mehr erreichen.", featured: true,
        conditions: ["Die vereinbarten Entwicklungskosten werden grundsätzlich 50 / 50 zwischen Ihnen und CentofAi geteilt.", "Der wirtschaftliche Projekterfolg wird grundsätzlich zu 40 % dem Partner und zu 60 % CentofAi zugeordnet.", "CentofAi übernimmt eine aktive Rolle bei Entwicklung, technischer Pflege, Optimierung und Weiterentwicklung.", "Ein Teil des CentofAi-Anteils dient der laufenden technischen Betreuung und Produktpflege.", "Leistungsumfang, Beteiligungsgrundlage, abrechenbare Projektkosten und die Definition des Projekterfolgs werden vor Projektbeginn individuell vertraglich festgelegt."],
        benefits: ["Nur ein Teil der Entwicklungskosten muss selbst finanziert werden", "Deutlich geringerer Kapitalbedarf zum Projektstart", "Technisches und wirtschaftliches Risiko wird geteilt", "CentofAi hat selbst ein wirtschaftliches Interesse am Erfolg des Produkts", "Laufende technische Begleitung", "Pflege und Optimierung werden langfristig mitgedacht", "Gemeinsame Weiterentwicklung des Produkts", "Besonders interessant für skalierbare Apps und KI-Produkte mit Marktpotenzial"],
        cta: "Gemeinsam entwickeln",
      },
      {
        id: "idea-partner", title: "Idea Partner", claim: "Ihre Idee. Unsere Umsetzung. Gemeinsamer Erfolg.",
        conditions: ["Für ausgewählte Projekte übernimmt CentofAi die vereinbarten Entwicklungskosten.", "Für den Ideengeber entstehen keine klassischen Entwicklungskosten.", "Der Ideengeber erhält grundsätzlich eine wirtschaftliche Beteiligung von 10 % am vereinbarten Projekterfolg; CentofAi erhält grundsätzlich 90 %.", "CentofAi übernimmt Entwicklung und technische Betreuung des Produkts.", "Dieses Modell steht ausschließlich für Ideen zur Verfügung, die von CentofAi geprüft und ausdrücklich angenommen wurden."],
        note: "Nicht jede eingereichte Idee wird automatisch als Idea-Partner-Projekt angenommen. Entscheidend sind technische Prüfung, Marktpotenzial, wirtschaftliche Bewertung, Umsetzbarkeit, Skalierungspotenzial und strategische Passung.",
        benefits: ["Kein eigenes Entwicklungsbudget zum Projektstart erforderlich", "Professionelle technische Umsetzung durch CentofAi", "Kein eigenes Entwicklerteam notwendig", "Teilnahme am wirtschaftlichen Erfolg der eigenen Idee", "Technische Pflege und Optimierung durch CentofAi", "Chance, eine gute Idee ohne hohe Anfangsinvestition in ein reales Produkt zu verwandeln"],
        cta: "Idee einreichen",
      },
    ] satisfies readonly Model[],
    adviceEyebrow: "Persönliche Beratung",
    adviceTitle: "Sie möchten wissen, welches Modell zu Ihrem Vorhaben passt?",
    adviceText: "Wir nehmen uns Zeit für Ihre Idee, analysieren gemeinsam die Möglichkeiten und empfehlen Ihnen den passenden Weg.",
    adviceCta: "Unverbindlich besprechen",
    legal: "Die dargestellten Modelle beschreiben mögliche Formen der Zusammenarbeit. Projektumfang, Entwicklungskosten, Beteiligungsgrundlage, laufende Leistungen sowie weitere Konditionen werden für jedes Vorhaben individuell geprüft und vertraglich vereinbart.",
    ideaLegal: "Die Einreichung einer Idee begründet keinen Anspruch auf Umsetzung, Finanzierung oder Beteiligung durch CentofAi.",
  },
  en: {
    eyebrow: "App Development & AI Tools",
    title: "The right model for your app or AI idea",
    intro: "Pricing does not follow a standard formula. It reflects your idea, your goals and the actual scope of the project.",
    trust: ["Personal advice at eye level", "Transparent collaboration", "Long-term value creation"],
    pricingNote: "No standard prices – every project is assessed and quoted individually.",
    recommended: "Recommended",
    conditions: "Terms",
    benefits: "Your benefits",
    models: [
      {
        id: "full-ownership", title: "Full Ownership", claim: "Your product. Your revenue. Your decisions.",
        conditions: ["You cover the full agreed development cost.", "After launch, you pay an individually agreed monthly fee for technical care, maintenance and optimisation.", "100% of the project's economic revenue and profit remains with you.", "CentofAi receives no ongoing share of revenue or profit."],
        benefits: ["Maximum commercial control over your product", "100% of project revenue remains with you", "Full entrepreneurial freedom", "Professional technical support after launch", "Ongoing optimisation and development remain possible", "Ideal for businesses that want to commercialise their digital product independently"],
        cta: "Enquire about this model",
      },
      {
        id: "co-build", title: "Co-Build Partnership", claim: "Invest less. Achieve more together.", featured: true,
        conditions: ["The agreed development costs are generally shared 50 / 50 between you and CentofAi.", "The economic project outcome is generally allocated 40% to the partner and 60% to CentofAi.", "CentofAi takes an active role in development, technical care, optimisation and further evolution.", "Part of CentofAi's share supports ongoing technical service and product care.", "Scope, participation basis, eligible project costs and the definition of project success are agreed individually in writing before work begins."],
        benefits: ["You finance only part of the development cost", "Significantly lower capital requirement at launch", "Technical and commercial risk is shared", "CentofAi has a direct interest in the product's success", "Ongoing technical support", "Maintenance and optimisation are planned for the long term", "The product evolves collaboratively", "Especially relevant for scalable apps and AI products with market potential"],
        cta: "Build together",
      },
      {
        id: "idea-partner", title: "Idea Partner", claim: "Your idea. Our delivery. Shared success.",
        conditions: ["For selected projects, CentofAi covers the agreed development costs.", "The idea partner does not pay traditional development fees.", "The idea partner generally receives a 10% economic participation in the agreed project outcome; CentofAi generally receives 90%.", "CentofAi delivers and provides technical care for the product.", "This model is available only for ideas reviewed and expressly accepted by CentofAi."],
        note: "Submitting an idea does not automatically make it an Idea Partner project. Selection considers technical feasibility, market potential, commercial viability, scalability and strategic fit.",
        benefits: ["No development budget required at the start", "Professional technical delivery by CentofAi", "No in-house development team required", "Participation in the commercial success of your idea", "Technical care and optimisation by CentofAi", "An opportunity to turn a strong idea into a real product without a large initial investment"],
        cta: "Submit your idea",
      },
    ] satisfies readonly Model[],
    adviceEyebrow: "Personal advice",
    adviceTitle: "Not sure which model fits your project?",
    adviceText: "We take time to understand your idea, explore the options with you and recommend the most suitable path.",
    adviceCta: "Discuss your idea",
    legal: "These models describe possible forms of collaboration. Project scope, development costs, participation basis, ongoing services and all further terms are reviewed individually and agreed in writing for each project.",
    ideaLegal: "Submitting an idea does not create any entitlement to delivery, financing or participation by CentofAi.",
  },
} as const;

const modelIcons = [ShieldCheck, Handshake, Lightbulb] as const;

export default function PartnershipModels({ language, projectType }: { language: Language; projectType?: "mobile-app" | "ai-tool" }) {
  const copy = content[language];
  const consultationPath = language === "de" ? "/de/erstgespraech" : "/en/initial-consultation";
  const projectPath = projectType === "mobile-app"
    ? (language === "de" ? "/de/projekt-starten/mobile-app" : "/en/start-project/mobile-app")
    : projectType === "ai-tool"
      ? (language === "de" ? "/de/projekt-starten/ki-tool" : "/en/start-project/ai-tool")
      : consultationPath;
  const title = projectType === "mobile-app"
    ? (language === "de" ? "Wählen Sie das passende Modell für Ihre App" : "Choose the right model for your app")
    : projectType === "ai-tool"
      ? (language === "de" ? "Wählen Sie das passende Modell für Ihr KI-Tool" : "Choose the right model for your AI tool")
      : copy.title;
  return <section className="partnership-section" id="app-ai-models" aria-labelledby="partnership-title">
    <div className="partnership-heading">
      <span className="partnership-kicker"><Sparkles aria-hidden="true" />{copy.eyebrow}</span>
      {projectType ? <h1 id="partnership-title">{title}</h1> : <h2 id="partnership-title">{title}</h2>}
      <p>{copy.intro}</p>
      <div className="partnership-trust">{copy.trust.map((item) => <span key={item}><Check aria-hidden="true" />{item}</span>)}</div>
      <strong className="partnership-price-note">{copy.pricingNote}</strong>
    </div>

    <div className="partnership-grid">
      {copy.models.map((model, index) => {
        const Icon = modelIcons[index];
        return <article className={`partnership-card${model.featured ? " featured" : ""}`} key={model.id}>
          {model.featured && <span className="partnership-recommended">{copy.recommended}</span>}
          <div className="partnership-card-head"><Icon aria-hidden="true" /><div><h3>{model.title}</h3><p>{model.claim}</p></div></div>
          <div className="partnership-card-block"><h4>{copy.conditions}</h4><ul>{model.conditions.map((item) => <li key={item}><Check aria-hidden="true" /><span>{item}</span></li>)}</ul></div>
          {model.note && <p className="partnership-selection-note"><strong>{model.note.split(". ")[0]}.</strong> {model.note.split(". ").slice(1).join(". ")}</p>}
          <div className="partnership-card-block benefits"><h4>{copy.benefits}</h4><ul>{model.benefits.map((item) => <li key={item}><Check aria-hidden="true" /><span>{item}</span></li>)}</ul></div>
          <a className="partnership-card-cta" href={`${projectPath}?model=${model.id}`}>{model.cta}<ArrowUpRight aria-hidden="true" /></a>
        </article>;
      })}
    </div>

    <div className="partnership-advice"><Handshake aria-hidden="true" /><div><span>{copy.adviceEyebrow}</span><h3>{copy.adviceTitle}</h3><p>{copy.adviceText}</p></div><a href={consultationPath}>{copy.adviceCta}<ArrowUpRight aria-hidden="true" /></a></div>
    <div className="partnership-legal"><p>{copy.legal}</p><p>{copy.ideaLegal}</p></div>
  </section>;
}
