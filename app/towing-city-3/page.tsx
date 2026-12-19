import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { locationCityThreePage } from "@/lib/batch5-content";

// Keep the draft out of search results until [CITY 3], local roads and local photos are verified.
export const metadata: Metadata = { ...buildMetadata(locationCityThreePage), robots: { index: false, follow: true } };
export default function TowingCityThreePage() {
  return <MarketingPage data={locationCityThreePage} />;
}
