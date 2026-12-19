export type PricingMarket = "DE" | "AT" | "CH" | "LI" | "INTL";
export type PricingCurrency = "EUR" | "CHF" | "USD";
export type WebsitePackageId = "starter" | "business" | "business-plus";
export type SupportPlanId = "basis" | "care" | "care-plus";
export type FeatureGroupId = "website" | "design" | "functions" | "communication" | "commerce" | "customer" | "ai" | "automation" | "marketing" | "operations";

export type FunctionPrice = {
  id: string;
  eur?: number;
  monthlyEur?: number;
  fromOnce?: boolean;
  fromMonthly?: boolean;
  included?: boolean;
  external?: boolean;
  quoteOnly?: boolean;
  quantity?: boolean;
  monthlyPerQuantity?: boolean;
};

export type WebsiteFeature = {
  group: FeatureGroupId;
  id: string;
  icon: string;
  title: readonly [string, string];
  description: readonly [string, string];
};

export const INCLUDED_FUNCTION_IDS = ["contact-form", "seo", "meta", "sitemap", "cookie"] as const;

export const MARKET_OPTIONS: Array<{ id: PricingMarket; de: string; en: string }> = [
  { id: "DE", de: "Deutschland", en: "Germany" },
  { id: "AT", de: "Österreich", en: "Austria" },
  { id: "CH", de: "Schweiz", en: "Switzerland" },
  { id: "LI", de: "Liechtenstein", en: "Liechtenstein" },
  { id: "INTL", de: "International", en: "International" },
];

export const WEBSITE_PACKAGE_IDS: readonly WebsitePackageId[] = ["starter", "business", "business-plus"];
export const SUPPORT_PLAN_IDS: readonly SupportPlanId[] = ["basis", "care", "care-plus"];

const WEBSITE_PACKAGE_PRICES: Record<PricingMarket, Record<WebsitePackageId, number>> = {
  DE: { starter: 199, business: 549.79, "business-plus": 1079 },
  AT: { starter: 249.59, business: 649.59, "business-plus": 1140.59 },
  CH: { starter: 389.79, business: 689.89, "business-plus": 1180.95 },
  LI: { starter: 389.95, business: 689.95, "business-plus": 1180.95 },
  INTL: { starter: 289.99, business: 819.79, "business-plus": 1180.95 },
};

export const WEBSITE_FEATURE_GROUPS: ReadonlyArray<{
  id: FeatureGroupId;
  icon: string;
  title: readonly [string, string];
  intro: readonly [string, string];
}> = [
  { id: "website", icon: "▦", title: ["Website & Seiten", "Website & pages"], intro: ["Bauen Sie die Grundlage Ihres digitalen Auftritts.", "Build the foundation of your digital presence."] },
  { id: "design", icon: "✦", title: ["Design & Inhalte", "Design & content"], intro: ["Machen Sie Ihre Marke sichtbar.", "Make your brand visible."] },
  { id: "functions", icon: "◇", title: ["Funktionen", "Functions"], intro: ["Erweitern Sie Ihre Website gezielt.", "Extend your website with purpose."] },
  { id: "communication", icon: "◌", title: ["Termine & Kommunikation", "Booking & communication"], intro: ["Machen Sie aus Besuchern echte Anfragen.", "Turn visitors into real enquiries."] },
  { id: "commerce", icon: "▣", title: ["Shop & Zahlungen", "Shop & payments"], intro: ["Verkaufen Sie Produkte und Leistungen direkt online.", "Sell products and services directly online."] },
  { id: "customer", icon: "◎", title: ["Kundenbereich", "Customer area"], intro: ["Schaffen Sie digitale Services für Ihre Kunden.", "Create digital services for your customers."] },
  { id: "ai", icon: "✧", title: ["KI-Funktionen", "AI functions"], intro: ["Nutzen Sie intelligente Funktionen für Kommunikation und Prozesse.", "Use intelligent functions for communication and processes."] },
  { id: "automation", icon: "⌘", title: ["Automatisierungen", "Automations"], intro: ["Reduzieren Sie manuelle Arbeit.", "Reduce manual work."] },
  { id: "marketing", icon: "↗", title: ["Marketing & SEO", "Marketing & SEO"], intro: ["Werden Sie gefunden.", "Get found."] },
  { id: "operations", icon: "◉", title: ["Betrieb & Betreuung", "Operations & care"], intro: ["Damit Ihre Website dauerhaft zuverlässig läuft.", "Keep your website reliable over time."] },
];

