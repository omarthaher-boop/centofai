import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { registerHooks } from "node:module";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { aiFunctionLabels } from "../app/lib/ai-function-labels.ts";
import { firstValidCountry, languageForVisitor, normalizeCountry } from "../app/language-routing.ts";
import { calculateWebsitePrice, currencyForMarket, functionPrice, websiteBasePrice, websiteMonthlyBasePrice, websitePackagePrice, websiteSupportPrice } from "../app/components/website-pricing-config.ts";

globalThis.__CLOUDFLARE_ENV__ = {
  ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  DB: {},
  BUCKET: {},
};

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "cloudflare:workers") return { url: "mock:cloudflare-workers", shortCircuit: true };
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url === "mock:cloudflare-workers") {
      return { format: "module", source: "export const env = globalThis.__CLOUDFLARE_ENV__;", shortCircuit: true };
    }
    return nextLoad(url, context);
  },
});

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
const { default: worker } = await import(workerUrl.href);

async function fetchRoute(path, accept = "text/html") {
  return worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept } }),
    globalThis.__CLOUDFLARE_ENV__,
    { waitUntil() {}, passThroughOnException() {} },
  );
}

const indexedRoutes = {
  de: [
    "/de", "/de/entdecken", "/de/leistungen", "/de/leistungen/digitale-tools", "/de/leistungen/websites", "/de/leistungen/mobile-apps",
    "/de/produkte",
    "/de/arbeitsweise", "/de/ueber-uns", "/de/kontakt", "/de/erstgespraech",
    "/de/projekt-starten", "/de/projekt-starten/website", "/de/projekt-starten/mobile-app", "/de/projekt-starten/ki-tool",
  ],
  en: [
    "/en", "/en/discover", "/en/services", "/en/services/digital-tools", "/en/services/websites", "/en/services/mobile-apps",
    "/en/products",
    "/en/how-we-work", "/en/about", "/en/contact", "/en/initial-consultation",
    "/en/start-project", "/en/start-project/website", "/en/start-project/mobile-app", "/en/start-project/ai-tool",
  ],
};

const productOverviewRoutes = ["/de/produkte", "/en/products"];
const productDetailRoutes = ["/de/produkte/fahrtdoc", "/en/products/fahrtdoc"];
const legalRoutes = ["/de/impressum", "/de/datenschutz", "/en/legal-notice", "/en/privacy"];
const publicRoutes = [...indexedRoutes.de, ...indexedRoutes.en, ...legalRoutes, ...productDetailRoutes];

function htmlAttributeValues(html, attribute) {
  return [...html.matchAll(new RegExp(`${attribute}="([^"]+)"`, "g"))]
    .map((match) => match[1].replaceAll("&amp;", "&"));
}

function anchorHrefs(html) {
  return [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)]
    .map((match) => match[1].replaceAll("&amp;", "&"));
}

async function assertBuiltAssetExists(pathname, route) {
  const relativePath = decodeURIComponent(pathname).replace(/^\/+/, "");
  const candidates = [
    new URL(`../public/${relativePath}`, import.meta.url),
    new URL(`../dist/client/${relativePath}`, import.meta.url),
  ];

  for (const candidate of candidates) {
    try {
      await stat(candidate);
      return;
    } catch {}
  }

  assert.fail(`missing asset ${pathname} referenced by ${route}`);
}

test("maps selected AI function IDs to their localized review labels", () => {
  const options = [
    ["intelligence", "chat", "◌", "Dialog / Chat", "Conversation / chat", "Beschreibung", "Description"],
    ["integration", "api", "⌘", "API-Anbindung", "API integration", "Beschreibung", "Description"],
    ["security", "human-review", "✓", "Human Review", "Human review", "Beschreibung", "Description"],
  ];

  assert.deepEqual(aiFunctionLabels(["chat", "api", "human-review"], options, "de"), [
    "Dialog / Chat",
    "API-Anbindung",
    "Human Review",
  ]);
  assert.deepEqual(aiFunctionLabels(["chat", "api", "human-review"], options, "en"), [
    "Conversation / chat",
    "API integration",
    "Human review",
  ]);
  assert.deepEqual(aiFunctionLabels(["unknown"], options, "de"), []);
});

test("keeps website base pricing aligned with each regional market", () => {
  assert.deepEqual(
    Object.fromEntries(["DE", "AT", "CH", "LI", "INTL"].map((market) => [market, {
      once: websiteBasePrice(market),
      monthly: websiteMonthlyBasePrice(market),
    }])),
    {
      DE: { once: 199, monthly: 50 },
      AT: { once: 249.59, monthly: 79 },
      CH: { once: 389.79, monthly: 94.95 },
      LI: { once: 389.95, monthly: 89.79 },
      INTL: { once: 289.99, monthly: 99.59 },
    },
  );
});

test("selects German for DACH and English for all other detected countries", () => {
  assert.equal(languageForVisitor("DE"), "de");
  assert.equal(languageForVisitor("at"), "de");
  assert.equal(languageForVisitor(" CH "), "de");
  assert.equal(languageForVisitor("LI"), "de");
  assert.equal(languageForVisitor("US", "de-DE,de;q=0.9"), "en");
  assert.equal(languageForVisitor("GB", "de-DE,de;q=0.9"), "en");
});

test("uses browser language only when no reliable country is available", () => {
  assert.equal(languageForVisitor(null, "de-CH,de;q=0.9,en;q=0.8"), "de");
  assert.equal(languageForVisitor(null, "fr-CH,fr;q=0.9,en;q=0.8"), "en");
  assert.equal(languageForVisitor(null, "en-US,en;q=0.9,de;q=0.8"), "en");
  assert.equal(normalizeCountry(" ch "), "CH");
  assert.equal(normalizeCountry("CHE"), null);
  assert.equal(firstValidCountry(["", "invalid", "li"]), "LI");
});

test("keeps footer language choices persistent", async () => {
  const source = await readFile(new URL("../app/components/language-preference-link.tsx", import.meta.url), "utf8");
  const footer = await readFile(new URL("../app/components/site-footer.tsx", import.meta.url), "utf8");
  assert.ok(source.includes("centof-language=${language}"));
  assert.ok(source.includes("max-age=31536000"));
  assert.ok(source.includes("samesite=lax; secure"));
  assert.ok(footer.includes("LanguagePreferenceLink"));
});

