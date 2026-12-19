import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { roadsideHubPage } from "@/lib/page-content";

export const metadata: Metadata = buildMetadata(roadsideHubPage);
export default function RoadsideAssistancePage() { return <MarketingPage data={roadsideHubPage} />; }
