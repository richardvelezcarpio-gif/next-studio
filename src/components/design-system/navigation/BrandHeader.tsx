"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { NETAVERSA_URL, site } from "@/config/site";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MarketSwitcher } from "./MarketSwitcher";
import { MegaMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";
import type { Market } from "@/lib/market-routing";

export function BrandHeader({ locale, market = "us" }: { locale: "en" | "es"; market?: Market }) {
  const [open, setOpen] = useState(false);
  const base = market === "ec" ? `/ec/${locale}` : `/${locale}`;
  const netaversaLabel = locale === "en" ? "Back to Nextversa" : "Volver a Nextversa";
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href={base} className="brand-mark" aria-label={site.name}>
          <Image src="/images/brand/next-studio-logo.png" alt={locale === "en" ? "NEXT STUDIO — Building Digital Businesses" : "NEXT STUDIO — Creando Negocios Digitales"} width={120} height={80} priority />
          <span className="mobile-brand-wordmark" aria-hidden="true">
            <span>NEXT<span className="mobile-brand-accent">STUDIO</span></span>
            <span className="mobile-brand-accent">.AGENCY</span>
          </span>
        </Link>
        <MegaMenu locale={locale} market={market} />
        <div className="header-actions">
          <div className="desktop-market-controls">
            <MarketSwitcher market={market} locale={locale} />
            <LanguageSwitcher market={market} locale={locale} />
          </div>
          <a href={NETAVERSA_URL} className="netaversa-link">{netaversaLabel}</a>
        </div>
        <div className="header-language-mobile">
          <LanguageSwitcher market={market} locale={locale} compact />
        </div>
        <button className="mobile-menu-toggle" type="button" aria-label={open ? (locale === "en" ? "Close menu" : "Cerrar menú") : (locale === "en" ? "Open menu" : "Abrir menú")} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={23} />}
        </button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label={locale === "en" ? "Mobile navigation" : "Navegación móvil"}>
          <div className="mobile-market-controls">
            <MarketSwitcher market={market} locale={locale} />
          </div>
          <MobileMenu locale={locale} market={market} onNavigate={() => setOpen(false)} />
          <a className="mobile-nav-netaversa" href={NETAVERSA_URL} onClick={() => setOpen(false)}>{netaversaLabel}</a>
        </nav>
      )}
    </header>
  );
}
