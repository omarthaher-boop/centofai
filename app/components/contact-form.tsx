"use client";

import { FormEvent, useEffect, useState } from "react";
import type { Language } from "./home-experience";

type FieldName = "name" | "email" | "projectType" | "message" | "consent";
type FormErrors = Partial<Record<FieldName, string>>;
type FormValues = {
  name: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  timeline: string;
  preferredContact: string;
  message: string;
  consent: boolean;
  website: string;
};

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  projectType: "",
  timeline: "",
  preferredContact: "email",
  message: "",
  consent: false,
  website: "",
};

const content = {
  de: {
    eyebrow: "Projektanfrage",
    title: "Ein klarer erster Schritt für Ihre digitale Idee.",
    intro: "Einige kurze Angaben genügen. Wir prüfen Ihr Vorhaben und melden uns mit einer verständlichen ersten Einschätzung zu Machbarkeit und nächstem Schritt.",
    steps: [
      ["01", "Leistung wählen", "Website, App, KI-Tool oder bestehendes digitales Produkt."],
      ["02", "Vorhaben beschreiben", "Ziel, Problem und gewünschtes Ergebnis kurz zusammenfassen."],
      ["03", "Rückmeldung erhalten", "Sie erhalten in der Regel innerhalb von 1–2 Werktagen eine persönliche erste Einschätzung."],
    ],
    proof: ["Kostenloses Erstgespräch", "Persönliche Rückmeldung in der Regel innerhalb von 1–2 Werktagen", "Vertrauliche Bearbeitung"],
    formEyebrow: "Kontaktformular",
    formTitle: "Wie können wir Sie erreichen?",
    required: "* Pflichtfelder",
    labels: {
      name: "Vollständiger Name *",
      email: "E-Mail-Adresse *",
      phone: "Telefonnummer (optional)",
      company: "Unternehmen / Organisation (optional)",
      projectType: "Projektart *",
      timeline: "Gewünschter Zeitrahmen",
      preferredContact: "Bevorzugter Kontaktweg",
      message: "Beschreiben Sie kurz Ihr Projekt *",
    },
    placeholders: {
      name: "Ihr vollständiger Name",
      email: "name@unternehmen.de",
      phone: "+49 / +41 …",
      company: "Name des Unternehmens",
      message: "Was möchten Sie entwickeln oder verbessern? Welches Problem soll gelöst werden?",
    },
    projectTypes: [
      ["", "Bitte auswählen"],
      ["website", "Website / Web-Erlebnis"],
      ["app", "Mobile App für iOS / Android"],
      ["ai-tool", "KI-Tool / Automatisierung"],
      ["existing", "Bestehendes Produkt optimieren"],
      ["other", "Andere digitale Lösung"],
    ],
    timelines: [
      ["", "Noch offen"],
      ["soon", "So bald wie möglich"],
      ["1-3", "Innerhalb von 1–3 Monaten"],
      ["3-6", "Innerhalb von 3–6 Monaten"],
      ["later", "Später / in Planung"],
    ],
    contactWays: [["email", "E-Mail"], ["phone", "Telefon"], ["video", "Video-Gespräch"]],
    consent: "Ich stimme zu, dass meine Angaben zur Bearbeitung und Beantwortung dieser Projektanfrage verwendet werden. *",
    notice: "Ihre Angaben werden ausschließlich zur Bearbeitung Ihrer Anfrage verwendet.",
    submit: "Projektanfrage senden",
    submitting: "Anfrage wird gesendet …",
    successEyebrow: "Anfrage gesendet",
    successTitle: "Vielen Dank für Ihre Nachricht.",
    successText: "Eine Eingangsbestätigung wurde gesendet an",
    successTextWithoutConfirmation: "Ihre Projektanfrage ist bei uns eingegangen. Wir melden uns persönlich bei Ihnen unter",
    successConfirmationMissing: "Die automatische Eingangsbestätigung konnte nicht versendet werden. Ihre Anfrage liegt uns trotzdem vor.",
    successReference: "Referenz",
    successTiming: "Ihre persönliche erste Einschätzung erhalten Sie in der Regel innerhalb von 1–2 Werktagen.",
    successAgain: "Weitere Anfrage senden",
    errorGeneric: "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an info@centof.ai.",
    errors: {
      name: "Bitte geben Sie Ihren Namen ein.",
      email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      projectType: "Bitte wählen Sie eine Projektart aus.",
      message: "Bitte beschreiben Sie Ihr Vorhaben mit mindestens 20 Zeichen.",
      consent: "Bitte bestätigen Sie die Verwendung Ihrer Angaben.",
    },
  },
  en: {
    eyebrow: "Project enquiry",
    title: "A clear first step for your digital idea.",
    intro: "A few short details are enough. We review your project and respond with a clear initial assessment of feasibility and the best next step.",
    steps: [
      ["01", "Choose a service", "Website, app, AI tool or an existing digital product."],
      ["02", "Describe your project", "Summarise the goal, problem and desired outcome."],
      ["03", "Receive a response", "You will usually receive a personal initial assessment within 1–2 working days."],
    ],
    proof: ["Free initial consultation", "Personal response usually within 1–2 working days", "Confidential handling"],
    formEyebrow: "Contact form",
    formTitle: "How may we contact you?",
    required: "* Required fields",
    labels: {
      name: "Full name *",
      email: "Email address *",
      phone: "Telephone (optional)",
      company: "Company / organisation (optional)",
      projectType: "Project type *",
      timeline: "Preferred timeline",
      preferredContact: "Preferred contact method",
      message: "Briefly describe your project *",
    },
    placeholders: {
      name: "Your full name",
      email: "name@company.com",
      phone: "+44 / +1 …",
      company: "Company name",
      message: "What would you like to build or improve? Which problem should it solve?",
    },
    projectTypes: [
      ["", "Please select"],
      ["website", "Website / web experience"],
      ["app", "Mobile app for iOS / Android"],
      ["ai-tool", "AI tool / automation"],
      ["existing", "Improve an existing product"],
      ["other", "Another digital solution"],
    ],
    timelines: [
      ["", "Not decided yet"],
      ["soon", "As soon as possible"],
      ["1-3", "Within 1–3 months"],
      ["3-6", "Within 3–6 months"],
      ["later", "Later / currently planning"],
    ],
    contactWays: [["email", "Email"], ["phone", "Telephone"], ["video", "Video call"]],
    consent: "I agree that my details may be used to process and respond to this project enquiry. *",
    notice: "Your details are used exclusively to process your enquiry.",
    submit: "Send project enquiry",
    submitting: "Sending your enquiry …",
    successEyebrow: "Enquiry sent",
    successTitle: "Thank you for your message.",
    successText: "A confirmation has been sent to",
    successTextWithoutConfirmation: "Your project enquiry has reached us. We will contact you personally at",
    successConfirmationMissing: "The automatic confirmation could not be sent. We still received your enquiry.",
    successReference: "Reference",
    successTiming: "You will usually receive your personal initial assessment within 1–2 working days.",
    successAgain: "Send another enquiry",
    errorGeneric: "Your enquiry could not be sent. Please try again or email info@centof.ai.",
    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      projectType: "Please choose a project type.",
      message: "Please describe your project in at least 20 characters.",
      consent: "Please confirm that we may use your details.",
    },
  },
} as const;

