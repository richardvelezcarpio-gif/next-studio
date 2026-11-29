import { NETAVERSA_URL, site } from "@/config/site";
import Image from "next/image";
import { SocialLinks } from "@/components/design-system/social/SocialLinks";
import type { Market } from "@/lib/market-routing";

export function BrandFooter({ locale, market = "us" }: { locale: "en" | "es"; market?: Market }) {
  const copy = locale === "en"
    ? { description: "Websites, platforms and tools that move business forward.", privacy: "Privacy", terms: "Terms", netaversa: "Back to Nextversa", rights: "All rights reserved.", owned: "PROUDLY ECUADORIAN-OWNED", logo: "NEXT STUDIO — Building Digital Businesses" }
    : { description: "Páginas web, plataformas y herramientas que impulsan tu negocio.", privacy: "Privacidad", terms: "Términos", netaversa: "Volver a Nextversa", rights: "Todos los derechos reservados.", owned: "ORGULLOSAMENTE DE PROPIEDAD ECUATORIANA", logo: "NEXT STUDIO — Creando Negocios Digitales" };
  const base = market === "ec" ? `/ec/${locale}` : `/${locale}`;
  const legalPaths = locale === "en" ? [[copy.privacy, "privacy"], [copy.terms, "terms"]] : [[copy.privacy, "privacidad"], [copy.terms, "terminos"]];
  return <footer className="site-footer"><div className="footer-inner"><div className="footer-about"><p className="footer-brand"><Image src="/images/brand/next-studio-logo.png" alt={copy.logo} width={180} height={120}/></p><div className="footer-copy"><p className="footer-owned"><span aria-hidden="true">🇪🇨</span> {copy.owned}</p><p>{copy.description}</p><SocialLinks/></div></div><div className="footer-links">{legalPaths.map(([label, path]) => <a href={`${base}/${path}`} key={path}>{label}</a>)}<a href={NETAVERSA_URL}>{copy.netaversa}</a></div></div><p className="footer-bottom">© {new Date().getFullYear()} {site.name}. {copy.rights}</p></footer>;
}