test("calculates packages, one-time, monthly, quantity and external pricing independently", () => {
  const base = calculateWebsitePrice({ market: "DE", packageId: "starter", supportPlan: "basis", selected: [] });
  assert.deepEqual({ once: base.once, monthly: base.monthly, yearly: base.yearly }, { once: 199, monthly: 50, yearly: 0 });

  const oneTime = calculateWebsitePrice({ market: "DE", packageId: "starter", supportPlan: "basis", selected: ["extra-page"] });
  assert.equal(oneTime.once, 288);
  assert.equal(oneTime.monthly, 50);

  const mixed = calculateWebsitePrice({ market: "DE", packageId: "business", supportPlan: "care", selected: ["faq", "ai-chatbot"] });
  assert.equal(mixed.once, 549.79 + 69 + 490);
  assert.equal(mixed.monthly, 99 + 49);
  assert.deepEqual(mixed.externalItems.map((item) => item.id), ["ai-chatbot"]);

  const quantities = calculateWebsitePrice({ market: "DE", packageId: "starter", supportPlan: "basis", selected: ["extra-page", "more-languages"], quantities: { "extra-page": 3, "more-languages": 2 } });
  assert.equal(quantities.once, 199 + (3 * 89) + (2 * 149));
  assert.equal(quantities.monthly, 50 + (2 * 19));

  const quote = calculateWebsitePrice({ market: "DE", packageId: "business-plus", supportPlan: "care-plus", selected: ["complex-shop"] });
  assert.equal(quote.once, 1079);
  assert.equal(quote.monthly, 149);
  assert.equal(quote.requiresQuote, true);
});

test("keeps pricing stable when options are removed, packages switch or drafts recalculate", () => {
  const selected = ["extra-page", "extra-page", "booking", "seo"];
  const configured = calculateWebsitePrice({ market: "DE", packageId: "starter", supportPlan: "basis", selected });
  assert.equal(configured.once, 199 + 89 + 349);

  const removed = calculateWebsitePrice({ market: "DE", packageId: "starter", supportPlan: "basis", selected: ["booking"] });
  assert.equal(removed.once, 199 + 349);

  const switched = calculateWebsitePrice({ market: "DE", packageId: "business", supportPlan: "basis", selected: ["booking"] });
  assert.equal(switched.once, 549.79 + 349);

  const restoredInput = { market: "CH", packageId: "business-plus", supportPlan: "care", selected: ["extra-page", "ai-chatbot"], quantities: { "extra-page": 4 }, manageDomain: true };
  assert.deepEqual(calculateWebsitePrice(restoredInput), calculateWebsitePrice({ ...restoredInput, selected: [...restoredInput.selected] }));
});

test("preserves regional package floors, currencies and from-price markers", () => {
  assert.deepEqual(["DE", "AT", "CH", "LI", "INTL"].map((market) => currencyForMarket(market)), ["EUR", "EUR", "CHF", "CHF", "USD"]);
  assert.deepEqual(
    Object.fromEntries(["DE", "AT", "CH", "LI", "INTL"].map((market) => [market, {
      starter: websitePackagePrice(market, "starter"),
      business: websitePackagePrice(market, "business"),
      businessPlus: websitePackagePrice(market, "business-plus"),
    }])),
    {
      DE: { starter: 199, business: 549.79, businessPlus: 1079 },
      AT: { starter: 249.59, business: 649.59, businessPlus: 1140.59 },
      CH: { starter: 389.79, business: 689.89, businessPlus: 1180.95 },
      LI: { starter: 389.95, business: 689.95, businessPlus: 1180.95 },
      INTL: { starter: 289.99, business: 819.79, businessPlus: 1180.95 },
    },
  );
  assert.equal(websiteSupportPrice("DE", "care"), 99);
  assert.equal(websiteSupportPrice("DE", "care-plus"), 149);
  assert.equal(functionPrice("client-portal", "DE").fromOnce, true);
  assert.equal(functionPrice("ai-chatbot", "DE").fromMonthly, true);
  assert.equal(functionPrice("complex-shop", "DE").quoteOnly, true);
});

test("keeps critical mobile navigation, touch target and form zoom safeguards", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

  assert.ok(css.includes(".site-header .language-switch{display:flex;flex:0 0 auto;gap:2px;padding:0}"));
  assert.ok(css.includes(".site-header .language-switch a{min-width:24px;min-height:44px"));
  assert.ok(css.includes(".site-header .brand{min-width:44px;min-height:44px}"));
  assert.ok(css.includes(".website-builder .wizard-main :is(input,select,textarea){font-size:16px}"));
  assert.ok(css.includes(".footer-languages a{min-width:44px;min-height:44px"));
});

test("keeps primary visual assets lightweight and defers below-fold previews", async () => {
  const optimizedAssets = [
    "centofai-home-hero-copper-dark.webp",
    "centofai-home-hero-copper-light.webp",
    "centofai-workflow-hero-dark.webp",
    "centofai-workflow-hero-light.webp",
    "centofai-about-hero.webp",
    "centofai-products-hero.webp",
    "centofai-automation-hero.webp",
    "project-ai-tool-frameless-v2.webp",
    "project-website-frameless-v2.webp",
    "project-mobile-app-frameless-v2.webp",
    "centofai-monogram-light.webp",
    "centofai-monogram-dark.webp",
    "centofai-wordmark-light.png",
    "centofai-wordmark-dark.png",
    "dabtlist-dashboard.webp",
    "dabtlist-app-icon.webp",
    "dabtlist-mobile-dashboard.webp",
    "dabtlist-product-showcase.webp",
  ];
  for (const asset of optimizedAssets) {
    const file = await stat(new URL(`../public/${asset}`, import.meta.url));
    assert.ok(file.size < 200 * 1024, `${asset} is unexpectedly large: ${file.size} bytes`);
  }

  const home = await readFile(new URL("../app/components/home-experience.tsx", import.meta.url), "utf8");
  assert.ok(home.includes('className="studio-brain-art"'));
  const editorial = await readFile(new URL("../app/studio-editorial.css", import.meta.url), "utf8");
  assert.ok(editorial.includes('centofai-home-hero-copper-light.webp'));
  assert.ok(editorial.includes('centofai-home-hero-copper-dark.webp'));

  const cards = await readFile(new URL("../app/components/project-solution-cards.tsx", import.meta.url), "utf8");
  assert.ok(cards.includes('loading={priority ? "eager" : "lazy"}'));

  const brand = await readFile(new URL("../app/components/brand-logo.tsx", import.meta.url), "utf8");
  assert.ok(!brand.includes("centofai-monogram-light.png"));
  assert.ok(brand.includes('brand-monogram-art'));
  assert.ok(brand.includes('brand-wordmark-art'));
  assert.ok(!brand.includes('<img'), 'brand must not eagerly fetch hidden theme variants');

  const products = await readFile(new URL("../app/components/products-experience.tsx", import.meta.url), "utf8");
  assert.ok(products.includes('width="921" height="2048" loading="lazy" decoding="async"'));
});

