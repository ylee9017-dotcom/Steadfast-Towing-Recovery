import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { locationCityTwoPage } from "@/lib/batch5-content";

// Keep the draft out of search results until [CITY 2], local roads and local photos are verified.
export const metadata: Metadata = { ...buildMetadata(locationCityTwoPage), robots: { index: false, follow: true } };
export default function TowingCityTwoPage() {
  return <MarketingPage data={locationCityTwoPage} />;
}