function selectedLabel(options: readonly (readonly [string, string])[], value: string) {
  return options.find(([optionValue]) => optionValue === value)?.[1] ?? value;
}

export default function ContactForm({ language }: { language: Language }) {
  const copy = content[language];
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [submissionId, setSubmissionId] = useState("");

  useEffect(() => {
    const project = new URLSearchParams(window.location.search).get("project");
    if (project !== "fahrtdoc") return;
    setValues((current) => ({
      ...current,
      projectType: current.projectType || "existing",
      message: current.message || (language === "de"
        ? "Ich interessiere mich für FahrtDoc und möchte über den Test sowie den Veröffentlichungstermin informiert werden."
        : "I am interested in FahrtDoc and would like information about testing and the release date."),
    }));
  }, [language]);

  function update<K extends keyof FormValues>(field: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    if (field in errors) setErrors((current) => ({ ...current, [field]: undefined }));
    if (status === "error") {
      setStatus("idle");
      setServerError("");
    }
  }

  function validate() {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) next.name = copy.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = copy.errors.email;
    if (!values.projectType) next.projectType = copy.errors.projectType;
    if (values.message.trim().length < 20) next.message = copy.errors.message;
    if (!values.consent) next.consent = copy.errors.consent;
    setErrors(next);
    const firstInvalid = Object.keys(next)[0] as FieldName | undefined;
    if (firstInvalid) {
      window.setTimeout(() => {
        document.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      }, 0);
    }
    return Object.keys(next).length === 0;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (values.website) {
      setStatus("success");
      return;
    }
    if (!validate()) return;
    setStatus("submitting");
    setServerError("");

    const details = [
      `${language === "de" ? "Unternehmen" : "Company"}: ${values.company.trim() || "—"}`,
      `${language === "de" ? "Projektart" : "Project type"}: ${selectedLabel(copy.projectTypes, values.projectType)}`,
      `${language === "de" ? "Zeitrahmen" : "Timeline"}: ${selectedLabel(copy.timelines, values.timeline)}`,
      `${language === "de" ? "Bevorzugter Kontakt" : "Preferred contact"}: ${selectedLabel(copy.contactWays, values.preferredContact)}`,
      "",
      values.message.trim(),
    ].join("\n");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          telefon: values.phone.trim(),
          nachricht: details,
          language,
        }),
      });
      if (!response.ok) {
        const payload = await response.json().catch(() => null) as { error?: string } | null;
        throw new Error(payload?.error || copy.errorGeneric);
      }
      const payload = await response.json().catch(() => null) as { id?: string; confirmationSent?: boolean } | null;
      if (!payload?.id) throw new Error(copy.errorGeneric);
      setConfirmationSent(payload?.confirmationSent === true);
      setSubmissionId(payload.id);
      setStatus("success");
    } catch (error) {
      setServerError(error instanceof Error ? error.message : copy.errorGeneric);
      setStatus("error");
    }
  }

  return <section className="contact-section" id="contact" aria-labelledby="contact-title">
    <div className="contact-intro">
      <span className="section-label">{copy.eyebrow}</span>
      <h1 id="contact-title">{copy.title}</h1>
      <p>{copy.intro}</p>
      <div className="contact-journey">
        {copy.steps.map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}
      </div>
      <div className="contact-proof">{copy.proof.map((item) => <span key={item}><i>✓</i>{item}</span>)}</div>
    </div>

    <div className="contact-form-card">
      {status === "success" ? <div className="contact-success" role="status" aria-live="polite">
        <span className="contact-success-icon" aria-hidden="true">✓</span>
        <span className="section-label">{copy.successEyebrow}</span>
        <h3>{copy.successTitle}</h3>
        <p>{confirmationSent ? copy.successText : copy.successTextWithoutConfirmation} <strong>{values.email}</strong>.</p>
        {!confirmationSent && <p className="contact-confirmation-warning">{copy.successConfirmationMissing}</p>}
        <p>{copy.successTiming}</p>
        {submissionId && <small className="contact-reference">{copy.successReference}: <b>{submissionId}</b></small>}
        <button type="button" className="button secondary" onClick={() => { setValues(initialValues); setErrors({}); setServerError(""); setSubmissionId(""); setConfirmationSent(false); setStatus("idle"); }}>{copy.successAgain}<span>↗</span></button>
      </div> : <>
        <div className="contact-form-heading"><div><span className="section-label">{copy.formEyebrow}</span><h3>{copy.formTitle}</h3></div><span>{copy.required}</span></div>
        <form onSubmit={submit} noValidate aria-busy={status === "submitting"}>
          <div className="contact-field-grid">
            <label><span>{copy.labels.name}</span><input name="name" autoComplete="name" value={values.name} onChange={(event) => update("name", event.target.value)} placeholder={copy.placeholders.name} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} />{errors.name && <small id="contact-name-error" role="alert">{errors.name}</small>}</label>
            <label><span>{copy.labels.email}</span><input name="email" type="email" autoComplete="email" value={values.email} onChange={(event) => update("email", event.target.value)} placeholder={copy.placeholders.email} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} />{errors.email && <small id="contact-email-error" role="alert">{errors.email}</small>}</label>
            <label><span>{copy.labels.phone}</span><input name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={(event) => update("phone", event.target.value)} placeholder={copy.placeholders.phone} /></label>
            <label><span>{copy.labels.company}</span><input name="company" autoComplete="organization" value={values.company} onChange={(event) => update("company", event.target.value)} placeholder={copy.placeholders.company} /></label>
            <label><span>{copy.labels.projectType}</span><select name="projectType" value={values.projectType} onChange={(event) => update("projectType", event.target.value)} aria-invalid={Boolean(errors.projectType)} aria-describedby={errors.projectType ? "contact-project-type-error" : undefined}>{copy.projectTypes.map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select>{errors.projectType && <small id="contact-project-type-error" role="alert">{errors.projectType}</small>}</label>
            <label><span>{copy.labels.timeline}</span><select name="timeline" value={values.timeline} onChange={(event) => update("timeline", event.target.value)}>{copy.timelines.map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></label>
          </div>

          <fieldset className="contact-method"><legend>{copy.labels.preferredContact}</legend><div>{copy.contactWays.map(([value, label]) => <label key={value}><input type="radio" name="preferredContact" value={value} checked={values.preferredContact === value} onChange={(event) => update("preferredContact", event.target.value)} /><span>{label}</span></label>)}</div></fieldset>

          <label className="contact-message"><span>{copy.labels.message}</span><textarea name="message" rows={6} value={values.message} onChange={(event) => update("message", event.target.value)} placeholder={copy.placeholders.message} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} />{errors.message && <small id="contact-message-error" role="alert">{errors.message}</small>}</label>
          <label className="contact-honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(event) => update("website", event.target.value)} /></label>
          <label className="contact-consent"><input name="consent" type="checkbox" checked={values.consent} onChange={(event) => update("consent", event.target.checked)} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "contact-consent-error" : undefined} /><span>{copy.consent}</span></label>
          {errors.consent && <small className="contact-consent-error" id="contact-consent-error" role="alert">{errors.consent}</small>}
          {serverError && <p className="contact-server-error" role="alert">{serverError}</p>}
          <button className="contact-submit" type="submit" disabled={status === "submitting"}>{status === "submitting" ? copy.submitting : copy.submit}<span aria-hidden="true">→</span></button>
          <p className="contact-privacy-note">{copy.notice}</p>
        </form>
      </>}
    </div>
  </section>;
}