test("presents DABTLIST bilingually with responsive product media", async () => {
  for (const [route, expectedPortfolio, expectedCta, expectedDomain, otherDomain] of [
    ["/de/produkte", "Produkte von CentofAi", "DABTLIST ansehen", "https://dabtlist.de", "https://dabtlist.com"],
    ["/en/products", "Products by CentofAi", "DABTLIST details", "https://dabtlist.com", "https://dabtlist.de"],
  ]) {
    const response = await fetchRoute(route);
    const html = await response.text();
    assert.equal(response.status, 200, route);
    assert.ok(html.includes(expectedPortfolio), route);
    assert.ok(html.includes(expectedCta), route);
    assert.ok(html.includes("Download"), route);
    assert.ok(html.includes(`href="${expectedDomain}"`), route);
    assert.ok(!html.includes(`href="${otherDomain}"`), route);
    assert.ok(html.includes('class="swipe-gallery swipe-products"'), route);
    assert.ok(html.includes('id="dabtlist-product"'), route);
    assert.ok(html.includes('dabtlist-product-showcase.webp'), route);
    assert.ok(html.includes('products/centoly-profiles.png'), route);
    assert.ok(!html.includes('device-monitor'), route);
    assert.ok(!html.includes('dabtlist-showcase-card'), route);
    assert.ok(!html.includes("website-bento-grid"), route);
    assert.ok(!html.includes("Websites, die mit CentofAi entstanden sind."), route);
    assert.ok(!html.includes("Zwei Produkte im Fokus"), route);
    assert.ok(html.includes('aria-roledescription="'), route);
  }
});

test("presents Centoly and Plalendo in both product overviews", async () => {
  for (const [route, cardLabel, plannerLabel, contactPath] of [
    ["/de/produkte", "Digitale Visitenkarte", "Dienstplanung und Arbeitszeit", "/de/kontakt"],
    ["/en/products", "Digital business card", "Shift planning and working time", "/en/contact"],
  ]) {
    const response = await fetchRoute(route);
    const html = await response.text();
    assert.equal(response.status, 200, route);
    assert.ok(html.includes('id="centoly-product"'), route);
    assert.ok(html.includes('id="plalendo-product"'), route);
    assert.ok(html.includes(cardLabel), route);
    assert.ok(html.includes(plannerLabel), route);
    assert.ok(html.includes(`${contactPath}?project=centoly#contact`), route);
    assert.ok(html.includes(`${contactPath}?project=plalendo#contact`), route);
  }
});

test("keeps navigation, pricing and project drafts usable when browser storage is blocked", async () => {
  const helper = await readFile(new URL("../app/components/browser-storage.ts", import.meta.url), "utf8");
  assert.ok(helper.includes("try { return storage(name)?.getItem(key) ?? null; } catch { return null; }"));
  assert.ok(helper.includes("try { storage(name)?.setItem(key, value); } catch"));
  assert.ok(helper.includes("try { storage(name)?.removeItem(key); } catch"));

  const guardedFiles = [
    "contact-experience.tsx",
    "legal-experience.tsx",
    "initial-consultation-experience.tsx",
    "about-experience.tsx",
    "website-pricing.tsx",
    "project-theme-toggle.tsx",
    "services-experience.tsx",
    "website-project-wizard.tsx",
    "home-experience.tsx",
    "ai-tool-project-wizard.tsx",
    "products-experience.tsx",
    "mobile-app-project-wizard.tsx",
    "country-pricing.ts",
  ];
  for (const file of guardedFiles) {
    const source = await readFile(new URL(`../app/components/${file}`, import.meta.url), "utf8");
    assert.ok(!/(?<!safe)(?:localStorage|sessionStorage)\.(?:getItem|setItem|removeItem)/.test(source), `${file} uses unguarded browser storage`);
  }
});

test("serves the site fonts locally without Google Fonts connections", async () => {
  const rootDocument = await readFile(new URL("../app/root-document.tsx", import.meta.url), "utf8");
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  const legal = await readFile(new URL("../app/components/legal-experience.tsx", import.meta.url), "utf8");
  const legacyAsset = await readFile(new URL("../public/assets/centofai.js", import.meta.url), "utf8");

  assert.ok(!rootDocument.includes("fonts.googleapis.com"));
  assert.ok(!rootDocument.includes("fonts.gstatic.com"));
  assert.ok(!legacyAsset.includes("fonts.googleapis.com"));
  assert.ok(css.includes('@import "@fontsource-variable/inter/wght.css"'));
  assert.ok(css.includes('@import "@fontsource-variable/sora/wght.css"'));
  assert.ok(css.includes('font-family:"Inter Variable"'));
  assert.ok(css.includes('font-family:"Sora Variable"'));
  assert.ok(legal.includes("keine Verbindung zu Google Fonts"));
  assert.ok(legal.includes("does not establish a connection to Google Fonts"));

  const response = await fetchRoute("/de");
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.ok(!html.includes("fonts.googleapis.com"));
  assert.ok(!html.includes("fonts.gstatic.com"));
});

test("uses dark mode by default while preserving an explicit light preference", async () => {
  const rootDocument = await readFile(new URL("../app/root-document.tsx", import.meta.url), "utf8");

  assert.ok(rootDocument.includes("s==='light'?'light':'dark'"));
  assert.ok(rootDocument.includes("dataset.theme='dark'"));
});

test("keeps keyboard navigation and dialog accessibility safeguards", async () => {
  for (const [path, label] of [["/de", "Hauptnavigation"], ["/en", "Main navigation"]]) {
    const response = await fetchRoute(path);
    const html = await response.text();
    assert.equal(response.status, 200, path);
    assert.ok(html.includes(`id="main-navigation"`), path);
    assert.ok(html.includes(`aria-label="${label}"`), path);
    assert.ok(html.includes('aria-controls="main-navigation"'), path);
    assert.ok(html.includes('aria-expanded="false"'), path);
  }

  const wizard = await readFile(new URL("../app/components/website-project-wizard.tsx", import.meta.url), "utf8");
  assert.ok(wizard.includes('aria-haspopup="dialog"'));
  assert.ok(wizard.includes('aria-describedby="mobile-price-sheet-summary"'));
  assert.ok(wizard.includes('event.key !== "Escape"'));
  assert.ok(wizard.includes("keepPriceSheetFocus"));
});

