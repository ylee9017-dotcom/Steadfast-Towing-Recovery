import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { jumpStartPage } from "@/lib/page-content";

export const metadata: Metadata = buildMetadata(jumpStartPage);
export default function JumpStartBatteryServicePage() { return <MarketingPage data={jumpStartPage} />; }
