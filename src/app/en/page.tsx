import { ConversionLanding } from "@/components/pricing/ConversionLanding";
import { homeMetadata } from "@/lib/homeMetadata";

export const metadata = homeMetadata("en", "us");
export default function EnglishHome() { return <ConversionLanding locale="en" market="us"/>; }