test("rejects unknown API routes without proxying back to the live site", async () => {
  const response = await worker.fetch(
    new Request("http://localhost/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: [] }),
    }),
    globalThis.__CLOUDFLARE_ENV__,
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: "api_route_not_found" });
});

test("adds baseline security headers to pages and API responses", async () => {
  for (const path of ["/de", "/robots.txt", "/api/not-a-route"]) {
    const response = await fetchRoute(path, path === "/robots.txt" ? "text/plain" : "text/html");
    assert.equal(response.headers.get("referrer-policy"), "strict-origin-when-cross-origin", path);
    assert.equal(response.headers.get("x-content-type-options"), "nosniff", path);
    assert.equal(response.headers.get("x-frame-options"), "SAMEORIGIN", path);
    assert.equal(response.headers.get("permissions-policy"), "camera=(), microphone=(), geolocation=(), browsing-topics=()", path);
  }
});

test("rejects oversized contact, draft and project requests before processing", async () => {
  const contact = await worker.fetch(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json", "content-length": String(65 * 1024) },
      body: JSON.stringify({ name: "Test", email: "test@example.com", nachricht: "A sufficiently long message." }),
    }),
    globalThis.__CLOUDFLARE_ENV__,
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(contact.status, 413);

  const draft = await worker.fetch(
    new Request("http://localhost/api/project-drafts", {
      method: "POST",
      headers: { "content-type": "application/json", "content-length": String(257 * 1024) },
      body: JSON.stringify({ category: "website", language: "en", data: {} }),
    }),
    globalThis.__CLOUDFLARE_ENV__,
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(draft.status, 413);

  const project = await worker.fetch(
    new Request("http://localhost/api/project-requests", {
      method: "POST",
      headers: { "content-type": "multipart/form-data; boundary=test", "content-length": String(25 * 1024 * 1024) },
      body: "--test--",
    }),
    globalThis.__CLOUDFLARE_ENV__,
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(project.status, 413);
});

test("renders German and English pages with server-side language and localized metadata", async () => {
  const cases = [
    ["/de", "de", "CentofAi", "https://centof.ai/de", "de_DE"],
    ["/en", "en", "CentofAi", "https://centof.ai/en", "en_US"],
  ];

  for (const [path, language, title, canonical, locale] of cases) {
    const response = await fetchRoute(path);
    const html = await response.text();
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    assert.match(html, new RegExp(`<html lang="${language}"`));
    assert.ok(html.includes(`<title>${title}</title>`));
    assert.ok(html.includes(`<link rel="canonical" href="${canonical}"`));
    assert.ok(html.includes(`<meta property="og:locale" content="${locale}"`));
    assert.ok(html.includes(`<meta property="og:image" content="https://centof.ai/og.png"`));
    assert.ok(html.includes("application/ld+json"));
    assert.ok(html.includes("https://centof.ai/#organization"));
    assert.ok(!html.includes('"@type":"Person"'));
    assert.ok(!html.includes('"founder"'));
    assert.ok(html.includes('"contentUrl":"https://centof.ai/centofai-browser-icon-blue-v2.png"'));
    assert.ok(html.includes('<meta name="googlebot" content="nosnippet"'));
    assert.ok(!html.includes('"disambiguatingDescription"'));
    assert.ok(html.includes('"@type":"OfferCatalog"'));
    assert.ok(html.includes('"@type":"WebPage"'));
    assert.match(html, /<link rel="icon" href="(?:https:\/\/centof\.ai)?\/centofai-browser-icon-blue-v2\.png"[^>]*sizes="512x512"[^>]*type="image\/png"/);
    assert.ok(!html.includes("[object Object]"), `invalid favicon URL: ${path}`);
    assert.match(html, /<link rel="shortcut icon" href="(?:https:\/\/centof\.ai)?\/centofai-browser-icon-blue-v2\.png"/);
  }
});

test("returns localized 404 pages for unknown German and English routes", async () => {
  const cases = [
    ["/de/diese-seite-gibt-es-nicht", "de", "Diese Seite gibt es leider nicht.", "Seite nicht gefunden — CentofAi", "/de"],
    ["/en/this-page-does-not-exist", "en", "This page does not exist.", "Page Not Found — CentofAi", "/en"],
  ];

  for (const [path, language, heading, title, homeHref] of cases) {
    const response = await fetchRoute(path);
    const html = await response.text();
    assert.equal(response.status, 404, path);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    assert.match(html, new RegExp(`<html lang="${language}"`));
    assert.ok(html.includes(`<title>${title}</title>`), path);
    assert.ok(html.includes(`<h1 id="not-found-title">${heading}</h1>`), path);
    assert.ok(anchorHrefs(html).includes(homeHref), `missing home link: ${path}`);
    assert.match(html, /<meta (?:content="noindex(?:, follow)?" name="robots"|name="robots" content="noindex(?:, follow)?")/);
  }
});

test("routes DACH visitors to German, international visitors to English and respects manual choice", async () => {
  const cases = [
    [{ "cf-ipcountry": "DE" }, "/de"],
    [{ "x-vercel-ip-country": "AT" }, "/de"],
    [{ "cloudfront-viewer-country": "CH" }, "/de"],
    [{ "x-country-code": "LI" }, "/de"],
    [{ "cf-ipcountry": "US", "accept-language": "de-DE,de;q=0.9" }, "/en"],
    [{ "accept-language": "de-CH,de;q=0.9,en;q=0.8" }, "/de"],
    [{ "accept-language": "fr-FR,fr;q=0.9,en;q=0.8" }, "/en"],
    [{ "cf-ipcountry": "US", cookie: "centof-language=de" }, "/de"],
    [{ "cf-ipcountry": "CH", cookie: "centof-language=en" }, "/en"],
  ];

  for (const [headers, expectedPath] of cases) {
    const response = await worker.fetch(
      new Request("http://localhost/", { headers: { accept: "text/html", ...headers } }),
      globalThis.__CLOUDFLARE_ENV__,
      { waitUntil() {}, passThroughOnException() {} },
    );
    assert.ok([307, 308].includes(response.status));
    assert.equal(new URL(response.headers.get("location"), "http://localhost").pathname, expectedPath);
  }
});

test("normalizes visitor country headers for regional website pricing", async () => {
  for (const [header, value, expected] of [
    ["cf-ipcountry", "ch", "CH"],
    ["x-vercel-ip-country", "at", "AT"],
    ["cloudfront-viewer-country", "li", "LI"],
    ["x-country-code", "de", "DE"],
    ["x-geo-country", "us", "US"],
  ]) {
    const response = await worker.fetch(
      new Request("http://localhost/api/visitor-country", { headers: { accept: "application/json", [header]: value } }),
      globalThis.__CLOUDFLARE_ENV__,
      { waitUntil() {}, passThroughOnException() {} },
    );
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { country: expected });
  }
});

