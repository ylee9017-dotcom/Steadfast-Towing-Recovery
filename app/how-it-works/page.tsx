import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { howItWorksPage } from "@/lib/batch6-content";
export const metadata: Metadata = buildMetadata(howItWorksPage);
export default function HowItWorksPage() { return <MarketingPage data={howItWorksPage} />; }
