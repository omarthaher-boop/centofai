"use client";

import { useEffect, useRef } from "react";
import type { Language } from "./home-experience";
import BrandLogo from "./brand-logo";
import ProjectThemeToggle from "./project-theme-toggle";

type ProjectKind = "website" | "mobile-app" | "ai-tool";

const titles: Record<ProjectKind, Record<Language, string>> = {
  website: {
    de: "Ihre Website-Projektanfrage ist eingegangen.",
    en: "Your website project enquiry has been received.",
  },
  "mobile-app": {
    de: "Ihre App-Projektanfrage ist eingegangen.",
    en: "Your app project enquiry has been received.",
  },
  "ai-tool": {
    de: "Ihre KI-Projektanfrage ist eingegangen.",
    en: "Your AI project enquiry has been received.",
  },
};

export type ProjectRequestResult = {
  id: string;
  confirmationSent: boolean;
};

export default function ProjectRequestSuccess({
  language,
  projectKind,
  email,
  result,
}: {
  language: Language;
  projectKind: ProjectKind;
  email: string;
  result: ProjectRequestResult;
}) {
  const de = language === "de";
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return <main className="builder-success" aria-live="polite">
    <BrandLogo language={language} />
    <div className="builder-success-theme"><ProjectThemeToggle language={language} /></div>
    <span aria-hidden="true">✓</span>
    <p className="builder-success-eyebrow">{de ? "Anfrage erfolgreich übermittelt" : "Enquiry submitted successfully"}</p>
    <h1 ref={headingRef} tabIndex={-1}>{titles[projectKind][language]}</h1>
    <p>{de
      ? "Wir prüfen Ihre Angaben sorgfältig und melden uns in der Regel innerhalb von 1–2 Werktagen mit einer ersten Einschätzung."
      : "We will review your details carefully and usually respond within 1–2 working days with an initial assessment."}</p>
    <section className={`builder-confirmation ${result.confirmationSent ? "sent" : "warning"}`}>
      <strong>{result.confirmationSent
        ? (de ? `Eingangsbestätigung an ${email} gesendet` : `Confirmation sent to ${email}`)
        : (de ? "Automatische Eingangsbestätigung nicht versendet" : "Automatic confirmation not sent")}</strong>
      <small>{result.confirmationSent
        ? (de ? "Bitte prüfen Sie bei Bedarf auch Ihren Spam-Ordner." : "Please also check your spam folder if needed.")
        : (de ? <>Ihre Anfrage liegt uns trotzdem vor. Bei Rückfragen erreichen Sie uns unter <a href="mailto:info@centof.ai">info@centof.ai</a>.</> : <>We still received your enquiry. If you have any questions, contact us at <a href="mailto:info@centof.ai">info@centof.ai</a>.</>)}</small>
      <small>{de ? "Referenz" : "Reference"}: <b>{result.id}</b></small>
    </section>
    <div className="builder-success-actions">
      <a href={`/${language}`}>{de ? "Zurück zur Startseite" : "Back to homepage"} →</a>
      <a className="secondary" href={de ? "/de/projekt-starten" : "/en/start-project"}>{de ? "Weitere Anfrage starten" : "Start another enquiry"}</a>
    </div>
  </main>;
}