test("presents CentofAi as a digital agency without a personal founder profile", async () => {
  const german = await fetchRoute("/de/entdecken");
  const germanHtml = await german.text();
  assert.equal(german.status, 200);
  assert.ok(germanHtml.includes("CentofAi ist eine Digitalagentur für die Entwicklung individueller Websites, mobiler Apps und KI-gestützter Tools."));
  assert.ok(germanHtml.includes("menschlicher Strategie, Verantwortung und konsequenter Qualitätskontrolle"));
  assert.ok(!germanHtml.includes("PD Dr. Omar Thaher"));
  assert.ok(!germanHtml.includes("Schweizer Startup"));
  assert.ok(!germanHtml.includes("Bluetooth-Stecker"));

  const english = await fetchRoute("/en/discover");
  const englishHtml = await english.text();
  assert.equal(english.status, 200);
  assert.ok(englishHtml.includes("CentofAi is a digital agency developing custom websites, mobile apps and AI-powered tools."));
  assert.ok(englishHtml.includes("human strategy, responsibility and rigorous quality control"));
});

test("renders reciprocal language alternates and x-default", async () => {
  const response = await fetchRoute("/en/services/websites");
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.ok(html.includes('<link rel="alternate" hrefLang="de" href="https://centof.ai/de/leistungen/websites"'));
  assert.ok(html.includes('<link rel="alternate" hrefLang="en" href="https://centof.ai/en/services/websites"'));
  assert.ok(html.includes('<link rel="alternate" hrefLang="x-default" href="https://centof.ai/"'));
  assert.ok(html.includes('\"@type\":\"Service\"'));
});

test("serves every indexed route with unique metadata and an exact canonical URL", async () => {
  for (const [language, routes] of Object.entries(indexedRoutes)) {
    const titles = new Set();
    for (const path of routes) {
      const response = await fetchRoute(path);
      const html = await response.text();
      assert.equal(response.status, 200, path);
      assert.match(html, new RegExp(`<html lang="${language}"`), path);
      const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
      const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
      assert.ok(title, `missing title: ${path}`);
      assert.ok(description, `missing description: ${path}`);
      assert.ok(!titles.has(title), `duplicate ${language} title: ${title}`);
      titles.add(title);
      assert.ok(html.includes(`<link rel="canonical" href="https://centof.ai${path}"`), `wrong canonical: ${path}`);
    }
  }
});

test("renders the premium website packages and transparent pricing promises", async () => {
  const response = await fetchRoute("/de/leistungen/websites");
  const html = await response.text();
  assert.equal(response.status, 200);
  for (const marker of ["Starter", "Business", "Business Plus", "Empfohlen", "Website planen &amp; Preis berechnen", "Technischer Betrieb", "Externe Kosten"]) {
    assert.ok(html.includes(marker), `missing pricing marker: ${marker}`);
  }
  assert.ok(html.includes("package=starter"));
  assert.ok(html.includes("package=business"));
  assert.ok(html.includes("package=business-plus"));

  const wizard = await readFile(new URL("../app/components/website-project-wizard.tsx", import.meta.url), "utf8");
  for (const marker of ["function-card-grid", "support-plan-grid", "sidebar-live-totals", "optionQuantities", "externalItems"]) {
    assert.ok(wizard.includes(marker), `missing configurator contract: ${marker}`);
  }
});

test("keeps every public page structurally complete with valid internal links and assets", async () => {
  // Centoly is served by the Worker from the existing static product site.
  const validPaths = new Set(["/", "/de/produkte/centoly", ...publicRoutes]);
  await assertBuiltAssetExists("/centoly/index.html", "/de/produkte/centoly");
  let checkedLinks = 0;
  let checkedAssets = 0;

  for (const path of publicRoutes) {
    const response = await fetchRoute(path);
    const html = await response.text();
    assert.equal(response.status, 200, path);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `expected one h1: ${path}`);
    assert.ok(!/\b(?:lorem ipsum|dummy text|YOUR-[A-Z0-9_-]+)\b/i.test(html), `placeholder content: ${path}`);

    for (const href of anchorHrefs(html)) {
      if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) continue;
      const target = new URL(href, "https://centof.ai");
      if (target.origin !== "https://centof.ai") continue;
      const targetPath = target.pathname.replace(/\/+$/, "") || "/";
      assert.ok(validPaths.has(targetPath), `broken internal link ${href} on ${path}`);
      checkedLinks += 1;
    }

    for (const src of htmlAttributeValues(html, "src")) {
      if (src.startsWith("data:")) continue;
      const target = new URL(src, "https://centof.ai");
      if (target.origin !== "https://centof.ai") continue;
      await assertBuiltAssetExists(target.pathname, path);
      checkedAssets += 1;
    }
  }

  assert.ok(checkedLinks > 250, `unexpectedly low internal link coverage: ${checkedLinks}`);
  assert.ok(checkedAssets > 30, `unexpectedly low asset coverage: ${checkedAssets}`);
});

