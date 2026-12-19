"use client";

import { useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import type { Language } from "./home-experience";
import BrandLogo from "./brand-logo";
import ProjectThemeToggle from "./project-theme-toggle";
import ProjectRequestSuccess, { type ProjectRequestResult } from "./project-request-success";
import { mergeProjectFiles } from "./project-file-selection";
import WebsitePricing, { allWebsitePackages } from "./website-pricing";
import { useCountryPricing } from "./country-pricing";
import { calculateWebsitePrice, domainYearlyPrice, formatMarketMoney, functionPrice, FUNCTION_DEPENDENCIES, WEBSITE_FEATURE_GROUPS, WEBSITE_FEATURES, WEBSITE_FUNCTION_PRICES, websitePackagePrice, websiteSupportPrice, type PricingMarket } from "./website-pricing-config";
import { safeLocalStorage, safeSessionStorage } from "./browser-storage";

type WizardData = {
  packageId: string;
  packageName: string;
  packagePrice: string;
  projectTitle: string;
  company: string;
  contactName: string;
  email: string;
  phone: string;
  goal: string;
  budget: string;
  timeline: string;
  selectedContent: string[];
  companyDescription: string;
  usp: string;
  targetAudience: string;
  tone: string;
  websiteLanguage: string;
  inspirationUrls: string[];
  selectedFunctions: string[];
  optionQuantities: Record<string, number>;
  supportPlan: "basis" | "care" | "care-plus";
  requirements: string;
  referred: "no" | "yes";
  referralName: string;
  referralEmail: string;
  referralConfirmed: boolean;
  ownDomain: "" | "yes" | "no";
  domainName: string;
  manageDomain: "" | "yes" | "no";
  additionalLanguageCount: number;
  consent: boolean;
};

type DraftKeys = { id: string; token: string };
type UploadInfo = { name: string; size: number; type: string };

const initialData: WizardData = {
  packageId: "",
  packageName: "",
  packagePrice: "",
  projectTitle: "",
  company: "",
  contactName: "",
  email: "",
  phone: "",
  goal: "",
  budget: "",
  timeline: "",
  selectedContent: [],
  companyDescription: "",
  usp: "",
  targetAudience: "",
  tone: "professional",
  websiteLanguage: "de-en",
  inspirationUrls: [],
  selectedFunctions: [],
  optionQuantities: {},
  supportPlan: "basis",
  requirements: "",
  referred: "no",
  referralName: "",
  referralEmail: "",
  referralConfirmed: false,
  ownDomain: "", domainName: "", manageDomain: "", additionalLanguageCount: 1,
  consent: false,
};

const contentOptions = [
  ["hero", "▧", "Hero-Bereich", "Hero section", "Starker erster Eindruck", "A strong first impression"],
  ["about", "◉", "Über uns", "About", "Ihre Geschichte", "Your story"],
  ["services", "◇", "Leistungen", "Services", "Ihre Angebote", "Your offers"],
  ["team", "♙", "Team", "Team", "Ihre Experten", "Your experts"],
  ["portfolio", "▦", "Portfolio / Referenzen", "Portfolio / work", "Projekte & Arbeiten", "Projects & work"],
  ["testimonials", "♡", "Testimonials", "Testimonials", "Kundenstimmen", "Customer feedback"],
  ["pricing", "▣", "Preise", "Pricing", "Pakete & Kosten", "Packages & costs"],
  ["faq", "?", "FAQ", "FAQ", "Häufige Fragen", "Common questions"],
  ["blog", "▤", "Blog / News", "Blog / news", "Artikel & Neuigkeiten", "Articles & news"],
  ["gallery", "▧", "Galerie", "Gallery", "Bilder & Impressionen", "Images & impressions"],
  ["contact", "⌕", "Kontakt", "Contact", "Kontaktformular & Infos", "Contact form & details"],
  ["footer-cta", "⚑", "Footer CTA", "Footer CTA", "Call-to-Action unten", "Closing call to action"],
] as const;

const functionOptions = WEBSITE_FEATURES.map((feature) => [feature.group, feature.id, feature.icon, feature.title[0], feature.title[1], feature.description[0], feature.description[1]] as const);

const recommendedContent = ["hero", "about", "services", "team", "portfolio", "testimonials", "contact", "faq", "footer-cta"];
const recommendedFunctions = ["contact-form", "callback", "multilingual", "cookie", "newsletter", "seo", "structured-data", "analytics"];

function formatSize(bytes: number) {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

const packageIncluded: Record<string, readonly string[]> = {
  starter: ["hero", "about", "services", "contact", "footer-cta"],
  business: ["hero", "about", "services", "team", "portfolio", "testimonials", "contact", "faq", "footer-cta"],
  "business-plus": ["hero", "about", "services", "team", "portfolio", "testimonials", "pricing", "faq", "blog", "gallery", "contact", "footer-cta"],
};

function contentPriceLabel(id: string, packageId: string, de: boolean) {
  const included = packageIncluded[packageId]?.includes(id);
  return included ? (de ? "Im Einstiegspreis berücksichtigt" : "Included in the starting price") : (de ? "Nach Projektumfang kalkuliert" : "Quoted by project scope");
}

function normalizedPackageId(value: unknown) {
  if (value === "website-base") return "starter";
  return value === "starter" || value === "business" || value === "business-plus" ? value : "";
}

export default function WebsiteProjectWizard({ language }: { language: Language }) {
  const de = language === "de";
  const pricing = useCountryPricing(language);
  const [step, setStep] = useState(0);
  const [data, setData] = useState<WizardData>(initialData);
  const [functionFilter, setFunctionFilter] = useState("website");
  const [files, setFiles] = useState<File[]>([]);
  const [urlInput, setUrlInput] = useState("");
  const [draft, setDraft] = useState<DraftKeys | null>(null);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [submitStatus, setSubmitStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [submitResult, setSubmitResult] = useState<ProjectRequestResult | null>(null);
  const [message, setMessage] = useState("");
  const [autoAddedFunctions, setAutoAddedFunctions] = useState<string[]>([]);
  const [mobilePriceOpen, setMobilePriceOpen] = useState(false);
  const [invalidFields, setInvalidFields] = useState<Array<keyof WizardData>>([]);
  const fileInput = useRef<HTMLInputElement>(null);
  const mobilePriceTrigger = useRef<HTMLButtonElement>(null);
  const mobilePriceClose = useRef<HTMLButtonElement>(null);
  const hasUserEdited = useRef(false);

  const steps = de ? ["Einstieg", "Projektinfo", "Inhalte", "Funktionen", "Abschluss"] : ["Start", "Project info", "Content", "Functions", "Review"];
  const basePath = de ? "/de/projekt-starten/website" : "/en/start-project/website";
  const selectionPath = de ? "/de/projekt-starten" : "/en/start-project";
  const shownFunctions = functionOptions.filter(([group]) => group === functionFilter);
  const fileInfo: UploadInfo[] = files.map((file) => ({ name: file.name, size: file.size, type: file.type }));
  const packagePriceLabel = useMemo(() => {
    const amount = formatMarketMoney(websitePackagePrice(pricing.market, data.packageId || "starter"), pricing.market);
    return de ? `ab ${amount} einmalig` : `from ${amount} one-time`;
  }, [data.packageId, de, pricing.market]);
  const priceCalculation = useMemo(() => calculateWebsitePrice({ market: pricing.market, packageId: data.packageId, supportPlan: data.supportPlan, selected: data.selectedFunctions, quantities: data.optionQuantities, additionalLanguageCount: data.additionalLanguageCount, manageDomain: data.ownDomain === "no" && data.manageDomain === "yes" }), [pricing.market, data.packageId, data.supportPlan, data.selectedFunctions, data.optionQuantities, data.additionalLanguageCount, data.ownDomain, data.manageDomain]);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryStep = Number(params.get("step"));
    const queryPackage = normalizedPackageId(params.get("package"));
    const startNew = params.get("new") === "1";
    if (startNew) {
      safeLocalStorage.removeItem("centof-project-draft");
      safeSessionStorage.removeItem("centof-website-wizard");
      params.delete("new");
      window.history.replaceState(null, "", `${basePath}?${params.toString()}`);
    }
    let storedPackage: Partial<WizardData> | null = null;
    try { storedPackage = JSON.parse(safeLocalStorage.getItem("centof-website-package") || "null") as Partial<WizardData> | null; } catch { safeLocalStorage.removeItem("centof-website-package"); }
    const storedPackageId = normalizedPackageId(storedPackage?.packageId);
    const selectedPackage = allWebsitePackages.find((item) => item.id === queryPackage) ?? (queryPackage ? allWebsitePackages.find((item) => item.id === storedPackageId) : undefined);
    let sessionData: Partial<WizardData> | null = null;
    try { sessionData = JSON.parse(safeSessionStorage.getItem("centof-website-wizard") || "null") as Partial<WizardData> | null; } catch { safeSessionStorage.removeItem("centof-website-wizard"); }
    queueMicrotask(() => {
      setStep(selectedPackage && queryStep >= 1 && queryStep <= 4 ? queryStep : 0);
      setData((current) => ({ ...initialData, ...current, ...(sessionData || {}), optionQuantities: sessionData?.optionQuantities || {}, supportPlan: sessionData?.supportPlan || "basis", ...(selectedPackage ? { packageId: selectedPackage.id, packageName: selectedPackage.name, packagePrice: de ? `ab ${formatMarketMoney(websitePackagePrice(pricing.market, selectedPackage.id), pricing.market)} einmalig` : `from ${formatMarketMoney(websitePackagePrice(pricing.market, selectedPackage.id), pricing.market)} one-time` } : {}), consent: false }));
    });
    const saved = safeLocalStorage.getItem("centof-project-draft");
    if (!saved) return;
    try {
      const keys = JSON.parse(saved) as DraftKeys;
      queueMicrotask(() => setDraft(keys));
      fetch(`/api/project-drafts?id=${encodeURIComponent(keys.id)}&token=${encodeURIComponent(keys.token)}`)
        .then((response) => response.ok ? response.json() : null)
        .then((payload) => {
          if (payload?.data && !hasUserEdited.current) setData((current) => { const restoredPackageId = selectedPackage?.id || normalizedPackageId(payload.data.packageId) || "starter"; return { ...initialData, ...current, ...payload.data, packageId: restoredPackageId, packageName: selectedPackage?.name || payload.data.packageName || allWebsitePackages.find((item) => item.id === restoredPackageId)?.name || "Starter", packagePrice: de ? `ab ${formatMarketMoney(websitePackagePrice(pricing.market, restoredPackageId), pricing.market)} einmalig` : `from ${formatMarketMoney(websitePackagePrice(pricing.market, restoredPackageId), pricing.market)} one-time`, optionQuantities: payload.data.optionQuantities || {}, supportPlan: payload.data.supportPlan || "basis", consent: false }; });
        })
        .catch(() => undefined);
    } catch { safeLocalStorage.removeItem("centof-project-draft"); }
  }, [basePath, de, pricing.market]);

  useEffect(() => {
    if (!hasUserEdited.current) return;
    safeSessionStorage.setItem("centof-website-wizard", JSON.stringify({ ...data, consent: false }));
  }, [data]);

  useEffect(() => {
    queueMicrotask(() => setData((current) => {
      if (!current.packageId || current.packagePrice === packagePriceLabel) return current;
      const budget = pricing.websiteBudgetOptions.includes(current.budget) || current.budget === (de ? "Individuell / noch offen" : "Custom / not decided") ? current.budget : "";
      return { ...current, packagePrice: packagePriceLabel, budget };
    }));
  }, [de, packagePriceLabel, pricing.websiteBudgetOptions]);

  useEffect(() => {
    if (!mobilePriceOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const frame = window.requestAnimationFrame(() => mobilePriceClose.current?.focus());

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setMobilePriceOpen(false);
    }

    document.addEventListener("keydown", handleEscape);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleEscape);
      window.requestAnimationFrame(() => previouslyFocused?.focus());
    };
  }, [mobilePriceOpen]);

  function keepPriceSheetFocus(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab") return;
    const focusable = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"));
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function update<K extends keyof WizardData>(key: K, value: WizardData[K]) {
    hasUserEdited.current = true;
    setData((current) => ({ ...current, [key]: value }));
    setInvalidFields((current) => current.filter((field) => field !== key));
    setMessage("");
  }

  function focusValidationTarget(selector: string) {
    window.setTimeout(() => document.querySelector<HTMLElement>(selector)?.focus(), 0);
  }

  function changeStep(next: number) {
    if (next < 0 || next > 4) return;
    if (step === 0 && next > 0 && !data.packageId) return;
    if (next > step && !validateStep(step)) return;
    setStep(next);
    const query = next === 0 ? "" : `?package=${encodeURIComponent(data.packageId)}&step=${next}`;
    window.history.replaceState(null, "", `${basePath}${query}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function validateStep(currentStep: number) {
    if (currentStep === 1) {
      const missing: Array<keyof WizardData> = [];
      if (!data.packageId.trim()) missing.push("packageId");
      if (!data.projectTitle.trim()) missing.push("projectTitle");
      if (!data.contactName.trim()) missing.push("contactName");
      if (!/^\S+@\S+\.\S+$/.test(data.email.trim())) missing.push("email");
      if (!data.goal.trim() && !data.companyDescription.trim()) missing.push("goal");
      if (data.referred === "yes" && !data.referralName.trim()) missing.push("referralName");
      if (data.referred === "yes" && !/^\S+@\S+\.\S+$/.test(data.referralEmail.trim())) missing.push("referralEmail");
      if (data.referred === "yes" && !data.referralConfirmed) missing.push("referralConfirmed");
      if (!data.ownDomain) missing.push("ownDomain");
      if (data.ownDomain === "yes" && !data.domainName.trim()) missing.push("domainName");
      if (data.ownDomain === "no" && !data.manageDomain) missing.push("manageDomain");
      setInvalidFields(missing);
      if (missing.length) {
        const labels: Record<string, [string, string]> = {
          packageId: ["Preisgrundlage", "pricing basis"],
          projectTitle: ["Projekttitel", "project title"],
          contactName: ["Kontaktperson", "contact person"],
          email: ["gültige E-Mail-Adresse", "valid email address"],
          goal: ["Ziel / Kurzbeschreibung", "goal / brief description"],
          referralName: ["Name der empfehlenden Person", "referrer name"],
          referralEmail: ["gültige E-Mail-Adresse der empfehlenden Person", "valid referrer email address"],
          referralConfirmed: ["Bestätigung der Empfehlung", "referral confirmation"],
          ownDomain: ["Angabe zur eigenen Domain", "domain ownership"], domainName: ["Domain", "domain"], manageDomain: ["Angabe zur Domain-Betreuung", "domain management choice"],
        };
        const names = missing.map((field) => labels[field][de ? 0 : 1]);
        setMessage(de ? `Bitte ergänzen Sie: ${names.join(", ")}.` : `Please add: ${names.join(", ")}.`);
        const groupedField = missing.find((field) => field === "ownDomain" || field === "manageDomain");
        focusValidationTarget(groupedField ? `[data-field="${groupedField}"]` : '[aria-invalid="true"]');
        return false;
      }
    }
    if (currentStep === 2 && data.selectedContent.length === 0) {
      setMessage(de ? "Bitte wählen Sie mindestens einen Inhalt aus." : "Please choose at least one content section.");
      focusValidationTarget(".content-option-grid button, .choice-grid button");
      return false;
    }
    return true;
  }

  function toggleList(key: "selectedContent" | "selectedFunctions", value: string) {
    const list = data[key];
    update(key, list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  }

  function toggleFunction(value: string) {
    const selected = data.selectedFunctions.includes(value);
    if (selected) {
      const requiredBy = Object.entries(FUNCTION_DEPENDENCIES).filter(([parent, dependencies]) => data.selectedFunctions.includes(parent) && dependencies.includes(value)).map(([parent]) => functionLabel(parent));
      if (requiredBy.length) { setMessage(de ? `${functionLabel(value)} wird noch benötigt für: ${requiredBy.join(", ")}.` : `${functionLabel(value)} is still required by: ${requiredBy.join(", ")}.`); return; }
      update("selectedFunctions", data.selectedFunctions.filter((item) => item !== value));
      setAutoAddedFunctions((items) => items.filter((item) => item !== value));
      return;
    }
    const dependencies = FUNCTION_DEPENDENCIES[value] ?? [];
    const additions = dependencies.filter((id) => !data.selectedFunctions.includes(id));
    update("selectedFunctions", [...new Set([...data.selectedFunctions, value, ...additions])]);
    if (additions.length) {
      setAutoAddedFunctions((items) => [...new Set([...items, ...additions])]);
      setMessage(de ? `Technische Voraussetzungen wurden automatisch ergänzt: ${additions.map((id) => functionOptions.find(([, key]) => key === id)?.[3]).join(", ")}.` : `Technical dependencies were added automatically: ${additions.map((id) => functionOptions.find(([, key]) => key === id)?.[4]).join(", ")}.`);
    }
  }

  function functionLabel(id: string) {
    return functionOptions.find(([, key]) => key === id)?.[de ? 3 : 4] || id;
  }

  function updateOptionQuantity(id: string, quantity: number) {
    const safeQuantity = Math.max(1, Math.min(20, Math.floor(quantity) || 1));
    update("optionQuantities", { ...data.optionQuantities, [id]: safeQuantity });
    if (id === "more-languages") update("additionalLanguageCount", safeQuantity);
  }

  function pricingSummaryText() {
    const included = priceCalculation.items.filter((item) => item.included).map((item) => functionLabel(item.id)).join(", ");
    const extras = priceCalculation.items.filter((item) => !item.included).map((item) => {
      const parts = [];
      if (item.quoteOnly) parts.push(de ? "individuelles Angebot" : "custom quote");
      if (item.once) parts.push(`${item.fromOnce ? (de ? "ab " : "from ") : ""}${formatMarketMoney(item.once, pricing.market)} ${de ? "einmalig" : "one-time"}`);
      if (item.monthly) parts.push(`${item.fromMonthly ? (de ? "ab " : "from ") : ""}${formatMarketMoney(item.monthly, pricing.market)} / ${de ? "Monat" : "month"}`);
      if (item.external) parts.push(de ? "externe / verbrauchsabhängige Kosten möglich" : "external / usage-based costs may apply");
      return `${functionLabel(item.id)}${item.quantity > 1 ? ` × ${item.quantity}` : ""}: ${parts.join(" + ")}`;
    }).join("\n");
    const external = priceCalculation.externalItems.map((item) => functionLabel(item.id)).join(", ");
    return `${de ? "Land / Markt" : "Country / market"}: ${pricing.market}\n${de ? "Währung" : "Currency"}: ${pricing.currency}\n${de ? "Paket" : "Package"}: ${data.packageName || "Starter"}\n${de ? "Basispaket einmalig" : "Base package one-time"}: ${formatMarketMoney(priceCalculation.base, pricing.market)}\n${de ? "Betriebspaket monatlich" : "Monthly operations plan"}: ${data.supportPlan} · ${formatMarketMoney(priceCalculation.monthlyBase, pricing.market)} / ${de ? "Monat" : "month"}\n${de ? "Inklusive Leistungen" : "Included services"}: ${included}\n${de ? "Zusatzfunktionen" : "Add-ons"}:\n${extras || "—"}\n${de ? "Einmalige Gesamtsumme netto" : "One-time total net"}: ${formatMarketMoney(priceCalculation.once, pricing.market)}\n${de ? "Monatliche Gesamtsumme netto" : "Monthly total net"}: ${formatMarketMoney(priceCalculation.monthly, pricing.market)} / ${de ? "Monat" : "month"}\n${priceCalculation.yearly ? `${de ? "Domain-Betreuung separat jährlich" : "Domain service separately, yearly"}: ${formatMarketMoney(priceCalculation.yearly, pricing.market)}\n` : ""}${de ? "Externe / verbrauchsabhängige Positionen" : "External / usage-based items"}: ${external || "—"}`;
  }

  function addFiles(event: ChangeEvent<HTMLInputElement>) {
    const incoming = Array.from(event.target.files ?? []);
    const selection = mergeProjectFiles(files, incoming);
    setFiles(selection.files);
    if (selection.rejected) setMessage(de ? "Es sind höchstens 8 Dateien mit zusammen maximal 20 MB möglich." : "You can attach up to 8 files with a combined maximum of 20 MB.");
    event.target.value = "";
  }

  function addUrl() {
    const value = urlInput.trim();
    if (!value || data.inspirationUrls.includes(value)) return;
    update("inspirationUrls", [...data.inspirationUrls, value]);
    setUrlInput("");
  }

  async function saveDraft() {
    setSaveStatus("saving");
    try {
      const response = await fetch("/api/project-drafts", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...draft, category: "website", language, data: { ...data, consent: false, uploadedFiles: fileInfo } }),
      });
      if (!response.ok) throw new Error();
      const payload = await response.json() as DraftKeys;
      setDraft(payload); safeLocalStorage.setItem("centof-project-draft", JSON.stringify(payload)); setSaveStatus("saved");
      window.setTimeout(() => setSaveStatus("idle"), 2400);
    } catch { setSaveStatus("error"); }
  }

  async function submitProject() {
    if (!data.consent) { setInvalidFields((current) => current.includes("consent") ? current : [...current, "consent"]); setMessage(de ? "Bitte bestätigen Sie Ihre Angaben und die Datenverarbeitung." : "Please confirm your details and data processing."); focusValidationTarget(".review-consent input"); return; }
    if (!validateStep(1)) { changeStep(1); return; }
    if (!validateStep(2)) { changeStep(2); return; }
    setSubmitStatus("sending"); setMessage("");
    try {
      const form = new FormData();
      form.set("payload", JSON.stringify({ ...data, category: "website", language, pricingMarket: pricing.market, pricingCurrency: pricing.currency, pricingSummary: pricingSummaryText(), autoAddedFunctions, draftId: draft?.id, draftToken: draft?.token }));
      files.forEach((file) => form.append("files", file));
      const response = await fetch("/api/project-requests", { method: "POST", body: form });
      const payload = await response.json().catch(() => null) as (ProjectRequestResult & { error?: string }) | null;
      if (!response.ok) throw new Error(payload?.error || (de ? "Die Anfrage konnte nicht gesendet werden." : "The enquiry could not be sent."));
      if (!payload?.id) throw new Error(de ? "Die Bestätigung der Anfrage ist unvollständig. Bitte versuchen Sie es erneut." : "The enquiry confirmation is incomplete. Please try again.");
      safeLocalStorage.removeItem("centof-project-draft");
      safeLocalStorage.removeItem("centof-website-package");
      safeSessionStorage.removeItem("centof-website-wizard");
      setSubmitResult({ id: payload.id, confirmationSent: payload.confirmationSent === true });
      setSubmitStatus("success");
    } catch (error) { setMessage(error instanceof Error ? error.message : (de ? "Die Anfrage konnte nicht gesendet werden." : "The enquiry could not be sent.")); setSubmitStatus("error"); }
  }

  const summary = useMemo(() => ({
    content: data.selectedContent.map((id) => contentOptions.find(([key]) => key === id)?.[de ? 2 : 3]).filter(Boolean) as string[],
    functions: data.selectedFunctions.map((id) => functionOptions.find(([, key]) => key === id)?.[de ? 3 : 4]).filter(Boolean) as string[],
  }), [data.selectedContent, data.selectedFunctions, de]);

  const missingRequiredFields = useMemo(() => {
    const missing: string[] = [];
    if (!data.packageId.trim()) missing.push(de ? "Preisgrundlage" : "pricing basis");
    if (!data.projectTitle.trim()) missing.push(de ? "Projekttitel" : "project title");
    if (!data.contactName.trim()) missing.push(de ? "Kontaktperson" : "contact person");
    if (!/^\S+@\S+\.\S+$/.test(data.email.trim())) missing.push(de ? "gültige E-Mail-Adresse" : "valid email address");
    if (!data.goal.trim() && !data.companyDescription.trim()) missing.push(de ? "Projektbeschreibung" : "project description");
    if (!data.ownDomain) missing.push(de ? "Domain-Angabe" : "domain information");
    if (data.ownDomain === "yes" && !data.domainName.trim()) missing.push(de ? "Domain" : "domain");
    if (data.ownDomain === "no" && !data.manageDomain) missing.push(de ? "Domain-Betreuung" : "domain service choice");
    if (data.referred === "yes" && !data.referralName.trim()) missing.push(de ? "Name der empfehlenden Person" : "referrer name");
    if (data.referred === "yes" && !/^\S+@\S+\.\S+$/.test(data.referralEmail.trim())) missing.push(de ? "E-Mail der empfehlenden Person" : "referrer email");
    if (data.referred === "yes" && !data.referralConfirmed) missing.push(de ? "Bestätigung der Empfehlung" : "referral confirmation");
    if (!data.consent) missing.push(de ? "Bestätigung der Angaben" : "confirmation of details");
    return missing;
  }, [data, de]);
  const mobileHasFromOnce = priceCalculation.items.some((item) => item.fromOnce || item.quoteOnly);
  const mobileHasFromMonthly = priceCalculation.items.some((item) => item.fromMonthly);

  if (submitStatus === "success" && submitResult) return <ProjectRequestSuccess language={language} projectKind="website" email={data.email} result={submitResult} />;

  return <div className="website-builder">
    <header className="wizard-header">
      <BrandLogo language={language} />
      <nav aria-label={de ? "Projektfortschritt" : "Project progress"}>{steps.map((label, index) => <button type="button" disabled={step === 0 && index > 0} aria-current={step === index ? "step" : undefined} className={step === index ? "active" : step > index ? "done" : ""} onClick={() => changeStep(index)} key={label}><b>{index + 1}</b><span>{label}</span>{index < 4 && <i>›</i>}</button>)}</nav>
      <div className="wizard-header-actions"><ProjectThemeToggle language={language} />{step > 0 && <button className="wizard-save" type="button" onClick={saveDraft} disabled={saveStatus === "saving"} aria-label={saveStatus === "saving" ? (de ? "Projekt wird gespeichert" : "Project is saving") : saveStatus === "saved" ? (de ? "Projekt gespeichert" : "Project saved") : (de ? "Projekt speichern" : "Save project")}><span className="wizard-save-icon" aria-hidden="true">♧</span><span className="wizard-save-label">{saveStatus === "saving" ? (de ? "Speichern …" : "Saving …") : saveStatus === "saved" ? (de ? "Gespeichert" : "Saved") : (de ? "Projekt speichern" : "Save project")}</span></button>}</div>
    </header>

    {step === 0 ? <main className="wizard-package-main"><a className="builder-back" href={selectionPath}>← {de ? "Projektart ändern" : "Change project type"}</a><WebsitePricing language={language} compact /></main> : <main className="wizard-main">
      <div className="wizard-content">
        <div className="wizard-toolbar"><a href={step === 1 ? basePath : "#"} onClick={(event) => { if (step > 1) { event.preventDefault(); changeStep(step - 1); } }}>← {de ? "Zurück" : "Back"}</a><span>{de ? `Schritt ${step + 1} von 5` : `Step ${step + 1} of 5`}</span><span>◎ {de ? "Projektart: Website" : "Project: Website"} <i>✓</i></span></div>

        {step === 1 && <StepProjectInfo language={language} data={data} update={update} invalidFields={invalidFields} budgetOptions={pricing.websiteBudgetOptions} market={pricing.market} />}
        {step === 2 && <StepContent language={language} data={data} update={update} toggle={toggleList} files={files} setFiles={setFiles} fileInput={fileInput} addFiles={addFiles} urlInput={urlInput} setUrlInput={setUrlInput} addUrl={addUrl} />}
        {step === 3 && <StepFunctions language={language} data={data} update={update} toggle={toggleFunction} updateQuantity={updateOptionQuantity} filter={functionFilter} setFilter={setFunctionFilter} shown={shownFunctions} market={pricing.market} autoAdded={autoAddedFunctions} />}
        {step === 4 && <StepReview language={language} data={data} update={update} summary={summary} files={files} edit={changeStep} pricingText={pricingSummaryText()} market={pricing.market} calculation={priceCalculation} invalidFields={invalidFields} />}
        {message && <p className="wizard-error" id="website-wizard-error" role="alert">{message}</p>}
        {saveStatus === "error" && <p className="wizard-error" role="alert">{de ? "Der Entwurf konnte nicht gespeichert werden." : "The draft could not be saved."}</p>}
      </div>

      <WizardSidebarV2 language={language} step={step} data={data} summary={summary} next={() => step < 4 ? changeStep(step + 1) : submitProject()} sending={submitStatus === "sending"} market={pricing.market} calculation={priceCalculation} removeFunction={toggleFunction} missingRequiredFields={missingRequiredFields} />
    </main>}
    {step > 0 && <div className="mobile-price-bar"><span><small>{de ? "Einmalig netto" : "One-time net"}</small><b>{mobileHasFromOnce ? (de ? "ab " : "from ") : ""}{formatMarketMoney(priceCalculation.once, pricing.market)}</b></span><span><small>{de ? "Monatlich" : "Monthly"}</small><b>{mobileHasFromMonthly ? (de ? "ab " : "from ") : ""}{formatMarketMoney(priceCalculation.monthly, pricing.market)}</b></span><div className="mobile-price-actions"><button ref={mobilePriceTrigger} className="mobile-price-details" type="button" aria-controls="mobile-price-sheet" aria-expanded={mobilePriceOpen} aria-haspopup="dialog" onClick={() => setMobilePriceOpen(true)}>{de ? "Preisdetails" : "Price details"}</button><button className="mobile-step-next" type="button" disabled={submitStatus === "sending"} onClick={() => step < 4 ? changeStep(step + 1) : submitProject()}>{submitStatus === "sending" ? (de ? "Wird gesendet …" : "Sending …") : step < 4 ? (de ? "Weiter" : "Continue") : (de ? "Anfrage senden" : "Send enquiry")} <span aria-hidden="true">→</span></button></div></div>}
    {mobilePriceOpen && <div className="price-sheet-backdrop" onClick={() => setMobilePriceOpen(false)}><div id="mobile-price-sheet" className="price-sheet" role="dialog" aria-modal="true" aria-labelledby="mobile-price-sheet-title" aria-describedby="mobile-price-sheet-summary" onClick={(event) => event.stopPropagation()} onKeyDown={keepPriceSheetFocus}><button ref={mobilePriceClose} type="button" className="price-sheet-close" aria-label={de ? "Preisdetails schließen" : "Close price details"} onClick={() => setMobilePriceOpen(false)}>×</button><h2 id="mobile-price-sheet-title">{de ? "Ihre Auswahl" : "Your selection"}</h2><pre id="mobile-price-sheet-summary">{pricingSummaryText()}</pre></div></div>}
    <div className="wizard-benefits">{(de ? ["100% individuell anpassbar", "Für alle Branchen optimiert", "Responsiv & leistungsstark", "SEO & Performance ready"] : ["100% individually adaptable", "Optimised for every industry", "Responsive & high-performing", "SEO & performance ready"]).map((item) => <span key={item}>✦ {item}</span>)}</div>
  </div>;
}

type Update = <K extends keyof WizardData>(key: K, value: WizardData[K]) => void;

function StepHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <div className="wizard-heading"><span>{eyebrow}</span><h1>{title}</h1><p>{text}</p></div>;
}

function StepProjectInfo({ language, data, update, invalidFields, budgetOptions, market }: { language: Language; data: WizardData; update: Update; invalidFields: Array<keyof WizardData>; budgetOptions: string[]; market: PricingMarket }) {
  const de = language === "de";
  const invalid = (field: keyof WizardData) => invalidFields.includes(field);
  const errorId = (field: keyof WizardData) => `website-${field}-error`;
  const fieldError = (field: keyof WizardData, deText: string, enText: string) => invalid(field) ? <small className="builder-field-error" id={errorId(field)} role="alert">{de ? deText : enText}</small> : null;
  return <section><StepHeading eyebrow={de ? "Ihre Projektgrundlage" : "Your project foundation"} title={de ? "Erzählen Sie uns von Ihrem Website-Projekt" : "Tell us about your website project"} text={de ? "Die wichtigsten Eckdaten helfen uns, Ihr Ziel und den passenden Projektumfang von Anfang an richtig einzuordnen." : "The key details help us understand your goal and define the right project scope from the start."} />
    <div className="builder-form-grid">
      <div className="span-two package-selection"><span>{de ? "Preisgrundlage für Ihre Website" : "Pricing basis for your website"}</span><strong>{data.packageName} · {data.packagePrice}</strong><a href={de ? "/de/projekt-starten/website" : "/en/start-project/website"}>{de ? "Preisübersicht" : "Price overview"} →</a><small>{de ? "Der endgültige Preis richtet sich transparent nach dem gewählten Umfang und den benötigten Funktionen." : "The final price is calculated transparently according to the selected scope and required functions."}</small></div>
      <label><span>{de ? "Projekttitel *" : "Project title *"}</span><input aria-invalid={invalid("projectTitle")} aria-describedby={invalid("projectTitle") ? errorId("projectTitle") : undefined} value={data.projectTitle} onChange={(e) => update("projectTitle", e.target.value)} placeholder={de ? "z. B. Neue Unternehmenswebsite" : "e.g. New company website"} />{fieldError("projectTitle", "Bitte einen Projekttitel eingeben.", "Please enter a project title.")}</label>
      <label><span>{de ? "Unternehmen / Organisation" : "Company / organisation"}</span><input value={data.company} onChange={(e) => update("company", e.target.value)} placeholder={de ? "Name des Unternehmens" : "Company name"} /></label>
      <label><span>{de ? "Kontaktperson *" : "Contact person *"}</span><input aria-invalid={invalid("contactName")} aria-describedby={invalid("contactName") ? errorId("contactName") : undefined} autoComplete="name" value={data.contactName} onChange={(e) => update("contactName", e.target.value)} placeholder={de ? "Vor- und Nachname" : "Full name"} />{fieldError("contactName", "Bitte eine Kontaktperson eingeben.", "Please enter a contact person.")}</label>
      <label><span>{de ? "E-Mail-Adresse *" : "Email address *"}</span><input aria-invalid={invalid("email")} aria-describedby={invalid("email") ? errorId("email") : undefined} type="email" autoComplete="email" value={data.email} onChange={(e) => update("email", e.target.value)} placeholder="name@unternehmen.de" />{fieldError("email", "Bitte eine gültige E-Mail-Adresse eingeben.", "Please enter a valid email address.")}</label>
      <label><span>{de ? "Telefon (optional)" : "Telephone (optional)"}</span><input type="tel" autoComplete="tel" value={data.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+49 / +41 …" /></label>
      <label><span>{de ? "Budgetrahmen" : "Budget range"}</span><select value={data.budget} onChange={(e) => update("budget", e.target.value)}><option value="">{de ? "Bitte auswählen" : "Please select"}</option>{budgetOptions.map((option) => <option key={option}>{option}</option>)}<option>{de ? "Individuell / noch offen" : "Custom / not decided"}</option></select></label>
      <label><span>{de ? "Gewünschter Zeitrahmen" : "Preferred timeline"}</span><select value={data.timeline} onChange={(e) => update("timeline", e.target.value)}><option value="">{de ? "Bitte auswählen" : "Please select"}</option><option>{de ? "So bald wie möglich" : "As soon as possible"}</option><option>{de ? "4–6 Wochen" : "4–6 weeks"}</option><option>{de ? "2–3 Monate" : "2–3 months"}</option><option>{de ? "Später / noch offen" : "Later / not decided"}</option></select></label>
      <label className="span-two"><span>{de ? "Ziel / Kurzbeschreibung *" : "Goal / brief description *"}</span><textarea aria-invalid={invalid("goal")} aria-describedby={invalid("goal") ? errorId("goal") : undefined} value={data.goal} onChange={(e) => update("goal", e.target.value)} rows={5} placeholder={de ? "Was soll die neue Website erreichen? Welches Problem möchten Sie lösen?" : "What should the new website achieve? Which problem would you like to solve?"} />{fieldError("goal", "Bitte das Projektziel kurz beschreiben.", "Please briefly describe the project goal.")}</label>
      <div className="span-two domain-fields"><span className="field-title">{de ? "Haben Sie eine eigene Domain? *" : "Do you already own a domain? *"}</span><div className="referral-choice"><button data-field="ownDomain" type="button" className={data.ownDomain === "yes" ? "active" : ""} aria-pressed={data.ownDomain === "yes"} aria-describedby={invalid("ownDomain") ? errorId("ownDomain") : undefined} onClick={() => { update("ownDomain", "yes"); update("manageDomain", ""); }}> {de ? "Ja" : "Yes"}</button><button type="button" className={data.ownDomain === "no" ? "active" : ""} aria-pressed={data.ownDomain === "no"} onClick={() => { update("ownDomain", "no"); update("domainName", ""); }}>{de ? "Nein" : "No"}</button></div>{fieldError("ownDomain", "Bitte eine Auswahl treffen.", "Please make a selection.")}{data.ownDomain === "yes" && <label><span>{de ? "Ihre Domain *" : "Your domain *"}</span><input aria-invalid={invalid("domainName")} aria-describedby={invalid("domainName") ? errorId("domainName") : undefined} value={data.domainName} onChange={(event) => update("domainName", event.target.value)} placeholder="beispiel.de" />{fieldError("domainName", "Bitte Ihre Domain eingeben.", "Please enter your domain.")}</label>}{data.ownDomain === "no" && <div><span className="field-title">{de ? "Sollen wir uns um die Domain kümmern? *" : "Would you like us to manage the domain? *"}</span><div className="referral-choice"><button data-field="manageDomain" type="button" className={data.manageDomain === "yes" ? "active" : ""} aria-pressed={data.manageDomain === "yes"} aria-describedby={invalid("manageDomain") ? errorId("manageDomain") : undefined} onClick={() => update("manageDomain", "yes")}>{de ? "Ja" : "Yes"}</button><button type="button" className={data.manageDomain === "no" ? "active" : ""} aria-pressed={data.manageDomain === "no"} onClick={() => update("manageDomain", "no")}>{de ? "Nein" : "No"}</button></div>{fieldError("manageDomain", "Bitte eine Auswahl treffen.", "Please make a selection.")}{data.manageDomain === "yes" && <small className="domain-price">{de ? "Domain-Betreuung" : "Domain service"}: <strong>{formatMarketMoney(domainYearlyPrice(market), market)} / {de ? "Jahr" : "year"}</strong></small>}</div>}</div>
      <div className="span-two referral-fields"><span className="field-title">{de ? "Wurden Sie von einem bestehenden CentofAi-Kunden empfohlen?" : "Were you referred by an existing CentofAi client?"}</span><div className="referral-choice"><button type="button" className={data.referred === "no" ? "active" : ""} aria-pressed={data.referred === "no"} onClick={() => { update("referred", "no"); update("referralName", ""); update("referralEmail", ""); update("referralConfirmed", false); }}>{de ? "Nein" : "No"}</button><button type="button" className={data.referred === "yes" ? "active" : ""} aria-pressed={data.referred === "yes"} onClick={() => update("referred", "yes")}>{de ? "Ja" : "Yes"}</button></div>{data.referred === "yes" && <div className="referral-detail-grid"><label><span>{de ? "Name der empfehlenden Person *" : "Referrer name *"}</span><input aria-invalid={invalid("referralName")} aria-describedby={invalid("referralName") ? errorId("referralName") : undefined} value={data.referralName} onChange={(e) => update("referralName", e.target.value)} />{fieldError("referralName", "Bitte den Namen eingeben.", "Please enter the name.")}</label><label><span>{de ? "E-Mail der empfehlenden Person *" : "Referrer email *"}</span><input type="email" aria-invalid={invalid("referralEmail")} aria-describedby={invalid("referralEmail") ? errorId("referralEmail") : undefined} value={data.referralEmail} onChange={(e) => update("referralEmail", e.target.value)} />{fieldError("referralEmail", "Bitte eine gültige E-Mail-Adresse eingeben.", "Please enter a valid email address.")}</label><label className="referral-confirm"><input type="checkbox" checked={data.referralConfirmed} aria-invalid={invalid("referralConfirmed")} aria-describedby={invalid("referralConfirmed") ? errorId("referralConfirmed") : undefined} onChange={(e) => update("referralConfirmed", e.target.checked)} /><span>{de ? "Ich bestätige, dass die angegebene Person mir CentofAi empfohlen hat." : "I confirm that the named person referred me to CentofAi."}</span></label>{fieldError("referralConfirmed", "Bitte bestätigen Sie die Empfehlung.", "Please confirm the referral.")}</div>}{data.referred === "yes" && data.referralConfirmed && <small className="referral-success">✓ {de ? "Empfehlung hinterlegt. Vielen Dank." : "Referral recorded. Thank you."}</small>}</div>
    </div>
  </section>;
}

function StepContent({ language, data, update, toggle, files, setFiles, fileInput, addFiles, urlInput, setUrlInput, addUrl }: { language: Language; data: WizardData; update: Update; toggle: (key: "selectedContent" | "selectedFunctions", value: string) => void; files: File[]; setFiles: React.Dispatch<React.SetStateAction<File[]>>; fileInput: React.RefObject<HTMLInputElement | null>; addFiles: (event: ChangeEvent<HTMLInputElement>) => void; urlInput: string; setUrlInput: (value: string) => void; addUrl: () => void }) {
  const de = language === "de";
  return <section><StepHeading eyebrow={de ? "Seiten & Materialien" : "Pages & materials"} title={de ? "Planen Sie Ihre Inhalte" : "Plan your content"} text={de ? "Wählen Sie aus, welche Inhalte Ihre Website enthalten soll, und ergänzen Sie Details, Texte oder Dateien." : "Choose the content your website should include and add details, text or files."} />
    <div className="wizard-package-context"><span>{de ? "Preisgrundlage" : "Pricing basis"}</span><strong>{data.packageName} · {data.packagePrice}</strong><small>{de ? "Grundlegende Bereiche sind markiert. Weitere Inhalte kalkulieren wir transparent passend zum Projektumfang." : "Core sections are marked. Additional content is quoted transparently according to project scope."}</small></div>
    <h2 className="wizard-subtitle">1. {de ? "Wählen Sie die Inhalte Ihrer Website" : "Choose your website content"}</h2>
    <div className="choice-grid content-grid">{contentOptions.map(([id, icon, deTitle, enTitle, deText, enText]) => <button type="button" aria-pressed={data.selectedContent.includes(id)} className={data.selectedContent.includes(id) ? "selected" : ""} onClick={() => toggle("selectedContent", id)} key={id}><i aria-hidden="true">{icon}</i><span><b>{de ? deTitle : enTitle}</b><small>{de ? deText : enText}</small><small className="choice-price">{contentPriceLabel(id, data.packageId, de)}</small></span><em aria-hidden="true">{data.selectedContent.includes(id) ? "✓" : ""}</em></button>)}</div>
    <button className={`recommend-row ${recommendedContent.every((id) => data.selectedContent.includes(id)) ? "selected" : ""}`} type="button" aria-pressed={recommendedContent.every((id) => data.selectedContent.includes(id))} onClick={() => update("selectedContent", recommendedContent.every((id) => data.selectedContent.includes(id)) ? [] : recommendedContent)}><span>◉</span><b>{de ? "Ich bin mir nicht sicher – bitte Inhalte empfehlen" : "I am not sure – recommend suitable content"}</b><i className="recommend-checkbox">{recommendedContent.every((id) => data.selectedContent.includes(id)) ? "✓" : ""}</i></button>
    <h2 className="wizard-subtitle">2. {de ? "Geben Sie uns mehr Informationen" : "Tell us more"}</h2>
    <div className="content-detail-grid"><div><label><span>{de ? "Beschreiben Sie Ihr Unternehmen / Projekt" : "Describe your company / project"}</span><textarea rows={4} value={data.companyDescription} onChange={(e) => update("companyDescription", e.target.value)} placeholder={de ? "Erzählen Sie kurz, was Ihr Unternehmen macht und was Sie besonders macht." : "Tell us what your company does and what makes it special."} /></label><label><span>{de ? "Wichtige Botschaften / USP" : "Key messages / USP"}</span><textarea rows={4} value={data.usp} onChange={(e) => update("usp", e.target.value)} placeholder={de ? "Welche Alleinstellungsmerkmale sollen sofort verstanden werden?" : "Which differentiators should visitors understand immediately?"} /></label></div><div><label><span>{de ? "Zielgruppe" : "Target audience"}</span><input value={data.targetAudience} onChange={(e) => update("targetAudience", e.target.value)} placeholder={de ? "Wer sind Ihre idealen Kunden?" : "Who are your ideal customers?"} /></label><span className="field-title" id="website-tone-label">{de ? "Ton / Stil" : "Tone / style"}</span><div className="pill-options" role="group" aria-labelledby="website-tone-label">{[["professional", "Professionell", "Professional"], ["modern", "Modern", "Modern"], ["elegant", "Elegant", "Elegant"], ["trust", "Vertrauensvoll", "Trustworthy"]].map(([id, labelDe, labelEn]) => <button type="button" aria-pressed={data.tone === id} className={data.tone === id ? "active" : ""} onClick={() => update("tone", id)} key={id}>{de ? labelDe : labelEn}</button>)}</div><label><span>{de ? "Sprache" : "Language"}</span><select value={data.websiteLanguage} onChange={(e) => update("websiteLanguage", e.target.value)}><option value="de-en">DE / EN</option><option value="de">Deutsch</option><option value="en">English</option><option value="more">{de ? "Mehrsprachig" : "Multiple languages"}</option></select></label></div></div>
    <div className="materials-grid"><div><h2>3. {de ? "Inhalte & Materialien hochladen" : "Upload content & materials"}</h2><button type="button" className="upload-zone" onClick={() => fileInput.current?.click()}><b aria-hidden="true">⇧</b><span><strong>{de ? "Texte, PDFs, Bilder oder Briefing hochladen" : "Upload text, PDFs, images or a brief"}</strong><small>{de ? "Bis zu 8 Dateien · zusammen maximal 20 MB" : "Up to 8 files · 20 MB combined maximum"}</small></span></button><input ref={fileInput} hidden type="file" multiple accept=".pdf,.doc,.docx,.ppt,.pptx,.png,.jpg,.jpeg,.webp,.txt,.zip" onChange={addFiles} />{files.length > 0 && <div className="upload-list">{files.map((file, index) => <span key={`${file.name}-${index}`}>{file.name} · {formatSize(file.size)}<button type="button" aria-label={de ? `${file.name} entfernen` : `Remove ${file.name}`} onClick={() => setFiles((current) => current.filter((_, itemIndex) => itemIndex !== index))}>×</button></span>)}</div>}</div>
      <div><h2>4. {de ? "Bestehende Websites & Inspiration" : "Existing websites & inspiration"}</h2><p>{de ? "Fügen Sie Links zu Ihrer Website oder zu Seiten hinzu, die Ihnen gefallen." : "Add links to your current website or sites you like."}</p><div className="url-add"><input aria-label={de ? "Website- oder Inspirationslink" : "Website or inspiration link"} value={urlInput} onChange={(e) => setUrlInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addUrl(); } }} placeholder="https://beispiel.de" /><button type="button" onClick={addUrl}>+ {de ? "Hinzufügen" : "Add"}</button></div><div className="url-tags">{data.inspirationUrls.map((url) => <span key={url}>{url}<button type="button" aria-label={de ? `${url} entfernen` : `Remove ${url}`} onClick={() => update("inspirationUrls", data.inspirationUrls.filter((item) => item !== url))}>×</button></span>)}</div></div></div>
  </section>;
}

function StepFunctions({ language, data, update, toggle, updateQuantity, filter, setFilter, shown, market, autoAdded }: { language: Language; data: WizardData; update: Update; toggle: (value: string) => void; updateQuantity: (id: string, quantity: number) => void; filter: string; setFilter: (value: string) => void; shown: readonly typeof functionOptions[number][]; market: PricingMarket; autoAdded: string[] }) {
  const de = language === "de";
  const group = WEBSITE_FEATURE_GROUPS.find((item) => item.id === filter) || WEBSITE_FEATURE_GROUPS[0];
  const recommendedPaid = recommendedFunctions.filter((id) => !WEBSITE_FUNCTION_PRICES[id]?.included);
  const recommendationActive = recommendedPaid.every((id) => data.selectedFunctions.includes(id));
  const supportPlans = [
    ["basis", "Basisbetrieb", "Essential operations", de ? "Technischer Betrieb, SSL, Deployment und grundlegendes Monitoring." : "Technical operations, SSL, deployment and essential monitoring."],
    ["care", "Care", "Care", de ? "Basisbetrieb plus kleinere Änderungen und priorisierter Support." : "Essential operations plus minor changes and priority support."],
    ["care-plus", "Care Plus", "Care Plus", de ? "Care plus regelmäßige Optimierungen und Qualitätskontrollen." : "Care plus regular optimisation and quality reviews."],
  ] as const;

  return <section><StepHeading eyebrow={de ? "Funktionen & Integrationen" : "Functions & integrations"} title={de ? "Konfigurieren Sie, was Ihr Projekt wirklich braucht" : "Configure what your project genuinely needs"} text={de ? "Einmalige Einrichtung, monatlicher Betrieb und externe Kosten bleiben jederzeit klar getrennt." : "One-time setup, monthly operations and external costs always remain clearly separated."} />
    <div className="wizard-package-context"><span>{de ? "Gewähltes Paket" : "Selected package"}</span><strong>{data.packageName} · {data.packagePrice}</strong><small>{de ? "Sie zahlen nur für ausgewählte Zusatzfunktionen. Komplexe Leistungen werden transparent als ‚ab‘ oder individuelles Angebot gekennzeichnet." : "You pay only for selected add-ons. Complex services are clearly marked as ‘from’ or as a custom quote."}</small></div>
    <button className={`recommend-row compact ${recommendationActive ? "selected" : ""}`} type="button" aria-pressed={recommendationActive} onClick={() => update("selectedFunctions", recommendationActive ? data.selectedFunctions.filter((id) => !recommendedPaid.includes(id)) : [...new Set([...data.selectedFunctions, ...recommendedPaid])])}><span>✦</span><b>{de ? "Passende Grundlagen automatisch auswählen" : "Select suitable essentials automatically"}</b><i className="recommend-checkbox">{recommendationActive ? "✓" : ""}</i></button>
    <div className="wizard-tabs function-tabs" role="group" aria-label={de ? "Funktionskategorie" : "Function category"}>{WEBSITE_FEATURE_GROUPS.map((item) => <button type="button" aria-pressed={filter === item.id} className={filter === item.id ? "active" : ""} onClick={() => setFilter(item.id)} key={item.id}><span aria-hidden="true">{item.icon}</span>{item.title[de ? 0 : 1]} <b>{item.id === "operations" ? 3 : functionOptions.filter(([featureGroup]) => featureGroup === item.id).length}</b></button>)}</div>
    <div className="function-group-heading"><i aria-hidden="true">{group.icon}</i><span><h2>{group.title[de ? 0 : 1]}</h2><p>{group.intro[de ? 0 : 1]}</p></span></div>

    {filter === "operations" ? <div className="support-plan-grid">{supportPlans.map(([id, deTitle, enTitle, description]) => { const selected = data.supportPlan === id; return <button type="button" className={selected ? "selected" : ""} aria-pressed={selected} onClick={() => update("supportPlan", id)} key={id}><span className="support-plan-check">{selected ? "✓" : ""}</span><small>{id === "basis" ? (de ? "Solide Grundlage" : "Reliable foundation") : id === "care" ? (de ? "Mehr Betreuung" : "More support") : (de ? "Kontinuierliche Qualität" : "Continuous quality")}</small><strong>{de ? deTitle : enTitle}</strong><p>{description}</p><b>{formatMarketMoney(websiteSupportPrice(market, id), market)} <em>/ {de ? "Monat" : "month"}</em></b></button>; })}</div> : <div className="function-card-grid">{shown.map(([, id, icon, deTitle, enTitle, deText, enText]) => {
      const quantity = data.optionQuantities[id] ?? (id === "more-languages" ? data.additionalLanguageCount : 1);
      const price = functionPrice(id, market, quantity);
      const selected = price.included || data.selectedFunctions.includes(id);
      const labels = price.included ? [de ? "Inklusive" : "Included"] : [
        price.quoteOnly ? (de ? "Individuelles Angebot" : "Custom quote") : "",
        price.once ? `${price.fromOnce ? (de ? "ab " : "from ") : "+"}${formatMarketMoney(price.once, market)} ${de ? "einmalig" : "one-time"}` : "",
        price.monthly ? `${price.fromMonthly ? (de ? "ab " : "from ") : "+"}${formatMarketMoney(price.monthly, market)} / ${de ? "Monat" : "month"}` : "",
      ].filter(Boolean);
      return <article className={`function-option-card${selected ? " selected" : ""}${price.included ? " included" : ""}`} key={id}>
        <button type="button" className="function-card-select" aria-pressed={selected} aria-disabled={price.included} onClick={() => { if (!price.included) toggle(id); }}>
          <i aria-hidden="true">{icon}</i><span><b>{de ? deTitle : enTitle}</b><small>{de ? deText : enText}</small><span className="function-price-badges">{labels.map((label, index) => <em className={index > 0 || price.monthly ? "accent" : ""} key={label}>{label}</em>)}</span>{price.external && <small className="external-cost-note">◇ {de ? "Externe oder verbrauchsabhängige Kosten separat" : "External or usage-based costs shown separately"}</small>}{autoAdded.includes(id) && <small className="auto-added">✓ {de ? "Technisch automatisch ergänzt" : "Added as a technical dependency"}</small>}</span>
          <strong className="function-card-action">{price.included ? "✓" : selected ? (de ? "✓ Ausgewählt" : "✓ Selected") : (de ? "+ Funktion hinzufügen" : "+ Add function")}</strong>
        </button>
        {selected && WEBSITE_FUNCTION_PRICES[id]?.quantity && <div className="option-quantity" aria-label={de ? `Menge für ${deTitle}` : `Quantity for ${enTitle}`}><span>{de ? "Menge" : "Quantity"}</span><button type="button" aria-label={de ? "Menge verringern" : "Decrease quantity"} onClick={() => updateQuantity(id, quantity - 1)}>−</button><b>{quantity}</b><button type="button" aria-label={de ? "Menge erhöhen" : "Increase quantity"} onClick={() => updateQuantity(id, quantity + 1)}>+</button></div>}
      </article>;
    })}</div>}
    <label className="requirements"><span>{de ? "Besondere Anforderungen (optional)" : "Special requirements (optional)"}</span><textarea rows={4} maxLength={500} value={data.requirements} onChange={(e) => update("requirements", e.target.value)} placeholder={de ? "Beschreiben Sie besondere Abläufe, Integrationen oder Anforderungen in verständlichen Worten …" : "Describe any special workflows, integrations or requirements in plain language …"} /><small>{data.requirements.length} / 500</small></label>
  </section>;
}

function StepReview({ language, data, update, summary, files, edit, pricingText, market, calculation, invalidFields }: { language: Language; data: WizardData; update: Update; summary: { content: string[]; functions: string[] }; files: File[]; edit: (step: number) => void; pricingText: string; market: PricingMarket; calculation: ReturnType<typeof calculateWebsitePrice>; invalidFields: Array<keyof WizardData> }) {
  const de = language === "de";
  const rows: Array<[string, React.ReactNode, number]> = [
    [de ? "Projektart" : "Project type", de ? "Website" : "Website", 1],
    [de ? "Preisgrundlage" : "Pricing basis", data.packageName ? `${data.packageName} · ${data.packagePrice}` : (de ? "Noch nicht ausgewählt" : "Not selected yet"), 1],
    [de ? "Betrieb & Betreuung" : "Operations & care", `${data.supportPlan === "basis" ? (de ? "Basisbetrieb" : "Essential operations") : data.supportPlan === "care" ? "Care" : "Care Plus"} · ${formatMarketMoney(websiteSupportPrice(market, data.supportPlan), market)} / ${de ? "Monat" : "month"}`, 3],
    [de ? "Inhalte" : "Content", <div className="review-tags" key="content">{summary.content.map((item) => <span key={item}>✓ {item}</span>)}</div>, 2],
    [de ? "Funktionen" : "Functions", <div className="review-tags" key="functions">{summary.functions.map((item) => <span key={item}>✓ {item}</span>)}</div>, 3],
    [de ? "Ziel / Kurzbeschreibung" : "Goal / description", data.goal || "—", 1],
    [de ? "Besondere Anforderungen" : "Special requirements", data.requirements || "—", 3],
    [de ? "Budget" : "Budget", data.budget || (de ? "Noch offen" : "Not decided"), 1],
    [de ? "Zeitrahmen" : "Timeline", data.timeline || (de ? "Noch offen" : "Not decided"), 1],
    [de ? "Kontaktperson" : "Contact person", `${data.contactName}${data.company ? ` · ${data.company}` : ""}`, 1],
    [de ? "E-Mail" : "Email", data.email, 1],
    [de ? "Telefon (optional)" : "Telephone (optional)", data.phone || "—", 1],
    [de ? "Domain" : "Domain", data.ownDomain === "yes" ? data.domainName : data.manageDomain === "yes" ? (de ? "Domain-Betreuung durch CentofAi" : "Domain service by CentofAi") : (de ? "Keine Domain-Betreuung gewünscht" : "No domain service requested"), 1],
    [de ? "Empfehlung" : "Referral", data.referred === "yes" ? `${data.referralName} · ${data.referralEmail}` : (de ? "Nein" : "No"), 1],
    [de ? "Hochgeladene Dateien" : "Uploaded files", files.length ? <div className="review-tags" key="files">{files.map((file) => <span key={file.name}>{file.name} · {formatSize(file.size)}</span>)}</div> : "—", 2],
  ];
  return <section><StepHeading eyebrow={de ? "Abschluss" : "Review"} title={de ? "Prüfen Sie Ihre Projektanfrage" : "Review your project enquiry"} text={de ? "Kontrollieren Sie alle Angaben und senden Sie Ihr Website-Projekt direkt an CentofAi." : "Check all details and send your website project directly to CentofAi."} />
    <div className="review-list">{rows.map(([label, value, target], index) => <div key={`${label}-${index}`}><i>{index === 0 ? "◎" : index === 1 ? "▣" : index === 2 ? "▦" : index === 3 ? "✦" : "◇"}</i><b>{label}</b><span>{value}</span><button type="button" onClick={() => edit(target)}>✎ {de ? "Bearbeiten" : "Edit"}</button></div>)}</div>
    <div className="review-pricing"><h2>{de ? "Ihre aktuelle Konfiguration" : "Your current configuration"}</h2><div className="review-price-totals"><span><small>{de ? "Einmalige Erstellung" : "One-time creation"}</small><strong>{calculation.items.some((item) => item.fromOnce || item.quoteOnly) ? (de ? "ab " : "from ") : ""}{formatMarketMoney(calculation.once, market)}</strong></span><span className="monthly"><small>{de ? "Monatlicher Betrieb" : "Monthly operations"}</small><strong>{calculation.items.some((item) => item.fromMonthly) ? (de ? "ab " : "from ") : ""}{formatMarketMoney(calculation.monthly, market)} / {de ? "Monat" : "month"}</strong></span><span className="external"><small>{de ? "Extern / verbrauchsabhängig" : "External / usage-based"}</small><strong>{calculation.externalItems.length || calculation.yearly ? (de ? "Separat ausgewiesen" : "Shown separately") : (de ? "Keine ausgewählt" : "None selected")}</strong></span>{calculation.yearly > 0 && <span className="yearly"><small>{de ? "Domain-Betreuung separat" : "Domain service separately"}</small><strong>{formatMarketMoney(calculation.yearly, market)} / {de ? "Jahr" : "year"}</strong></span>}</div><pre>{pricingText}</pre><p>{de ? "Alle Preise verstehen sich netto zuzüglich gesetzlicher Mehrwertsteuer. Externe Lizenz-, Nutzungs- und Transaktionskosten sind nicht in der CentofAi-Summe enthalten." : "All prices are net and subject to statutory VAT. External licence, usage and transaction costs are not included in the CentofAi total."}</p></div>
    <p className="pricing-disclaimer">{de ? "Die angezeigte Berechnung ist eine transparente Preisübersicht auf Grundlage Ihrer Auswahl. Funktionen mit der Kennzeichnung ‚ab‘ werden nach Prüfung des konkreten Projektumfangs verbindlich bestätigt." : "The calculation shown is a transparent price overview based on your selection. Functions marked ‘from’ will be confirmed after review of the specific project scope."}</p>
    <label className="review-consent"><input name="consent" type="checkbox" checked={data.consent} aria-invalid={invalidFields.includes("consent")} aria-describedby={invalidFields.includes("consent") ? "website-wizard-error" : undefined} onChange={(e) => update("consent", e.target.checked)} /><span><strong>{de ? "Ich habe die Angaben geprüft und bestätige, dass sie korrekt sind." : "I have reviewed the information and confirm that it is correct."}</strong><small>{de ? "Ich stimme zu, dass meine Daten zur Bearbeitung meiner Anfrage verwendet werden." : "I agree that my data may be used to process my enquiry."}</small></span></label>
  </section>;
}

function WizardSidebar(props: { language: Language; step: number; data: WizardData; summary: { content: string[]; functions: string[] }; next: () => void; sending: boolean; market: PricingMarket; calculation: ReturnType<typeof calculateWebsitePrice>; removeFunction: (id: string) => void; missingRequiredFields: string[] }) {
  const { language, step, next, sending, market, calculation, removeFunction, missingRequiredFields } = props;
  const de = language === "de";
  if (step === 4) return <aside className="wizard-sidebar"><div className="sidebar-title"><i>✦</i><h2>{de ? "Nächste Schritte" : "Next steps"}</h2></div><ol className="next-steps"><li><b>1</b><span><strong>{de ? "Wir prüfen Ihre Anfrage" : "We review your enquiry"}</strong><small>{de ? "Unser Team schaut sich alle Angaben und Details sorgfältig an." : "Our team carefully reviews every detail."}</small></span></li><li><b>2</b><span><strong>{de ? "Sie erhalten eine erste Einschätzung" : "You receive an initial assessment"}</strong><small>{de ? "In der Regel innerhalb von 1–2 Werktagen melden wir uns mit ersten Optionen." : "We usually respond within 1–2 working days with initial options."}</small></span></li><li><b>3</b><span><strong>{de ? "Gemeinsam planen wir die Umsetzung" : "We plan the implementation together"}</strong><small>{de ? "Wir besprechen den weiteren Ablauf und starten gemeinsam." : "We discuss the next steps and start together."}</small></span></li></ol><div className="secure-note">◇ <span><b>{de ? "Ihre Daten sind sicher" : "Your data is secure"}</b><small>{de ? "Sie werden nur zur Bearbeitung Ihrer Anfrage verwendet." : "They are only used to process your enquiry."}</small></span></div><div className={`submit-readiness ${missingRequiredFields.length ? "warning" : "ready"}`}>{missingRequiredFields.length ? <><strong>{de ? "Vor dem Senden noch ausfüllen:" : "Complete before sending:"}</strong><ul>{missingRequiredFields.map((field) => <li key={field}>{field}</li>)}</ul></> : <><strong>✓ {de ? "Alle Pflichtangaben sind vollständig." : "All required information is complete."}</strong><small>{de ? "Die Anfrage kann jetzt gesendet werden." : "The enquiry is ready to send."}</small></>}</div><button type="button" className="sidebar-next" disabled={sending} onClick={next}>{sending ? (de ? "Wird gesendet …" : "Sending …") : (de ? "Projektanfrage senden" : "Send project enquiry")} <span>→</span></button></aside>;
  return <aside className="wizard-sidebar"><div className="sidebar-title"><i>✦</i><h2>{de ? "Ihre Auswahl" : "Your selection"}</h2></div><div className="price-summary"><section><small>{de ? "Grundprojekt" : "Base project"}</small><strong>{de ? "Website-Erstellung" : "Website creation"} – {formatMarketMoney(calculation.base, market)} {de ? "einmalig" : "one-time"}</strong><span>{de ? "Monatlicher Basispreis" : "Monthly base price"} – {formatMarketMoney(calculation.monthlyBase, market)} / {de ? "Monat" : "month"}</span></section><section><small>{de ? "Inklusive Leistungen" : "Included services"}</small>{calculation.items.filter((item) => item.included).map((item) => <span key={item.id}>✓ {functionOptions.find(([, id]) => id === item.id)?.[de ? 3 : 4]}</span>)}</section>{calculation.items.some((item) => !item.included) && <section><small>{de ? "Zusatzfunktionen" : "Add-ons"}</small>{calculation.items.filter((item) => !item.included).map((item) => <span className="price-line" key={item.id}><b>{functionOptions.find(([, id]) => id === item.id)?.[de ? 3 : 4]}</b><em className={item.monthly ? "monthly" : "one-time"}>{item.monthly ? `${item.fromMonthly ? (de ? "ab " : "from ") : ""}${formatMarketMoney(item.monthly, market)} / ${de ? "Monat" : "month"}` : `${item.fromOnce ? (de ? "ab " : "from ") : ""}${formatMarketMoney(item.once, market)} · ${de ? "einmalig" : "one-time"}`}</em><button type="button" aria-label={de ? "Funktion entfernen" : "Remove function"} onClick={() => removeFunction(item.id)}>×</button></span>)}</section>}<div className="price-totals"><span><small>{de ? "Einmaliger Projektpreis" : "One-time project price"}</small><b>{calculation.items.some((item) => item.fromOnce) ? (de ? "ab " : "from ") : ""}{formatMarketMoney(calculation.once, market)}</b></span><span className="monthly"><small>{de ? "Monatliche Kosten" : "Monthly costs"}</small><b>{de ? "ab " : "from "}{formatMarketMoney(calculation.monthly, market)} / {de ? "Monat" : "month"}</b></span>{calculation.yearly > 0 && <span><small>{de ? "Domain jährlich" : "Domain yearly"}</small><b>{formatMarketMoney(calculation.yearly, market)}</b></span>}</div><p>{de ? "Einmalige und laufende Kosten werden getrennt berechnet. Zuzüglich gesetzlicher Mehrwertsteuer; externe Lizenz-, Nutzungs- und Transaktionskosten sind nicht enthalten." : "One-time and recurring costs are calculated separately. Plus statutory VAT; external licence, usage and transaction costs are not included."}</p></div><button type="button" className="sidebar-next" onClick={next}>{step === 1 ? (de ? "Weiter zu Inhalten" : "Continue to content") : step === 2 ? (de ? "Weiter zu Funktionen" : "Continue to functions") : (de ? "Weiter zum Abschluss" : "Continue to review")} <span>→</span></button></aside>;
}

function WizardSidebarV2(props: { language: Language; step: number; data: WizardData; summary: { content: string[]; functions: string[] }; next: () => void; sending: boolean; market: PricingMarket; calculation: ReturnType<typeof calculateWebsitePrice>; removeFunction: (id: string) => void; missingRequiredFields: string[] }) {
  const { language, step, data, next, market, calculation, removeFunction } = props;
  const de = language === "de";
  if (step === 4) return <WizardSidebar {...props} />;
  const extras = calculation.items.filter((item) => !item.included);
  const hasFromOnce = extras.some((item) => item.fromOnce || item.quoteOnly);
  const hasFromMonthly = extras.some((item) => item.fromMonthly);

  return <aside className="wizard-sidebar wizard-sidebar-v2">
    <div className="sidebar-title"><i>✦</i><div><small>{de ? "Live-Preis" : "Live price"}</small><h2>{de ? "Ihre Website" : "Your website"}</h2></div></div>
    <div className="sidebar-package"><span><small>{de ? "Paket" : "Package"}</small><strong>{data.packageName || "Starter"}</strong></span><b>{formatMarketMoney(calculation.base, market)}</b></div>
    <div className="sidebar-live-totals">
      <span><small>{de ? "Einmalig" : "One-time"}</small><strong>{hasFromOnce ? (de ? "ab " : "from ") : ""}{formatMarketMoney(calculation.once, market)}</strong></span>
      <span className="monthly"><small>{de ? "Monatlich" : "Monthly"}</small><strong>{hasFromMonthly ? (de ? "ab " : "from ") : ""}{formatMarketMoney(calculation.monthly, market)}</strong></span>
    </div>
    <div className="sidebar-confidence"><span>✓ {de ? "Transparente Kalkulation" : "Transparent calculation"}</span><span>✓ {de ? "Jederzeit anpassbar" : "Adjustable at any time"}</span></div>
    {extras.length > 0 && <div className="sidebar-selected-options"><small>{de ? "Ausgewählte Ergänzungen" : "Selected add-ons"}</small>{extras.map((item) => {
      const label = functionOptions.find(([, id]) => id === item.id)?.[de ? 3 : 4] || item.id;
      return <div className="sidebar-option-row" key={item.id}><span><b>{label}{item.quantity > 1 ? ` × ${item.quantity}` : ""}</b><small>{item.quoteOnly ? (de ? "Individuelles Angebot" : "Custom quote") : [item.once ? `${item.fromOnce ? (de ? "ab " : "from ") : ""}${formatMarketMoney(item.once, market)} ${de ? "einmalig" : "one-time"}` : "", item.monthly ? `${item.fromMonthly ? (de ? "ab " : "from ") : ""}${formatMarketMoney(item.monthly, market)} / ${de ? "Monat" : "month"}` : ""].filter(Boolean).join(" · ")}</small></span><button type="button" aria-label={de ? `${label} entfernen` : `Remove ${label}`} onClick={() => removeFunction(item.id)}>×</button></div>;
    })}</div>}
    <div className="sidebar-external-summary"><small>{de ? "Externe / verbrauchsabhängige Kosten" : "External / usage-based costs"}</small><strong>{calculation.externalItems.length || calculation.yearly ? (de ? "Separat ausgewiesen" : "Shown separately") : (de ? "Aktuell keine" : "None currently")}</strong>{calculation.yearly > 0 && <span>{de ? "Domain" : "Domain"}: {formatMarketMoney(calculation.yearly, market)} / {de ? "Jahr" : "year"}</span>}</div>
    <button type="button" className="sidebar-next" onClick={next}>{step === 1 ? (de ? "Weiter zu Inhalten" : "Continue to content") : step === 2 ? (de ? "Weiter zur Konfiguration" : "Continue to configuration") : (de ? "Weiter zum Abschluss" : "Continue to review")} <span>→</span></button>
    <p className="sidebar-legal-note">{de ? "Netto zzgl. gesetzlicher Mehrwertsteuer. Lizenzen, APIs und nutzungsabhängige Dienste werden separat berechnet." : "Net plus statutory VAT. Licences, APIs and usage-based services are charged separately."}</p>
  </aside>;
}
