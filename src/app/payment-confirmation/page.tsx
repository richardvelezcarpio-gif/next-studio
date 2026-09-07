import type { Metadata } from "next";
import { MembershipConfirmation } from "@/components/pricing/MembershipConfirmation";

export const metadata: Metadata = { title: "Payment Confirmation", robots: { index: false, follow: false } };

export default function Page() { return <MembershipConfirmation />; }
