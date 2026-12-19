import Link from "next/link";
import type { Language } from "./home-experience";

export default function BrandLogo({ language, className = "" }: { language: Language; className?: string }) {
  return <Link className={`brand brand-logo${className ? ` ${className}` : ""}`} href={`/${language}`} aria-label="CentofAi homepage">
    <span className="brand-monogram brand-monogram-art" aria-hidden="true" />
    <span className="brand-wordmark brand-wordmark-art" aria-hidden="true" />
  </Link>;
}
