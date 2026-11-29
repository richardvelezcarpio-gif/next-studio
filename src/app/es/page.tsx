import { ConversionLanding } from "@/components/pricing/ConversionLanding";
import { homeMetadata } from "@/lib/homeMetadata";

export const metadata = homeMetadata("es", "us");
export default function SpanishHome() { return <ConversionLanding locale="es" market="us"/>; }
