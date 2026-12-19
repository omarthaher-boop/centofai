"use client";
import Link from "next/link";
import LanguageMenu from "./language-menu";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowRight, Check, FileUp, Lightbulb, MessageSquareText, X } from "lucide-react";
import type { Language } from "./home-experience";
import BrandLogo from "./brand-logo";
import SiteFooter from "./site-footer";
import useMobileMenuAccessibility from "./use-mobile-menu-accessibility";
import { safeLocalStorage } from "./browser-storage";

type Theme = "light" | "dark";
type Values = { name: string; email: string; company: string; projectType: string; model: string; description: string; consent: boolean; website: string };
type ErrorKey = "name" | "email" | "projectType" | "description" | "consent";
const initialValues: Values = { name: "", email: "", company: "", projectType: "", model: "unsure", description: "", consent: false, website: "" };
const allowedModels = new Set(["full-ownership", "co-build", "idea-partner", "unsure"]);

const content = {
  de: {
    path: "/de/erstgespraech", otherPath: "/en/initial-consultation", nav: ["Home", "Leistungen", "Produkte", "Arbeitsweise", "Über uns", "Kontakt"], navLinks: ["/de", "/de/leistungen", "/de/produkte", "/de/arbeitsweise", "/de/ueber-uns", "/de/kontakt"], project: "Projekt starten", language: "Sprache auswählen", menu: "Navigation öffnen", light: "Helles Design aktivieren", dark: "Dunkles Design aktivieren", skip: "Zum Formular springen",
    eyebrow: "Persönliches Erstgespräch", title: "Lassen Sie uns über Ihre Idee sprechen.", intro: "Beschreiben Sie uns kurz Ihr Vorhaben. Wir prüfen gemeinsam, welches Entwicklungs- oder Partnerschaftsmodell zu Ihrer Idee passt.", proof: ["Unverbindliche erste Einschätzung", "Individuelle Modell-Empfehlung", "Vertrauliche Bearbeitung"], formEyebrow: "Kurzanfrage", formTitle: "Ihre Idee in wenigen Worten", required: "* Pflichtfelder",
    labels: { name: "Name *", email: "E-Mail *", company: "Unternehmen", projectType: "Was möchten Sie entwickeln? *", model: "Gewünschtes Modell", description: "Kurze Beschreibung Ihrer Idee *", file: "Datei / Projektbeschreibung (optional)" },
    projectTypes: [["", "Bitte auswählen"], ["app", "App"], ["ai-tool", "KI-Tool"], ["app-ai", "App mit KI-Funktionen"], ["open", "Noch offen"]],
    models: [["full-ownership", "Full Ownership"], ["co-build", "Co-Build Partnership"], ["idea-partner", "Idea Partner"], ["unsure", "Ich bin noch unsicher"]],
    placeholders: { name: "Ihr vollständiger Name", email: "name@unternehmen.de", company: "Name des Unternehmens", description: "Welches Problem soll gelöst werden? Für wen ist die Lösung gedacht?" },
    uploadHint: "PDF, Word, PowerPoint, Excel, Bild, Text oder ZIP · maximal 10 MB", remove: "Datei entfernen", consent: "Ich stimme zu, dass meine Angaben und die hochgeladene Datei zur Bearbeitung und Beantwortung meiner Anfrage verwendet werden. *", notice: "Ihre Angaben werden ausschließlich zur Bearbeitung Ihrer Anfrage verwendet.", submit: "Erstgespräch anfragen", submitting: "Anfrage wird gesendet …",
    successTitle: "Vielen Dank für Ihre Anfrage.", successText: "Wir prüfen Ihre Idee und melden uns persönlich bei Ihnen.", confirmation: "Eine Eingangsbestätigung wurde gesendet an", confirmationMissing: "Die Anfrage wurde gespeichert. Die automatische Bestätigung konnte jedoch nicht versendet werden.", reference: "Referenznummer", again: "Weitere Anfrage senden", error: "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an info@centof.ai.", errors: { name: "Bitte geben Sie Ihren Namen ein.", email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.", projectType: "Bitte wählen Sie eine Projektart.", description: "Bitte beschreiben Sie Ihre Idee in mindestens 20 Zeichen.", consent: "Bitte bestätigen Sie die Datenverarbeitung." },
  },
  en: {
    path: "/en/initial-consultation", otherPath: "/de/erstgespraech", nav: ["Home", "Services", "Products", "How we work", "About", "Contact"], navLinks: ["/en", "/en/services", "/en/products", "/en/how-we-work", "/en/about", "/en/contact"], project: "Start a project", language: "Select language", menu: "Open navigation", light: "Switch to light design", dark: "Switch to dark design", skip: "Skip to the form",
    eyebrow: "Personal consultation", title: "Let’s talk about your idea.", intro: "Tell us briefly what you have in mind. Together, we will explore which development or partnership model best fits your idea.", proof: ["No-obligation initial assessment", "Personal model recommendation", "Confidential handling"], formEyebrow: "Short enquiry", formTitle: "Your idea in a few words", required: "* Required fields",
    labels: { name: "Name *", email: "Email *", company: "Company", projectType: "What would you like to build? *", model: "Preferred model", description: "Brief description of your idea *", file: "File / project brief (optional)" },
    projectTypes: [["", "Please select"], ["app", "App"], ["ai-tool", "AI tool"], ["app-ai", "App with AI features"], ["open", "Not sure yet"]],
    models: [["full-ownership", "Full Ownership"], ["co-build", "Co-Build Partnership"], ["idea-partner", "Idea Partner"], ["unsure", "I’m not sure yet"]],
    placeholders: { name: "Your full name", email: "name@company.com", company: "Company name", description: "What problem should the product solve, and who is it for?" },
    uploadHint: "PDF, Word, PowerPoint, Excel, image, text or ZIP · up to 10 MB", remove: "Remove file", consent: "I agree that my information and uploaded file may be used to process and respond to my enquiry. *", notice: "Your information is used only to process your enquiry.", submit: "Request a consultation", submitting: "Sending enquiry …",
    successTitle: "Thank you for your enquiry.", successText: "We will review your idea and contact you personally.", confirmation: "A confirmation has been sent to", confirmationMissing: "Your enquiry was saved, but the automatic confirmation could not be sent.", reference: "Reference number", again: "Send another enquiry", error: "Your enquiry could not be sent. Please try again or email info@centof.ai.", errors: { name: "Please enter your name.", email: "Please enter a valid email address.", projectType: "Please select a project type.", description: "Please describe your idea in at least 20 characters.", consent: "Please confirm data processing." },
  },
} as const;

function ThemeIcon({ theme }: { theme: Theme }) { return theme === "dark" ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a7 7 0 1 0 9 9 8.7 8.7 0 0 1-9-9Z" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>; }

export default function InitialConsultationExperience({ language }: { language: Language }) {
  const copy = content[language];
  const [theme, setTheme] = useState<Theme>("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [values, setValues] = useState<Values>(initialValues);
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Partial<Record<ErrorKey, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<{ id: string; confirmationSent: boolean } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const { navRef, toggleRef } = useMobileMenuAccessibility(menuOpen, setMenuOpen);

  useEffect(() => {
    document.documentElement.lang = language;
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    const model = new URLSearchParams(window.location.search).get("model") || "unsure";
    setValues((current) => ({ ...current, model: allowedModels.has(model) ? model : "unsure" }));
  }, [language]);

  function update<K extends keyof Values>(field: K, value: Values[K]) { setValues((current) => ({ ...current, [field]: value })); if (field in errors) setErrors((current) => ({ ...current, [field]: undefined })); if (status === "error") setStatus("idle"); }
  function validate() {
    const next: Partial<Record<ErrorKey, string>> = {};
    if (values.name.trim().length < 2) next.name = copy.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = copy.errors.email;
    if (!values.projectType) next.projectType = copy.errors.projectType;
    if (values.description.trim().length < 20) next.description = copy.errors.description;
    if (!values.consent) next.consent = copy.errors.consent;
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) window.setTimeout(() => document.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(), 0);
    return Object.keys(next).length === 0;
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (values.website) { setStatus("success"); return; }
    if (!validate()) return;
    setStatus("submitting"); setMessage("");
    try {
      const form = new FormData();
      form.set("payload", JSON.stringify({ ...values, name: values.name.trim(), email: values.email.trim(), company: values.company.trim(), description: values.description.trim(), language }));
      if (file) form.set("file", file);
      const response = await fetch("/api/initial-consultation", { method: "POST", body: form });
      const payload = await response.json().catch(() => null) as { id?: string; confirmationSent?: boolean; error?: string } | null;
      if (!response.ok || !payload?.id) throw new Error(payload?.error || copy.error);
      setResult({ id: payload.id, confirmationSent: payload.confirmationSent === true }); setStatus("success");
    } catch (error) { setMessage(error instanceof Error ? error.message : copy.error); setStatus("error"); }
  }
  function reset() { setValues(initialValues); setFile(null); setErrors({}); setMessage(""); setResult(null); setStatus("idle"); if (fileRef.current) fileRef.current.value = ""; }

  return <div className="site-shell consultation-site" id="top">
    <a className="skip-link" href="#consultation-form">{copy.skip}</a>
    <header className="site-header"><div className="header-inner"><BrandLogo language={language} /><nav ref={navRef} id="main-navigation" className={menuOpen ? "main-nav open" : "main-nav"} aria-label={language === "de" ? "Hauptnavigation" : "Main navigation"}>{copy.nav.map((item, index) => <Link key={item} href={copy.navLinks[index]} onClick={() => setMenuOpen(false)}>{item}</Link>)}</nav><div className="header-actions"><LanguageMenu language={language} de={language === "de" ? copy.path : copy.otherPath} en={language === "en" ? copy.path : copy.otherPath} /><a className="header-cta" href={language === "de" ? "/de/projekt-starten" : "/en/start-project"}>{copy.project}</a><button className="theme-toggle" onClick={() => { const next = theme === "dark" ? "light" : "dark"; setTheme(next); safeLocalStorage.setItem("centof-theme", next); document.documentElement.dataset.theme = next; }} aria-label={theme === "dark" ? copy.light : copy.dark}><ThemeIcon theme={theme} /></button><button ref={toggleRef} className={menuOpen ? "menu-toggle active" : "menu-toggle"} onClick={() => setMenuOpen(!menuOpen)} aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={copy.menu}><span /><span /><span /></button></div></div></header>
    <main className="consultation-main">
      <section className="consultation-hero"><div><span className="consultation-eyebrow"><MessageSquareText aria-hidden="true" />{copy.eyebrow}</span><h1>{copy.title}</h1><p>{copy.intro}</p><div className="consultation-proof">{copy.proof.map((item) => <span key={item}><Check aria-hidden="true" />{item}</span>)}</div></div><div className="consultation-visual" aria-hidden="true"><span><Lightbulb /></span><i /><b>CentofAi</b></div></section>
      <section className="consultation-form-card" id="consultation-form" aria-labelledby="consultation-form-title">
        {status === "success" ? <div className="consultation-success" role="status" aria-live="polite"><span><Check aria-hidden="true" /></span><h2>{copy.successTitle}</h2><p>{copy.successText}</p>{result?.confirmationSent ? <p>{copy.confirmation} <strong>{values.email}</strong>.</p> : <p>{copy.confirmationMissing}</p>}<small>{copy.reference}: <b>{result?.id}</b></small><button type="button" onClick={reset}>{copy.again}<ArrowRight aria-hidden="true" /></button></div> : <><div className="consultation-form-heading"><div><span>{copy.formEyebrow}</span><h2 id="consultation-form-title">{copy.formTitle}</h2></div><small>{copy.required}</small></div><form onSubmit={submit} noValidate aria-busy={status === "submitting"}>
          <div className="consultation-fields"><label><span>{copy.labels.name}</span><input id="consultation-name" name="name" autoComplete="name" required value={values.name} onChange={(e) => update("name", e.target.value)} placeholder={copy.placeholders.name} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "consultation-name-error" : undefined} />{errors.name && <small id="consultation-name-error" role="alert">{errors.name}</small>}</label><label><span>{copy.labels.email}</span><input id="consultation-email" name="email" type="email" inputMode="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="email" required value={values.email} onInput={(e) => update("email", e.currentTarget.value)} placeholder={copy.placeholders.email} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "consultation-email-error" : undefined} />{errors.email && <small id="consultation-email-error" role="alert">{errors.email}</small>}</label><label><span>{copy.labels.company}</span><input id="consultation-company" name="company" autoComplete="organization" value={values.company} onChange={(e) => update("company", e.target.value)} placeholder={copy.placeholders.company} /></label><label><span>{copy.labels.projectType}</span><select id="consultation-project-type" name="projectType" required value={values.projectType} onChange={(e) => update("projectType", e.target.value)} aria-invalid={Boolean(errors.projectType)} aria-describedby={errors.projectType ? "consultation-project-type-error" : undefined}>{copy.projectTypes.map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select>{errors.projectType && <small id="consultation-project-type-error" role="alert">{errors.projectType}</small>}</label><label className="span-two"><span>{copy.labels.model}</span><select id="consultation-model" name="model" value={values.model} onChange={(e) => update("model", e.target.value)}>{copy.models.map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></label><label className="span-two"><span>{copy.labels.description}</span><textarea id="consultation-description" name="description" rows={6} required minLength={20} value={values.description} onChange={(e) => update("description", e.target.value)} placeholder={copy.placeholders.description} aria-invalid={Boolean(errors.description)} aria-describedby={errors.description ? "consultation-description-error" : undefined} />{errors.description && <small id="consultation-description-error" role="alert">{errors.description}</small>}</label></div>
          <div className="consultation-upload"><FileUp aria-hidden="true" /><label htmlFor="consultation-file"><b>{copy.labels.file}</b><small id="consultation-file-hint">{file ? `${file.name} · ${Math.max(1, Math.round(file.size / 1024))} KB` : copy.uploadHint}</small></label><input ref={fileRef} id="consultation-file" name="file" type="file" aria-describedby="consultation-file-hint" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.csv,.png,.jpg,.jpeg,.webp,.txt,.zip" onChange={(e) => { const next = e.target.files?.[0] ?? null; if (next && next.size > 10 * 1024 * 1024) { setMessage(language === "de" ? "Die Datei darf maximal 10 MB groß sein." : "The file must not exceed 10 MB."); e.target.value = ""; setFile(null); return; } setMessage(""); setFile(next); }} />{file && <button type="button" onClick={() => { setFile(null); if (fileRef.current) fileRef.current.value = ""; }} aria-label={copy.remove}><X aria-hidden="true" /></button>}</div>
          <label className="contact-honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => update("website", e.target.value)} /></label><label className="consultation-consent"><input id="consultation-consent" name="consent" type="checkbox" required checked={values.consent} onChange={(e) => update("consent", e.target.checked)} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "consultation-consent-error" : undefined} /><span>{copy.consent}</span></label>{errors.consent && <small id="consultation-consent-error" className="consultation-error" role="alert">{errors.consent}</small>}{message && <p className="consultation-error" role="alert">{message}</p>}<button className="consultation-submit" type="submit" disabled={status === "submitting"}>{status === "submitting" ? copy.submitting : copy.submit}<ArrowRight aria-hidden="true" /></button><p className="consultation-notice">{copy.notice}</p>
        </form></>}
      </section>
    </main><SiteFooter language={language} />
  </div>;
}