export const WEBSITE_FEATURES: readonly WebsiteFeature[] = [
  { group: "website", id: "extra-page", icon: "＋", title: ["Zusätzliche Standardseite", "Additional standard page"], description: ["Eine weitere klar strukturierte Inhaltsseite.", "One additional structured content page."] },
  { group: "website", id: "complex-service-page", icon: "▤", title: ["Komplexe Leistungs-Unterseite", "Complex service page"], description: ["Für umfangreiche Leistungen und Erklärungen.", "For detailed services and explanations."] },
  { group: "website", id: "blog-system", icon: "▥", title: ["Blog- / News-System", "Blog / news system"], description: ["Beiträge veröffentlichen und strukturiert darstellen.", "Publish and organise articles clearly."] },
  { group: "website", id: "cms", icon: "▧", title: ["CMS zur eigenen Bearbeitung", "CMS for self-editing"], description: ["Inhalte später selbst sicher pflegen.", "Maintain content yourself later."] },
  { group: "website", id: "portfolio", icon: "◇", title: ["Portfolio / Projekte", "Portfolio / projects"], description: ["Arbeiten und Referenzen hochwertig präsentieren.", "Present work and references professionally."] },
  { group: "website", id: "gallery", icon: "▦", title: ["Bildergalerie", "Image gallery"], description: ["Bilder in einer responsiven Galerie zeigen.", "Show imagery in a responsive gallery."] },
  { group: "website", id: "video", icon: "▶", title: ["Videoeinbindung", "Video integration"], description: ["Videos sauber und responsiv integrieren.", "Integrate videos cleanly and responsively."] },
  { group: "website", id: "downloads", icon: "⇩", title: ["Download- / PDF-Bereich", "Download / PDF area"], description: ["Dokumente übersichtlich bereitstellen.", "Provide documents in a clear area."] },
  { group: "website", id: "faq", icon: "?", title: ["FAQ-Bereich", "FAQ area"], description: ["Häufige Fragen verständlich beantworten.", "Answer common questions clearly."] },
  { group: "website", id: "team-section", icon: "♙", title: ["Team- / Mitarbeiterbereich", "Team area"], description: ["Menschen und Kompetenzen vorstellen.", "Present people and expertise."] },
  { group: "website", id: "testimonials", icon: "☆", title: ["Referenzen / Testimonials", "References / testimonials"], description: ["Echte Referenzen überzeugend einbinden.", "Integrate genuine references convincingly."] },
  { group: "website", id: "multilingual", icon: "◎", title: ["Zweite Sprache", "Second language"], description: ["Eine vollständige zweite Sprachversion.", "A complete second-language version."] },
  { group: "website", id: "more-languages", icon: "＋", title: ["Weitere Sprache", "Additional language"], description: ["Preis je weiterer Sprachversion inklusive Pflege.", "Price per additional language including care."] },

  { group: "design", id: "customer-copy", icon: "✓", title: ["Fertige Kundentexte übernehmen", "Use supplied customer copy"], description: ["Gelieferte Texte sauber integrieren.", "Integrate supplied copy cleanly."] },
  { group: "design", id: "ai-copy-optimisation", icon: "✦", title: ["KI-Textoptimierung bis 5 Seiten", "AI copy optimisation up to 5 pages"], description: ["Klarer, präziser und webgerecht formuliert.", "Clearer, sharper and written for the web."] },
  { group: "design", id: "ai-copywriting", icon: "✧", title: ["KI-Texterstellung bis 5 Seiten", "AI copywriting up to 5 pages"], description: ["Inklusive menschlicher Qualitätsprüfung.", "Including human quality review."] },
  { group: "design", id: "expert-copy", icon: "▤", title: ["Umfangreiche Fachtexte / Recherche", "Specialist copy / research"], description: ["Für erklärungsbedürftige Fachthemen.", "For topics requiring specialist explanation."] },
  { group: "design", id: "image-optimisation", icon: "◫", title: ["Kundenbilder optimieren", "Optimise customer images"], description: ["Format, Ausschnitt und Web-Performance verbessern.", "Improve format, crop and web performance."] },
  { group: "design", id: "ai-image-pack", icon: "▧", title: ["KI-Bildpaket bis ca. 6 Bilder", "AI image package, up to 6 images"], description: ["Stimmige Bildwelt für Ihre Website.", "A coherent visual language for your website."] },
  { group: "design", id: "custom-design", icon: "✦", title: ["Individuelles Design", "Custom design"], description: ["Eigenständige Gestaltung passend zu Ihrer Marke.", "Distinctive design aligned with your brand."] },
  { group: "design", id: "corporate-design", icon: "◇", title: ["Corporate Design übernehmen", "Apply existing corporate design"], description: ["Ihre vorhandene Gestaltung konsistent übertragen.", "Apply your existing design consistently."] },
  { group: "design", id: "logo-optimisation", icon: "◉", title: ["Einfache Logo-Optimierung", "Basic logo optimisation"], description: ["Bestehendes Logo digital verfeinern.", "Refine an existing logo for digital use."] },
  { group: "design", id: "brand-development", icon: "✺", title: ["Vollständige Markenentwicklung", "Complete brand development"], description: ["Strategie, Identität und Anwendungssystem.", "Strategy, identity and application system."] },

  { group: "functions", id: "contact-form", icon: "✉", title: ["Kontaktformular", "Contact form"], description: ["Sichere grundlegende Kontaktmöglichkeit.", "A secure essential contact option."] },
  { group: "functions", id: "cookie", icon: "◇", title: ["Datenschutz-Grundeinrichtung", "Privacy foundation"], description: ["Technische Datenschutz-Grundlage im Paket.", "Technical privacy foundation in the package."] },
  { group: "functions", id: "maps", icon: "⌖", title: ["Karten- / Standortintegration", "Map / location integration"], description: ["Standort verständlich und responsiv darstellen.", "Present a location clearly and responsively."] },
  { group: "functions", id: "search", icon: "⌕", title: ["Website-Suche", "Website search"], description: ["Inhalte schneller auffindbar machen.", "Make content easier to find."] },
  { group: "functions", id: "calculator", icon: "⌁", title: ["Individueller Rechner", "Custom calculator"], description: ["Spezielle Berechnungslogik für Ihre Nutzer.", "Custom calculation logic for your users."] },
  { group: "functions", id: "advanced-animation", icon: "✦", title: ["Erweiterte Interaktionen", "Advanced interactions"], description: ["Gezielte Animationen und Mikrointeraktionen.", "Purposeful animation and micro-interactions."] },

  { group: "communication", id: "callback", icon: "↗", title: ["Komplexes Anfrageformular", "Complex enquiry form"], description: ["Mehr Angaben strukturiert erfassen.", "Capture more detailed information clearly."] },
  { group: "communication", id: "special-forms", icon: "▤", title: ["Mehrstufiges Formular", "Multi-step form"], description: ["Längere Anfragen verständlich führen.", "Guide users through longer enquiries."] },
  { group: "communication", id: "file-upload", icon: "⇧", title: ["Datei- / Dokumentupload", "File / document upload"], description: ["Unterlagen sicher mit einer Anfrage senden.", "Send documents securely with an enquiry."] },
  { group: "communication", id: "confirmation-email", icon: "✓", title: ["Automatische Bestätigungs-E-Mail", "Automatic confirmation email"], description: ["Direkte Bestätigung nach dem Absenden.", "Immediate confirmation after submission."] },
  { group: "communication", id: "live-chat", icon: "◌", title: ["WhatsApp- / Telefonintegration", "WhatsApp / phone integration"], description: ["Direkte Kontaktwege sichtbar verbinden.", "Connect direct contact options visibly."] },
  { group: "communication", id: "newsletter", icon: "✉", title: ["Newsletter-Anmeldung", "Newsletter sign-up"], description: ["Interessenten datenschutzorientiert gewinnen.", "Gain subscribers with privacy in mind."] },
  { group: "communication", id: "email-service", icon: "⌘", title: ["Externer E-Mail-Dienst", "External email service"], description: ["Laufende Anbindung zuzüglich Fremdkosten.", "Ongoing integration plus third-party costs."] },
  { group: "communication", id: "crm", icon: "▥", title: ["CRM-Integration", "CRM integration"], description: ["Anfragen strukturiert an Ihr CRM übergeben.", "Pass enquiries into your CRM clearly."] },
  { group: "communication", id: "external-booking", icon: "↗", title: ["Externe Buchung verlinken", "Link external booking"], description: ["Zu einem vorhandenen Buchungssystem führen.", "Direct users to an existing booking system."] },
  { group: "communication", id: "events", icon: "▦", title: ["Integrierter Kalender", "Integrated calendar"], description: ["Termine direkt auf der Website darstellen.", "Display appointments directly on the website."] },
  { group: "communication", id: "booking", icon: "◉", title: ["Terminbuchung mit E-Mails", "Booking with automated emails"], description: ["Buchungsablauf inklusive Bestätigungen.", "Booking flow including confirmations."] },
  { group: "communication", id: "custom-booking", icon: "✦", title: ["Individuelle Buchungslogik", "Custom booking logic"], description: ["Für besondere Regeln, Ressourcen und Abläufe.", "For custom rules, resources and workflows."] },

  { group: "commerce", id: "payment-link", icon: "↗", title: ["Payment-Link", "Payment link"], description: ["Einfacher direkter Bezahlweg.", "A simple direct payment route."] },
  { group: "commerce", id: "payment", icon: "▱", title: ["Stripe Checkout", "Stripe Checkout"], description: ["Sicherer Checkout; Gebühren separat.", "Secure checkout; fees charged separately."] },
  { group: "commerce", id: "shop", icon: "▢", title: ["Einfacher Shop", "Simple shop"], description: ["Produkte oder Leistungen online verkaufen.", "Sell products or services online."] },
  { group: "commerce", id: "shop-variants", icon: "▤", title: ["Shop mit Varianten / Kategorien", "Shop with variants / categories"], description: ["Für ein umfangreicheres Sortiment.", "For a broader product range."] },
  { group: "commerce", id: "complex-shop", icon: "✦", title: ["Komplexer Shop", "Complex shop"], description: ["Individuelle Commerce-Prozesse nach Prüfung.", "Custom commerce processes after review."] },
  { group: "commerce", id: "discounts", icon: "%", title: ["Gutscheine / Rabattlogik", "Vouchers / discount logic"], description: ["Flexible Kampagnen und Gutscheine.", "Flexible campaigns and vouchers."] },
  { group: "commerce", id: "cart", icon: "◎", title: ["Kundenkonto für Shop", "Shop customer account"], description: ["Bestellungen und Kontodaten geschützt verwalten.", "Manage orders and account data securely."] },
  { group: "commerce", id: "order-email", icon: "✉", title: ["Bestell- / E-Mail-Automation", "Order / email automation"], description: ["Status- und Bestellnachrichten automatisieren.", "Automate order and status messages."] },

  { group: "customer", id: "login", icon: "◇", title: ["Einfacher Login", "Simple login"], description: ["Geschützte Zugänge für Nutzer.", "Protected access for users."] },
  { group: "customer", id: "registration", icon: "＋", title: ["Registrierung + Passwort-Reset", "Registration + password reset"], description: ["Vollständiger Einstieg für Nutzerkonten.", "Complete onboarding for user accounts."] },
  { group: "customer", id: "members", icon: "♙", title: ["Mitgliederbereich", "Members area"], description: ["Geschützte Inhalte und digitale Angebote.", "Protected content and digital services."] },
  { group: "customer", id: "roles", icon: "◎", title: ["Rollen und Berechtigungen", "Roles and permissions"], description: ["Unterschiedliche Zugriffe klar steuern.", "Control different access levels clearly."] },
  { group: "customer", id: "client-portal", icon: "▣", title: ["Kundenportal", "Customer portal"], description: ["Individueller Servicebereich für Kunden.", "A dedicated service area for customers."] },
  { group: "customer", id: "dashboard", icon: "▥", title: ["Dashboard", "Dashboard"], description: ["Daten und Kennzahlen verständlich bündeln.", "Bring data and metrics together clearly."] },
  { group: "customer", id: "database", icon: "▦", title: ["Datenbankintegration", "Database integration"], description: ["Strukturierte Daten sicher anbinden.", "Connect structured data securely."] },
  { group: "customer", id: "custom-backend", icon: "⌘", title: ["Individuelles Backend", "Custom backend"], description: ["Maßgeschneiderte Verwaltungslogik.", "Custom administration logic."] },

  { group: "ai", id: "faq-chatbot", icon: "?", title: ["Einfacher FAQ-Chatbot", "Simple FAQ chatbot"], description: ["Antwortet auf definierte Standardfragen.", "Answers defined common questions."] },
  { group: "ai", id: "ai-chatbot", icon: "✦", title: ["KI-Chatbot", "AI chatbot"], description: ["Intelligente Unterstützung für Besucher und Kunden.", "Intelligent support for visitors and customers."] },
  { group: "ai", id: "knowledge-chatbot", icon: "▤", title: ["Chatbot mit Wissensbasis", "Chatbot with knowledge base"], description: ["Antworten auf Basis eigener Dokumente.", "Answers based on your own documents."] },
  { group: "ai", id: "ai-lead", icon: "↗", title: ["KI-Leadqualifizierung", "AI lead qualification"], description: ["Anfragen intelligent vorstrukturieren.", "Intelligently pre-qualify enquiries."] },
  { group: "ai", id: "smart-search", icon: "⌕", title: ["Intelligente Website-Suche", "Intelligent website search"], description: ["Versteht Inhalte und Suchabsichten besser.", "Better understands content and search intent."] },
  { group: "ai", id: "ai-assistant", icon: "◌", title: ["KI-Assistent", "AI assistant"], description: ["Unterstützt individuelle Aufgaben und Abläufe.", "Supports custom tasks and workflows."] },
  { group: "ai", id: "document-ai", icon: "▧", title: ["KI-Dokumentanalyse", "AI document analysis"], description: ["Dokumente strukturiert auswerten.", "Analyse documents in a structured way."] },
  { group: "ai", id: "ai-workflow", icon: "⌘", title: ["Komplexer KI-Workflow", "Complex AI workflow"], description: ["Mehrstufige intelligente Prozessautomatisierung.", "Multi-step intelligent process automation."] },

  { group: "automation", id: "webhook", icon: "↗", title: ["Einfacher Webhook", "Simple webhook"], description: ["Ein Ereignis sicher an einen Dienst übergeben.", "Pass one event securely to another service."] },
  { group: "automation", id: "email-automation", icon: "✉", title: ["E-Mail-Automation", "Email automation"], description: ["Wiederkehrende E-Mail-Abläufe automatisieren.", "Automate recurring email workflows."] },
  { group: "automation", id: "form-crm", icon: "◇", title: ["Formular → CRM", "Form → CRM"], description: ["Neue Anfragen direkt strukturiert übertragen.", "Transfer new enquiries directly."] },
  { group: "automation", id: "api", icon: "⌘", title: ["Mehrere Systeme verbinden", "Connect multiple systems"], description: ["Daten zwischen vorhandenen Diensten austauschen.", "Exchange data between existing services."] },
  { group: "automation", id: "workflow", icon: "✦", title: ["Individueller Workflow", "Custom workflow"], description: ["Manuelle Prozessschritte gezielt reduzieren.", "Reduce manual process steps."] },
  { group: "automation", id: "automation-operations", icon: "◉", title: ["Laufender Automationsbetrieb", "Ongoing automation operations"], description: ["Überwachung und Pflege im definierten Umfang.", "Monitoring and care within the agreed scope."] },

  { group: "marketing", id: "seo", icon: "✓", title: ["Basis-SEO", "SEO foundation"], description: ["Technische Grundlage für Sichtbarkeit.", "Technical foundation for visibility."] },
  { group: "marketing", id: "meta", icon: "✓", title: ["Meta-Grundstruktur", "Metadata foundation"], description: ["Saubere Titel und Beschreibungen.", "Clean titles and descriptions."] },
  { group: "marketing", id: "sitemap", icon: "✓", title: ["Sitemap / robots", "Sitemap / robots"], description: ["Suchmaschinen technisch klar führen.", "Guide search engines clearly."] },
  { group: "marketing", id: "structured-data", icon: "◇", title: ["Strukturierte Daten", "Structured data"], description: ["Inhalte für Suchmaschinen auszeichnen.", "Describe content for search engines."] },
  { group: "marketing", id: "search-console", icon: "⌕", title: ["Google Search Console", "Google Search Console"], description: ["Einrichtung und technische Grundprüfung.", "Setup and technical foundation check."] },
  { group: "marketing", id: "analytics", icon: "▥", title: ["Analytics-Einrichtung", "Analytics setup"], description: ["Datenschutzorientierte Erfolgsmessung.", "Privacy-conscious performance measurement."] },
  { group: "marketing", id: "local-seo", icon: "⌖", title: ["Local-SEO-Grundeinrichtung", "Local SEO foundation"], description: ["Lokale Auffindbarkeit gezielt stärken.", "Strengthen local discoverability."] },
  { group: "marketing", id: "technical-seo", icon: "◎", title: ["Technische SEO-Prüfung", "Technical SEO review"], description: ["Struktur, Leistung und Indexierung prüfen.", "Review structure, performance and indexing."] },
  { group: "marketing", id: "seo-basic", icon: "↗", title: ["Laufende SEO Basic", "Ongoing SEO Basic"], description: ["Regelmäßige grundlegende SEO-Betreuung.", "Regular essential SEO support."] },
  { group: "marketing", id: "seo-growth", icon: "✦", title: ["SEO Growth", "SEO Growth"], description: ["Erweiterte laufende Optimierung.", "Extended ongoing optimisation."] },
];

