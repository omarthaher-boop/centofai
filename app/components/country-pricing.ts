"use client";

import { useEffect, useMemo, useState } from "react";
import type { Language } from "./home-experience";
import { marketFromCountry, websiteBasePrice as getWebsiteBasePrice, websiteMonthlyBasePrice, type PricingMarket } from "./website-pricing-config";
import { safeLocalStorage, safeSessionStorage } from "./browser-storage";
export type { PricingMarket } from "./website-pricing-config";

export type CountryPricing = {
  market: PricingMarket;
  country: string | null;
  currency: "EUR" | "CHF" | "USD";
  currencySymbol: "€" | "CHF" | "$";
  websiteBasePrice: number;
  websiteMonthlyBasePrice: number;
  websitePriceLabel: string;
  websiteMonthlyPriceLabel: string;
  websitePackagePriceLabel: string;
  websiteBudgetOptions: string[];
  mobileBudgetOptions: string[];
  aiBudgetOptions: string[];
};

const SESSION_KEY = "centof-visitor-country";
const MANUAL_KEY = "centof-pricing-market";

function amount(value: number, currency: CountryPricing["currency"]) {
  if (currency === "USD") return `$${value.toLocaleString("en-US")}`;
  const formatted = value.toLocaleString("de-DE");
  return currency === "CHF" ? `${formatted} CHF` : `${formatted} €`;
}

function ranges(currency: CountryPricing["currency"], values: Array<[number, number]>) {
  return values.map(([from, to]) => `${amount(from, currency)} – ${amount(to, currency)}`);
}

export function getCountryPricing(country: string | null, language: Language): CountryPricing {
  const market = marketFromCountry(country, language);
  const currency = market === "CH" || market === "LI" ? "CHF" : market === "INTL" ? "USD" : "EUR";
  const websiteBasePrice = getWebsiteBasePrice(market);
  const monthlyBasePrice = websiteMonthlyBasePrice(market);
  const websitePrice = amount(websiteBasePrice, currency);
  const websiteMonthlyPrice = amount(monthlyBasePrice, currency);
  const websitePriceLabel = language === "de" ? `ab ${websitePrice}` : `from ${websitePrice}`;
  const websiteMonthlyPriceLabel = language === "de" ? `ab ${websiteMonthlyPrice} / Monat` : `from ${websiteMonthlyPrice} / month`;

  return {
    market,
    country,
    currency,
    currencySymbol: currency === "EUR" ? "€" : currency === "CHF" ? "CHF" : "$",
    websiteBasePrice,
    websiteMonthlyBasePrice: monthlyBasePrice,
    websitePriceLabel,
    websiteMonthlyPriceLabel,
    websitePackagePriceLabel: language === "de"
      ? `${websitePriceLabel} einmalig + ${websiteMonthlyPriceLabel}`
      : `${websitePriceLabel} one-time + ${websiteMonthlyPriceLabel}`,
    websiteBudgetOptions: ranges(currency, [[websiteBasePrice, 1000], [1000, 2500], [2500, 5000], [5000, 10000]]),
    mobileBudgetOptions: ranges(currency, [[7500, 15000], [15000, 30000], [30000, 60000]]),
    aiBudgetOptions: ranges(currency, [[5000, 10000], [10000, 25000], [25000, 50000]]),
  };
}

function browserCountryFallback() {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (timeZone === "Europe/Zurich") return "CH";
  if (timeZone === "Europe/Vaduz") return "LI";
  if (timeZone === "Europe/Vienna") return "AT";
  if (timeZone === "Europe/Berlin" || timeZone === "Europe/Busingen") return "DE";

  for (const locale of navigator.languages?.length ? navigator.languages : [navigator.language]) {
    const match = locale.match(/[-_]([A-Za-z]{2})(?:$|[-_])/);
    if (match?.[1]) return match[1].toUpperCase();
  }
  return null;
}

export function useCountryPricing(language: Language) {
  const [country, setCountry] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    // Manual market selection was removed. Clear legacy overrides so an old
    // EUR choice can never mask the visitor's current country.
    safeLocalStorage.removeItem(MANUAL_KEY);
    const cachedCountry = safeSessionStorage.getItem(SESSION_KEY);
    const fallback = cachedCountry && /^[A-Z]{2}$/.test(cachedCountry) ? cachedCountry : browserCountryFallback();
    setCountry(fallback);

    fetch("/api/visitor-country", { headers: { accept: "application/json" }, cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((payload: { country?: string | null } | null) => {
        if (cancelled) return;
        const detected = payload?.country && /^[A-Z]{2}$/.test(payload.country) ? payload.country : fallback;
        if (detected) safeSessionStorage.setItem(SESSION_KEY, detected);
        setCountry(detected);
      })
      .catch(() => {
        if (!cancelled) setCountry(fallback);
      });

    return () => { cancelled = true; };
  }, []);

  return useMemo(() => getCountryPricing(country, language), [country, language]);
}
