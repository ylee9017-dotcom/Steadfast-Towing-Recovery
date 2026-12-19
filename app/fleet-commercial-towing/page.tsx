import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { fleetPage } from "@/lib/page-content";

export const metadata: Metadata = buildMetadata(fleetPage);
export default function FleetCommercialTowingPage() { return <MarketingPage data={fleetPage} />; }