export const FUNCTION_DEPENDENCIES: Record<string, string[]> = {
  registration: ["login"], members: ["login"], roles: ["login"],
  "client-portal": ["login", "database"], dashboard: ["login", "database"],
};

export const WEBSITE_FUNCTION_PRICES: Record<string, FunctionPrice> = {
  "contact-form": { id: "contact-form", included: true }, seo: { id: "seo", included: true }, meta: { id: "meta", included: true }, sitemap: { id: "sitemap", included: true }, cookie: { id: "cookie", included: true }, "customer-copy": { id: "customer-copy", included: true },
  "extra-page": { id: "extra-page", eur: 89, quantity: true }, "complex-service-page": { id: "complex-service-page", eur: 129, quantity: true }, "blog-system": { id: "blog-system", eur: 249 }, cms: { id: "cms", eur: 249 }, portfolio: { id: "portfolio", eur: 149 }, gallery: { id: "gallery", eur: 99 }, video: { id: "video", eur: 79 }, downloads: { id: "downloads", eur: 79 }, faq: { id: "faq", eur: 69 }, "team-section": { id: "team-section", eur: 99 }, testimonials: { id: "testimonials", eur: 79 }, multilingual: { id: "multilingual", eur: 199 }, "more-languages": { id: "more-languages", eur: 149, monthlyEur: 19, quantity: true, monthlyPerQuantity: true },
  "ai-copy-optimisation": { id: "ai-copy-optimisation", eur: 99 }, "ai-copywriting": { id: "ai-copywriting", eur: 199 }, "expert-copy": { id: "expert-copy", eur: 299, fromOnce: true }, "image-optimisation": { id: "image-optimisation", eur: 79 }, "ai-image-pack": { id: "ai-image-pack", eur: 149 }, "custom-design": { id: "custom-design", eur: 249 }, "corporate-design": { id: "corporate-design", eur: 149 }, "logo-optimisation": { id: "logo-optimisation", eur: 149 }, "brand-development": { id: "brand-development", eur: 590, fromOnce: true },
  maps: { id: "maps", eur: 79, external: true }, search: { id: "search", eur: 299 }, calculator: { id: "calculator", eur: 690, fromOnce: true }, "advanced-animation": { id: "advanced-animation", eur: 299, fromOnce: true },
  callback: { id: "callback", eur: 149 }, "special-forms": { id: "special-forms", eur: 249 }, "file-upload": { id: "file-upload", eur: 199 }, "confirmation-email": { id: "confirmation-email", eur: 79 }, "live-chat": { id: "live-chat", eur: 49, external: true }, newsletter: { id: "newsletter", eur: 129, external: true }, "email-service": { id: "email-service", monthlyEur: 10, fromMonthly: true, external: true }, crm: { id: "crm", eur: 349, monthlyEur: 19, fromOnce: true, fromMonthly: true, external: true }, "external-booking": { id: "external-booking", eur: 49, external: true }, events: { id: "events", eur: 249 }, booking: { id: "booking", eur: 349 }, "custom-booking": { id: "custom-booking", eur: 590, monthlyEur: 29, fromOnce: true, fromMonthly: true, external: true },
  "payment-link": { id: "payment-link", eur: 149, external: true }, payment: { id: "payment", eur: 399, external: true }, shop: { id: "shop", eur: 790, monthlyEur: 49, fromOnce: true, fromMonthly: true, external: true }, "shop-variants": { id: "shop-variants", eur: 1290, monthlyEur: 49, fromOnce: true, fromMonthly: true, external: true }, "complex-shop": { id: "complex-shop", quoteOnly: true, external: true }, discounts: { id: "discounts", eur: 149 }, cart: { id: "cart", eur: 490 }, "order-email": { id: "order-email", eur: 249 },
  login: { id: "login", eur: 490, fromOnce: true }, registration: { id: "registration", eur: 690, fromOnce: true }, members: { id: "members", eur: 790, fromOnce: true }, roles: { id: "roles", eur: 390 }, "client-portal": { id: "client-portal", eur: 1290, monthlyEur: 39, fromOnce: true, fromMonthly: true }, dashboard: { id: "dashboard", eur: 990, monthlyEur: 39, fromOnce: true, fromMonthly: true }, database: { id: "database", eur: 490, monthlyEur: 39, fromOnce: true, fromMonthly: true }, "custom-backend": { id: "custom-backend", monthlyEur: 39, fromMonthly: true, quoteOnly: true },
  "faq-chatbot": { id: "faq-chatbot", eur: 299, monthlyEur: 49, fromOnce: true, fromMonthly: true, external: true }, "ai-chatbot": { id: "ai-chatbot", eur: 490, monthlyEur: 49, fromOnce: true, fromMonthly: true, external: true }, "knowledge-chatbot": { id: "knowledge-chatbot", eur: 790, monthlyEur: 99, fromOnce: true, fromMonthly: true, external: true }, "ai-lead": { id: "ai-lead", eur: 590, monthlyEur: 49, fromOnce: true, fromMonthly: true, external: true }, "smart-search": { id: "smart-search", eur: 790, monthlyEur: 49, fromOnce: true, fromMonthly: true, external: true }, "ai-assistant": { id: "ai-assistant", eur: 990, monthlyEur: 99, fromOnce: true, fromMonthly: true, external: true }, "document-ai": { id: "document-ai", eur: 1290, monthlyEur: 149, fromOnce: true, fromMonthly: true, external: true }, "ai-workflow": { id: "ai-workflow", eur: 1490, monthlyEur: 149, fromOnce: true, fromMonthly: true, external: true },
  webhook: { id: "webhook", eur: 199 }, "email-automation": { id: "email-automation", eur: 249, external: true }, "form-crm": { id: "form-crm", eur: 349, fromOnce: true, external: true }, api: { id: "api", eur: 590, fromOnce: true, external: true }, workflow: { id: "workflow", eur: 790, fromOnce: true, external: true }, "automation-operations": { id: "automation-operations", monthlyEur: 29, fromMonthly: true, external: true },
  "structured-data": { id: "structured-data", eur: 99 }, "search-console": { id: "search-console", eur: 99 }, analytics: { id: "analytics", eur: 99, external: true }, "local-seo": { id: "local-seo", eur: 199 }, "technical-seo": { id: "technical-seo", eur: 199 }, "seo-basic": { id: "seo-basic", monthlyEur: 199, fromMonthly: true }, "seo-growth": { id: "seo-growth", monthlyEur: 399, fromMonthly: true },
  social: { id: "social", eur: 49 }, popup: { id: "popup", eur: 199 }, "lead-form": { id: "lead-form", eur: 149 },
};

