import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { fuelDeliveryPage } from "@/lib/page-content";

export const metadata: Metadata = buildMetadata(fuelDeliveryPage);
export default function FuelDeliveryPage() { return <MarketingPage data={fuelDeliveryPage} />; }
