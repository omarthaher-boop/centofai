"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { Language } from "./home-experience";

export default function LanguagePreferenceLink({
  language,
  href,
  active,
  children,
}: {
  language: Language;
  href: string;
  active: boolean;
  children: ReactNode;
}) {
  function rememberLanguage() {
    document.cookie = `centof-language=${language}; path=/; max-age=31536000; samesite=lax; secure`;
  }

  return <Link className={active ? "active" : ""} href={href} onClick={rememberLanguage} aria-current={active ? "page" : undefined}>{children}</Link>;
}