const USD_PRICES: Record<number, number> = { 10: 12, 19: 23, 29: 35, 39: 47, 49: 59, 59: 71, 69: 83, 79: 95, 89: 107, 99: 119, 129: 155, 149: 179, 199: 239, 249: 299, 299: 359, 349: 419, 390: 469, 399: 479, 490: 589, 590: 709, 690: 829, 790: 949, 990: 1189, 1090: 1309, 1290: 1549, 1490: 1789 };

export function marketFromCountry(country: string | null, language: "de" | "en"): PricingMarket {
  if (country === "DE" || country === "AT" || country === "CH" || country === "LI") return country;
  return country ? "INTL" : language === "de" ? "DE" : "INTL";
}

export function currencyForMarket(market: PricingMarket): PricingCurrency {
  return market === "CH" || market === "LI" ? "CHF" : market === "INTL" ? "USD" : "EUR";
}

export function websiteBasePrice(market: PricingMarket) {
  return WEBSITE_PACKAGE_PRICES[market].starter;
}

export function websitePackagePrice(market: PricingMarket, packageId: string) {
  const normalizedPackageId: WebsitePackageId = packageId === "business" || packageId === "business-plus" ? packageId : "starter";
  return WEBSITE_PACKAGE_PRICES[market][normalizedPackageId];
}

