import { pricingPlans, type PricingLocale } from "@/content/pricing-v2";

export const MEMBERSHIP_CONFIRMATION_STORAGE_KEY = "next-studio-membership-confirmation";

export type MembershipConfirmationRecord = {
  version: 1;
  planId: string;
  locale: PricingLocale;
  subscriptionId: string;
  activatedAt: string;
};

export function createMembershipConfirmationRecord(planId: string, locale: PricingLocale, subscriptionId?: string): MembershipConfirmationRecord {
  return { version: 1, planId, locale, subscriptionId: subscriptionId?.trim() || "", activatedAt: new Date().toISOString() };
}

export function readMembershipConfirmationRecord(raw: string | null) {
  if (!raw) return null;
  try {
    const record = JSON.parse(raw) as Partial<MembershipConfirmationRecord>;
    const plan = pricingPlans.find((item) => item.planId === record.planId);
    const locale: PricingLocale | null = record.locale === "es" ? "es" : record.locale === "en" ? "en" : null;
    const activatedAt = typeof record.activatedAt === "string" ? new Date(record.activatedAt) : null;
    const subscriptionId = typeof record.subscriptionId === "string" && /^[A-Z0-9-]{8,64}$/i.test(record.subscriptionId) ? record.subscriptionId : "";
    if (record.version !== 1 || !plan || !locale || !activatedAt || Number.isNaN(activatedAt.getTime())) return null;
    return { plan, locale, subscriptionId, activatedAt: activatedAt.toISOString() };
  } catch { return null; }
}
