import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import type { ReactNode } from "react";
import HomeExperience, { type Language } from "../../../components/home-experience";
import ServicesExperience, { type ServicesView } from "../../../components/services-experience";
import ProcessExperience from "../../../components/process-experience";
import ProductsExperience, { type ProductsView } from "../../../components/products-experience";
import AboutExperience from "../../../components/about-experience";
import ContactExperience from "../../../components/contact-experience";
import InitialConsultationExperience from "../../../components/initial-consultation-experience";
import ProjectBuilderExperience, { type ProjectBuilderView } from "../../../components/project-builder-experience";
import LegalExperience, { type LegalView } from "../../../components/legal-experience";
import { preferredLanguage } from "../../../language";
import { createPageMetadata, pageStructuredData } from "../../../seo";
import type { CollaborationModel } from "../../../components/partnership-models";

type PageProps = { params: Promise<{ language: string; path?: string[] }>; searchParams: Promise<{ model?: string | string[] }> };

const serviceRoutes: Record<Language, Record<string, ServicesView>> = {
  de: { leistungen: "overview", "leistungen/digitale-tools": "digital-tools", "leistungen/websites": "websites", "leistungen/mobile-apps": "mobile-apps" },
  en: { services: "overview", "services/digital-tools": "digital-tools", "services/websites": "websites", "services/mobile-apps": "mobile-apps" },
};

const productRoutes: Record<Language, Record<string, ProductsView>> = {
  de: { produkte: "overview", "produkte/fahrtdoc": "fahrtdoc" },
  en: { products: "overview", "products/fahrtdoc": "fahrtdoc" },
};

const projectRoutes: Record<Language, Record<string, ProjectBuilderView>> = {
  de: { "projekt-starten": "select", "projekt-starten/website": "website", "projekt-starten/mobile-app": "mobile-app", "projekt-starten/ki-tool": "ai-tool" },
  en: { "start-project": "select", "start-project/website": "website", "start-project/mobile-app": "mobile-app", "start-project/ai-tool": "ai-tool" },
};

const legalRoutes: Record<Language, Record<string, LegalView>> = {
  de: { impressum: "imprint", datenschutz: "privacy" },
  en: { "legal-notice": "imprint", privacy: "privacy" },
};

function resolveLanguage(routeLanguage: string): Language | null {
  return routeLanguage === "de" || routeLanguage === "en" ? routeLanguage : null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { language: routeLanguage, path = [] } = await params;
  const language = resolveLanguage(routeLanguage);
  if (!language) return { robots: { index: false, follow: false } };
  return createPageMetadata(language, path.join("/"));
}

function JsonLd({ items }: { items: Array<Record<string, unknown>> }) {
  return <>{items.map((item, index) => (
    <script
      key={index}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }}
    />
  ))}</>;
}

export default async function CentofAiPage({ params, searchParams }: PageProps) {
  const { language: routeLanguage, path = [] } = await params;
  const language = resolveLanguage(routeLanguage);
  if (!language) redirect(`/${await preferredLanguage()}`);
  const route = path.join("/");
  const requestedModel = (await searchParams).model;
  const model = typeof requestedModel === "string" && ["full-ownership", "co-build", "idea-partner"].includes(requestedModel)
    ? requestedModel as CollaborationModel
    : null;
  let content: ReactNode;

  if (!route) content = <HomeExperience language={language} />;
  else if ((language === "de" && route === "entdecken") || (language === "en" && route === "discover")) content = <HomeExperience language={language} discover />;
  else if ((language === "de" && route === "arbeitsweise") || (language === "en" && route === "how-we-work")) content = <ProcessExperience language={language} />;
  else if ((language === "de" && route === "ueber-uns") || (language === "en" && route === "about")) content = <AboutExperience language={language} />;
  else if ((language === "de" && route === "kontakt") || (language === "en" && route === "contact")) content = <ContactExperience language={language} />;
  else if ((language === "de" && route === "erstgespraech") || (language === "en" && route === "initial-consultation")) content = <InitialConsultationExperience language={language} />;
  else {
    const legalView = legalRoutes[language][route];
    const projectView = projectRoutes[language][route];
    const productsView = productRoutes[language][route];
    const servicesView = serviceRoutes[language][route];
    if (legalView) content = <LegalExperience language={language} view={legalView} />;
    else if (projectView) content = <ProjectBuilderExperience language={language} view={projectView} model={model} />;
    else if (productsView) content = <ProductsExperience language={language} view={productsView} />;
    else if (servicesView) content = <ServicesExperience language={language} view={servicesView} />;
    else notFound();
  }

  return <><JsonLd items={pageStructuredData(language, route)} />{content}</>;
}
