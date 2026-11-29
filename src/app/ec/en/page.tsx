import { ConversionLanding } from "@/components/pricing/ConversionLanding";
import { homeMetadata } from "@/lib/homeMetadata";
export const metadata = homeMetadata("en", "ec");
export default function EcuadorEnglishPage() { return <ConversionLanding locale="en" market="ec"/>; }