export function websiteMonthlyBasePrice(market: PricingMarket) {
  return market === "DE" ? 50 : market === "AT" ? 79 : market === "CH" ? 94.95 : market === "LI" ? 89.79 : 99.59;
}

export function websiteSupportPrice(market: PricingMarket, supportPlan: string) {
  const basis = websiteMonthlyBasePrice(market);
  if (supportPlan === "care") return Math.round((basis + (market === "DE" ? 49 : 40)) * 100) / 100;
  if (supportPlan === "care-plus") return Math.round((basis + (market === "DE" ? 99 : 90)) * 100) / 100;
  return basis;
}

export function domainYearlyPrice(market: PricingMarket) {
  return market === "DE" || market === "AT" ? 70 : market === "CH" || market === "LI" ? 90 : 95;
}

export function convertEuroPrice(value: number, market: PricingMarket) {
  if (market === "INTL") return USD_PRICES[value] ?? Math.round(value * 1.2);
  return value;
}

export function formatMarketMoney(value: number, market: PricingMarket) {
  const currency = currencyForMarket(market);
  const hasDecimals = !Number.isInteger(value);
  const options = { minimumFractionDigits: hasDecimals ? 2 : 0, maximumFractionDigits: hasDecimals ? 2 : 0 };
  if (currency === "CHF") return `${value.toLocaleString("de-CH", options)} CHF`;
  return new Intl.NumberFormat(currency === "USD" ? "en-US" : "de-DE", { style: "currency", currency, ...options }).format(value);
}

