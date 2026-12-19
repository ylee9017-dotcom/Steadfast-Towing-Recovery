import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { locationCityOnePage } from "@/lib/batch5-content";

// Keep the draft out of search results until [CITY 1], local roads and local photos are verified.
export const metadata: Metadata = { ...buildMetadata(locationCityOnePage), robots: { index: false, follow: true } };
export default function TowingCityOnePage() {
  return <MarketingPage data={locationCityOnePage} />;
}
