import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { heavyDutyPage } from "@/lib/page-content";

export const metadata: Metadata = buildMetadata(heavyDutyPage);
export default function HeavyDutyTowingPage() { return <MarketingPage data={heavyDutyPage} />; }
