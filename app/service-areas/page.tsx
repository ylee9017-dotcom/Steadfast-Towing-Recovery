import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { serviceAreasPage } from "@/lib/batch5-content";

export const metadata: Metadata = buildMetadata(serviceAreasPage);
export default function ServiceAreasPage() {
  return <MarketingPage data={serviceAreasPage} />;
}
