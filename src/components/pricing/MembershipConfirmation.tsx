"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Home, Printer } from "lucide-react";
import { serviceTerms } from "@/content/pricing-v2";
import { MEMBERSHIP_CONFIRMATION_STORAGE_KEY, readMembershipConfirmationRecord } from "@/lib/membership-confirmation";
import styles from "./MembershipConfirmation.module.css";

type Confirmation = NonNullable<ReturnType<typeof readMembershipConfirmationRecord>>;
const copy = {
  en: { eyebrow: "PAYMENT CONFIRMATION", success: "Payment completed successfully", active: "Membership activated", plan: "Plan", price: "Monthly price", date: "Activation date", subscription: "PayPal Subscription ID", recurring: "Your membership will be billed automatically every month through PayPal.", conditions: "Membership conditions", print: "Print receipt", home: "Return Home", unavailable: "Confirmation unavailable", unavailableText: "This page is available automatically after PayPal confirms a successful subscription.", monthly: "USD / month", loading: "Loading confirmation…" },
  es: { eyebrow: "CONFIRMACIÓN DE PAGO", success: "Pago realizado correctamente", active: "Membresía activada", plan: "Plan", price: "Precio mensual", date: "Fecha de activación", subscription: "ID de suscripción PayPal", recurring: "El cobro de tu membresía se realizará automáticamente cada mes a través de PayPal.", conditions: "Condiciones de la membresía", print: "Imprimir comprobante", home: "Regresar al Home", unavailable: "Confirmación no disponible", unavailableText: "Esta página se habilita automáticamente después de que PayPal confirma una suscripción exitosa.", monthly: "USD / mes", loading: "Cargando confirmación…" },
} as const;

export function MembershipConfirmation() {
  const [confirmation, setConfirmation] = useState<Confirmation | null | undefined>(undefined);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setConfirmation(readMembershipConfirmationRecord(window.sessionStorage.getItem(MEMBERSHIP_CONFIRMATION_STORAGE_KEY)));
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  if (confirmation === undefined) return <main className={styles.page}><p className={styles.loading}>{copy.en.loading}</p></main>;
  if (!confirmation) return <main className={styles.page}><section className={styles.unavailable}><Image src="/images/brand/next-studio-logo.png" alt="NEXT STUDIO" width={150} height={100} priority /><h1>{copy.en.unavailable}</h1><p>{copy.en.unavailableText}</p><Link href="/en"><Home size={18} />{copy.en.home}</Link></section></main>;

  const { plan, locale, subscriptionId, activatedAt } = confirmation;
  const text = copy[locale];
  const activationDate = new Intl.DateTimeFormat(locale === "es" ? "es-US" : "en-US", { dateStyle: "long", timeStyle: "short" }).format(new Date(activatedAt));
  return <main className={styles.page} lang={locale}><article className={styles.receipt}>
    <header className={styles.brand}><Image src="/images/brand/next-studio-logo.png" alt="NEXT STUDIO" width={150} height={100} priority /><span>{text.eyebrow}</span></header>
    <section className={styles.status}><CheckCircle2 aria-hidden="true" /><div><h1>{text.success}</h1><p>{text.active}</p></div></section>
    <dl className={styles.details}><div><dt>{text.plan}</dt><dd>{plan.name}</dd></div><div><dt>{text.price}</dt><dd>${plan.price} <small>{text.monthly}</small></dd></div><div><dt>{text.date}</dt><dd>{activationDate}</dd></div>{subscriptionId && <div><dt>{text.subscription}</dt><dd className={styles.subscriptionId}>{subscriptionId}</dd></div>}</dl>
    <p className={styles.recurring}>{text.recurring}</p>
    <section className={styles.terms}><h2>{text.conditions}</h2><p>{serviceTerms[locale]}</p></section>
    <div className={styles.actions}><button type="button" onClick={() => window.print()}><Printer size={18} />{text.print}</button><Link href={locale === "es" ? "/es" : "/en"}><Home size={18} />{text.home}</Link></div>
  </article></main>;
}
