import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { emergencyPage } from "@/lib/page-content";

export const metadata: Metadata = buildMetadata(emergencyPage);
export default function EmergencyTowingPage() { return <MarketingPage data={emergencyPage} />; }
