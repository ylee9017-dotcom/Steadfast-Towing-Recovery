import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { towingPricesPage } from "@/lib/batch5-content";

export const metadata: Metadata = buildMetadata(towingPricesPage);
export default function TowingPricesPage() {
  return <MarketingPage data={towingPricesPage} />;
}
