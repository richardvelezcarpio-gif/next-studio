import type { Market, SiteLocale } from "@/lib/market-routing";

export const AI_CONTENT_STRATEGY_URL = "/en/ai-content-strategy";

export type NavigationItem = { label: string; href: string; description?: string; external?: boolean; featured?: boolean; badge?: string };
export type NavigationGroup = { label: string; items: NavigationItem[] };
export type NavigationEntry = NavigationItem & { items?: NavigationItem[]; groups?: NavigationGroup[] };

export function getNavigation(market: Market, locale: SiteLocale): NavigationEntry[] {
  const es = locale === "es";
  const base = market === "ec" ? `/ec/${locale}` : `/${locale}`;
  return [
    { label: es ? "Inicio" : "Home", href: base },
    { label: es ? "Nosotros" : "About Us", href: `${base}/${es ? "nosotros" : "about"}` },
  ];
}
