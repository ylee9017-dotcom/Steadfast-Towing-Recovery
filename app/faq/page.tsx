import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { faqPage } from "@/lib/batch6-content";
export const metadata: Metadata = buildMetadata(faqPage);
export default function FaqPage() { return <MarketingPage data={faqPage} />; }