export function functionPrice(id: string, market: PricingMarket, quantity = 1) {
  const config = WEBSITE_FUNCTION_PRICES[id];
  if (!config) return { once: 0, monthly: 0, included: false, external: false, fromOnce: false, fromMonthly: false, quoteOnly: false, quantity: 1 };
  const safeQuantity = config.quantity ? Math.max(1, Math.min(20, Math.floor(quantity) || 1)) : 1;
  return {
    once: convertEuroPrice(config.eur || 0, market) * safeQuantity,
    monthly: convertEuroPrice(config.monthlyEur || 0, market) * (config.monthlyPerQuantity ? safeQuantity : 1),
    included: Boolean(config.included), external: Boolean(config.external), fromOnce: Boolean(config.fromOnce), fromMonthly: Boolean(config.fromMonthly), quoteOnly: Boolean(config.quoteOnly), quantity: safeQuantity,
  };
}

export function calculateWebsitePrice(input: {
  market: PricingMarket;
  packageId?: string;
  supportPlan?: string;
  selected: string[];
  quantities?: Record<string, number>;
  additionalLanguageCount?: number;
  manageDomain?: boolean;
}) {
  const unique = [...new Set([...INCLUDED_FUNCTION_IDS, ...input.selected])];
  const items = unique.map((id) => ({ id, ...functionPrice(id, input.market, input.quantities?.[id] ?? (id === "more-languages" ? input.additionalLanguageCount : 1) ?? 1) }));
  const base = websitePackagePrice(input.market, input.packageId || "starter");
  const monthlyBase = websiteSupportPrice(input.market, input.supportPlan || "basis");
  const once = base + items.reduce((sum, item) => sum + (item.included ? 0 : item.once), 0);
  const monthly = monthlyBase + items.reduce((sum, item) => sum + (item.included ? 0 : item.monthly), 0);
  const yearly = input.manageDomain ? domainYearlyPrice(input.market) : 0;
  const externalItems = items.filter((item) => !item.included && item.external);
  return { base, monthlyBase, items, once, monthly, yearly, externalItems, requiresQuote: items.some((item) => item.quoteOnly) };
}