test("keeps contact and project forms connected to validated API contracts", async () => {
  const contracts = [
    ["contact-form.tsx", ["/api/contact", 'name="name"', 'name="email"', 'name="projectType"', 'name="message"', 'name="website"', 'name="consent"']],
    ["initial-consultation-experience.tsx", ["/api/initial-consultation", 'name="name"', 'name="email"', 'name="projectType"', 'name="model"', 'name="description"', 'name="file"', 'name="consent"']],
    ["website-project-wizard.tsx", ["/api/project-drafts", "/api/project-requests", 'form.set("payload"', 'name="consent"']],
    ["mobile-app-project-wizard.tsx", ["/api/project-drafts", "/api/project-requests", 'form.set("payload"', 'name="consent"']],
    ["ai-tool-project-wizard.tsx", ["/api/project-drafts", "/api/project-requests", 'form.set("payload"', 'name="consent"']],
  ];

  for (const [file, markers] of contracts) {
    const source = await readFile(new URL(`../app/components/${file}`, import.meta.url), "utf8");
    for (const marker of markers) assert.ok(source.includes(marker), `${file} is missing ${marker}`);
  }

  const invalidContact = await worker.fetch(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: "A", email: "invalid", nachricht: "too short" }),
    }),
    globalThis.__CLOUDFLARE_ENV__,
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(invalidContact.status, 400);

  const consultationForm = new FormData();
  consultationForm.set("payload", JSON.stringify({ language: "de", name: "A", email: "invalid", consent: false }));
  const invalidConsultation = await worker.fetch(
    new Request("http://localhost/api/initial-consultation", { method: "POST", body: consultationForm }),
    globalThis.__CLOUDFLARE_ENV__,
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(invalidConsultation.status, 400);

  const unsupportedUpload = new FormData();
  unsupportedUpload.set("payload", JSON.stringify({ language: "en", name: "Test Person", email: "test@example.com", projectType: "app", model: "co-build", description: "A sufficiently detailed test idea description.", consent: true }));
  unsupportedUpload.set("file", new File(["test"], "unsafe.svg", { type: "image/svg+xml" }));
  const invalidUpload = await worker.fetch(
    new Request("http://localhost/api/initial-consultation", { method: "POST", body: unsupportedUpload }),
    globalThis.__CLOUDFLARE_ENV__,
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(invalidUpload.status, 400);
});

test("places the collaboration models inside the app and AI project flows", async () => {
  for (const homePath of ["/de", "/en"]) {
    const homeResponse = await fetchRoute(homePath);
    const homeHtml = await homeResponse.text();
    assert.equal(homeResponse.status, 200);
    assert.ok(!homeHtml.includes('class="partnership-section"'), `${homePath} still shows the collaboration models`);
  }

  for (const projectPath of ["/de/projekt-starten/mobile-app", "/de/projekt-starten/ki-tool", "/en/start-project/mobile-app", "/en/start-project/ai-tool"]) {
    const response = await fetchRoute(projectPath);
    const html = await response.text();
    assert.equal(response.status, 200);
    for (const model of ["full-ownership", "co-build", "idea-partner"]) assert.ok(html.includes(`${projectPath}?model=${model}`), `${projectPath} missing ${model} selection`);
    assert.ok(html.includes("Full Ownership"));
    assert.ok(html.includes("Co-Build Partnership"));
    assert.ok(html.includes("Idea Partner"));
    assert.ok(!/\b\d[\d.,]*\s*(?:€|CHF|USD|EUR)\b/.test(html), `${projectPath} shows a fixed model price`);

    const selectedResponse = await fetchRoute(`${projectPath}?model=co-build`);
    const selectedHtml = await selectedResponse.text();
    assert.equal(selectedResponse.status, 200);
    assert.ok(selectedHtml.includes('class="website-builder'), `${projectPath} does not continue into its configurator`);
    assert.ok(!selectedHtml.includes('class="partnership-section"'), `${projectPath} still shows the selector after model choice`);
  }

  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  for (const selector of [
    ':root[data-theme="light"] .project-model-shell .partnership-heading h1',
    ':root[data-theme="light"] .project-model-shell .partnership-card',
    ':root[data-theme="light"] .project-model-shell .partnership-card-block li',
  ]) assert.ok(css.includes(selector), `missing readable light-theme model style: ${selector}`);
});

test("keeps the new consultation form accessible in both languages", async () => {
  for (const path of ["/de/erstgespraech", "/en/initial-consultation"]) {
    const response = await fetchRoute(path);
    const html = await response.text();
    assert.equal(response.status, 200);
    for (const marker of [
      'id="consultation-name"',
      'id="consultation-email"',
      'id="consultation-project-type"',
      'id="consultation-description"',
      'id="consultation-file"',
      'aria-describedby="consultation-file-hint"',
      'id="consultation-consent"',
      'required=""',
    ]) assert.ok(html.includes(marker), `${path} missing ${marker}`);
    assert.ok(!html.includes('<label class="consultation-upload"'), `${path} nests the upload controls inside one label`);
  }
});

test("keeps consultation email input stable across browser input events", async () => {
  const source = await readFile(new URL("../app/components/initial-consultation-experience.tsx", import.meta.url), "utf8");
  for (const marker of [
    'id="consultation-email"',
    'type="email"',
    'inputMode="email"',
    'autoCapitalize="none"',
    'autoCorrect="off"',
    'spellCheck={false}',
    'onInput={(e) => update("email", e.currentTarget.value)}',
  ]) assert.ok(source.includes(marker), `consultation email input missing ${marker}`);
});

test("keeps collaboration and consultation layouts robust at 720, 430 and 390 pixels", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  for (const breakpoint of ["@media(max-width:720px)", "@media(max-width:430px)", "@media(max-width:390px)"]) {
    assert.ok(css.includes(breakpoint), `missing responsive acceptance breakpoint ${breakpoint}`);
  }
  for (const rule of [
    ".partnership-section,.consultation-main{width:calc(100% - 20px)}",
    ".consultation-upload label{min-width:0}",
    ".consultation-upload small{overflow-wrap:anywhere}",
    ".project-model-shell .partnership-heading h1{font-size:35px}",
  ]) assert.ok(css.includes(rule), `missing narrow-layout safeguard: ${rule}`);
});

test("indexes product overviews while keeping FahrtDoc detail pages out of search discovery", async () => {
  for (const path of productOverviewRoutes) {
    const response = await fetchRoute(path);
    const html = await response.text();
    assert.equal(response.status, 200);
    assert.ok(html.includes('<meta name="robots" content="index, follow"'), path);
    assert.ok(html.includes(`<link rel="canonical" href="https://centof.ai${path}"`), path);
    assert.ok(html.includes(path.startsWith("/de") ? "Produkte von CentofAi" : "Products by CentofAi"), path);
  }

  for (const path of productDetailRoutes) {
    const response = await fetchRoute(path);
    const html = await response.text();
    assert.equal(response.status, 200);
    assert.ok(html.includes('<meta name="robots" content="noindex, nofollow"'), path);
    assert.ok(!html.includes('\"@type\":\"SoftwareApplication\"'), path);
  }
});

