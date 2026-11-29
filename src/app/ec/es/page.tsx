import { ConversionLanding } from "@/components/pricing/ConversionLanding";
import { homeMetadata } from "@/lib/homeMetadata";
export const metadata = homeMetadata("es", "ec");
export default function EcuadorSpanishPage() { return <ConversionLanding locale="es" market="ec"/>; }