test("keeps legal pages accessible but out of search results", async () => {
  for (const path of legalRoutes) {
    const response = await fetchRoute(path);
    const html = await response.text();
    assert.equal(response.status, 200, path);
    assert.ok(html.includes('<meta name="robots" content="noindex, follow"'), path);
    assert.ok(html.includes(`<link rel="canonical" href="https://centof.ai${path}"`), path);
  }
});

test("links each service directly to its matching project flow and uses its category image only in the service hero", async () => {
  const cases = [
    ["/de/leistungen/digitale-tools", "/de/projekt-starten/ki-tool", "/de/projekt-starten/ki-tool", "project-ai-tool-frameless-v2.webp"],
    ["/de/leistungen/websites", "/de/projekt-starten/website", "/de/projekt-starten/website", "project-website-frameless-v2.webp"],
    ["/de/leistungen/mobile-apps", "/de/projekt-starten/mobile-app", "/de/projekt-starten/mobile-app", "project-mobile-app-frameless-v2.webp"],
    ["/en/services/digital-tools", "/en/start-project/ai-tool", "/en/start-project/ai-tool", "project-ai-tool-frameless-v2.webp"],
    ["/en/services/websites", "/en/start-project/website", "/en/start-project/website", "project-website-frameless-v2.webp"],
    ["/en/services/mobile-apps", "/en/start-project/mobile-app", "/en/start-project/mobile-app", "project-mobile-app-frameless-v2.webp"],
  ];

  for (const [servicePath, directProjectPath, projectPath, image] of cases) {
    const serviceResponse = await fetchRoute(servicePath);
    const serviceHtml = await serviceResponse.text();
    assert.equal(serviceResponse.status, 200, servicePath);
    assert.ok(serviceHtml.includes(`href="${directProjectPath}"`), `missing direct project link: ${servicePath}`);
    assert.ok(serviceHtml.includes(`src="/${image}"`), `missing category image in service hero: ${servicePath}`);
    assert.ok(serviceHtml.includes("detail-reference-visual"), `missing category hero wrapper: ${servicePath}`);

    const projectResponse = await fetchRoute(projectPath);
    const projectHtml = await projectResponse.text();
    assert.equal(projectResponse.status, 200, projectPath);
    assert.ok(!projectHtml.includes(`src="/${image}"`), `unexpected category image in project flow: ${projectPath}`);
  }
});

test("serves crawl directives and a bilingual sitemap", async () => {
  const robotsResponse = await fetchRoute("/robots.txt", "text/plain");
  const robots = await robotsResponse.text();
  assert.equal(robotsResponse.status, 200);
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Disallow: \/api\//);
  assert.match(robots, /Sitemap: https:\/\/centof\.ai\/sitemap\.xml/);

  const sitemapResponse = await fetchRoute("/sitemap.xml", "application/xml");
  const sitemap = await sitemapResponse.text();
  assert.equal(sitemapResponse.status, 200);
  assert.match(sitemapResponse.headers.get("content-type") ?? "", /^application\/xml\b/i);
  assert.ok(sitemap.includes("<loc>https://centof.ai/de</loc>"));
  assert.ok(sitemap.includes("<loc>https://centof.ai/en</loc>"));
  assert.ok(sitemap.includes('hreflang="de"'));
  assert.ok(sitemap.includes('hreflang="en"'));
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.ok(sitemap.includes("<loc>https://centof.ai/de/produkte</loc>"));
  assert.ok(sitemap.includes("<loc>https://centof.ai/en/products</loc>"));
  assert.ok(!sitemap.includes("/produkte/fahrtdoc"));
  assert.ok(!sitemap.includes("/products/fahrtdoc"));
  assert.ok(!sitemap.includes("/impressum"));
  assert.ok(!sitemap.includes("/datenschutz"));
  assert.ok(!sitemap.includes("/legal-notice"));
  assert.ok(!sitemap.includes("/privacy"));
  const expectedLocations = [...indexedRoutes.de, ...indexedRoutes.en, "/de/produkte/centoly"].map((path) => `https://centof.ai${path}`).sort();
  assert.deepEqual(locations.sort(), expectedLocations);
  assert.equal(new Set(locations).size, expectedLocations.length);
  const modificationDates = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((match) => match[1]);
  assert.equal(modificationDates.length, expectedLocations.length);
  for (const entry of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const expectedDate = entry[1].includes("<loc>https://centof.ai/de/produkte/centoly</loc>")
      ? "2026-12-06T00:00:00.000Z" : "2026-09-16T00:00:00.000Z";
    assert.ok(entry[1].includes(`<lastmod>${expectedDate}</lastmod>`));
  }
});

async function postProject(payload) {
  const form = new FormData();
  form.set("payload", typeof payload === "string" ? payload : JSON.stringify(payload));
  return worker.fetch(
    new Request("http://localhost/api/project-requests", { method: "POST", body: form }),
    globalThis.__CLOUDFLARE_ENV__,
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("rejects malformed and incomplete project enquiries before storage", async () => {
  const malformed = await postProject("{not-json");
  assert.equal(malformed.status, 400);

  const base = {
    language: "en",
    consent: true,
    projectTitle: "A project",
    contactName: "Ada Lovelace",
    email: "ada@example.com",
    goal: "A clear and valid project description.",
  };

  const mobileWithoutContent = await postProject({ ...base, category: "mobile-app", selectedContent: [] });
  assert.equal(mobileWithoutContent.status, 400);

  const aiWithoutFunctions = await postProject({ ...base, category: "ai-tool", problem: base.goal, selectedFunctions: [], contentFormats: ["answers"] });
  assert.equal(aiWithoutFunctions.status, 400);

  const websiteWithoutDomainChoice = await postProject({
    ...base,
    category: "website",
    packageId: "website",
    packageName: "Website",
    packagePrice: "199 €",
    selectedContent: ["hero"],
  });
  assert.equal(websiteWithoutDomainChoice.status, 400);
});


test("keeps the animated hero, German introduction and existing discovery pages", async () => {
 for (const [home, discover, label] of [["/de", "/de/entdecken", "Mehr entdecken"], ["/en", "/en/discover", "Discover more"]]) {
  const html = await (await fetchRoute(home)).text();
  if (home === "/de") {
   assert.equal((html.match(/<section\b/g) ?? []).length, 3);
   assert.match(html, /<a(?=[^>]*href="\/de\/produkte")[^>]*>Unsere Tools<\/a>/);
   assert.match(html, /<a(?=[^>]*href="\/de\/kontakt")[^>]*>Ihre Idee besprechen<\/a>/);
   assert.match(html, /<a(?=[^>]*href="\/de\/projekt-starten")[^>]*>Projekt starten/);
   assert.ok(html.includes('id="mehr"'));
   assert.ok(html.includes('Starten Sie Ihr Projekt'));
   assert.ok(html.includes('<footer'));
  } else {
   assert.equal((html.match(/<section\b/g) ?? []).length, 3);
   assert.ok(html.includes('class="hs-stage"'));
   assert.ok(html.includes('Ideas and control stay with people.'));
   assert.ok(html.includes('Programming by AI.'));
   assert.ok(html.includes('href="/en/contact"'));
   assert.ok(html.includes('href="/en/products"'));
   assert.ok(html.includes('Learn more'));
   assert.ok(html.includes('<footer'));
   assert.ok(!html.includes('studio-brain-art'));

  }
  const response = await fetchRoute(discover);
  assert.equal(response.status, 200);
  const detail = await response.text();
  for(const id of ['services','products','process']) assert.ok(detail.includes(`id="${id}"`));
  assert.ok(detail.includes('swipe-products'));
 }
});

test("does not preload the retired brain hero, including blocked storage", async () => {
 const html = await (await fetchRoute('/en')).text();
 const script = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes("localStorage.getItem('centof-theme')"));
 assert.ok(script);
 for (const theme of ['dark','light',null,'blocked']) {
  const links=[];const document={documentElement:{dataset:{}},createElement:()=>({}),head:{appendChild:link=>links.push(link)}};
  runInNewContext(script,{document,location:{pathname:'/en'},localStorage:{getItem:()=>{if(theme==='blocked')throw Error('blocked');return theme;}}});
  assert.equal(links.length,0);
 }
});

test("uses globe language choices and removes decorative process numbering", async () => {
 for (const route of ['/de/arbeitsweise','/en/how-we-work']) {
  const html=await (await fetchRoute(route)).text();
  assert.ok(html.includes('class="language-menu"'));
  assert.ok(!html.includes('class="language-switch"'));
  assert.ok(html.includes('swipe-process'));
  assert.ok(!html.includes('module-number'));
  assert.ok(!/<span>0[1-8]<\/span>/.test(html));
  assert.ok(html.includes('Deutsch') && html.includes('English'));
 }
});


test("all six English entry pages use the approved design with working local destinations", async () => {
 const routes = ['/en', '/en/products', '/en/services', '/en/how-we-work', '/en/about', '/en/contact'];
 for (const route of routes) {
  const response = await fetchRoute(route);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.ok(html.includes(route === '/en' ? 'class="hs-stage"' : 'class="mo-stack"'), route);
  assert.ok(html.includes('<html lang="en"'), route);
  const section = route === '/en' ? html.split('<main')[1].split('</main>')[0] : html.split('<div class="mo">')[1].split('</main>')[0];
  assert.ok(!section.includes('Mehr erfahren'), route);
  assert.ok(!section.includes('Projekt starten'), route);
  const links = [...new Set([...section.matchAll(/href="(\/en[^"#?]*)/g)].map(m=>m[1]))];
  for (const href of links) assert.equal((await fetchRoute(href)).status,200,route+' → '+href);
 }
});

test("root redirects lead to the new design even with a saved English preference", async () => {
 for (const language of ['de', 'en']) {
  const response = await worker.fetch(new Request('http://localhost/', {headers:{accept:'text/html',cookie:'centof-language='+language}}), globalThis.__CLOUDFLARE_ENV__, {waitUntil(){},passThroughOnException(){}});
  const target = new URL(response.headers.get('location'),'http://localhost').pathname;
  assert.equal(target, '/'+language);
  const html = await (await fetchRoute(target)).text();
  assert.ok(html.includes('class="hs-stage"'));
  assert.ok(!html.includes('studio-brain-art'));
 }
});


test("shows all four localized card captions without changing the existing card structure", async () => {
 const captions = {
  de: ['Teilen Sie uns Ihre Idee mit.', 'Gemeinsam planen wir Ihre Lösung.', 'KI setzt den Plan in Code um.', 'Ihr Projekt wird geprüft und für die Anwendung freigegeben.'],
  en: ['Share your idea with us.', 'Together, we plan your solution.', 'AI turns the plan into code.', 'Your project is reviewed and approved for use.'],
 };
 for (const [language, sentences] of Object.entries(captions)) {
  const html = await (await fetchRoute('/'+language)).text();
  assert.equal((html.match(/class="hs-card-caption"/g) || []).length, 4);
  for (const sentence of sentences) assert.ok(html.includes('class="hs-card-caption">'+sentence+'</p>'));
  for (let i=1;i<=4;i++) assert.ok(html.includes('hs-slot hs-s'+i));
 }
 const css=await readFile(new URL('../app/home-showcase.css',import.meta.url),'utf8');
 assert.ok(css.includes('.hs .hs-card-caption'));
 assert.ok(css.includes('height:300px!important'));
 assert.ok(css.includes('width:175px;height:330px'));
});


test("learn more opens the full localized overview rather than the homepage service anchor", async () => {
 for (const [home, overview, label] of [['/de','/de/entdecken','Mehr erfahren'],['/en','/en/discover','Learn more']]) {
  const html=await (await fetchRoute(home)).text();
  const button=[...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].find(m=>m[1].includes('hs-button hs-soft'));
  assert.ok(button && button[1].includes('href="'+overview+'"') && button[2].includes(label));
  const response=await fetchRoute(overview);assert.equal(response.status,200);
  const body=await response.text();
  for(const id of ['services','products','process'])assert.ok(body.includes('id="'+id+'"'));
  assert.ok(html.includes('/centofai-apple-touch-blue-v2.png'));
  assert.ok(!html.includes('/centofai-favicon-copper.png'));
 }
 for(const [name,size] of [['centofai-browser-icon-blue-v2.png',512],['centofai-apple-touch-blue-v2.png',180]]){
  const bytes=await readFile(new URL('../public/'+name,import.meta.url));
  assert.equal(bytes.readUInt32BE(16),size);assert.equal(bytes.readUInt32BE(20),size);
 }
});
