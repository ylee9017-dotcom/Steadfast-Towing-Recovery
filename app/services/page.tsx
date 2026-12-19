import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { servicesPage } from "@/lib/page-content";

export const metadata: Metadata = buildMetadata(servicesPage);
export default function ServicesPage() { return <MarketingPage data={servicesPage} />; }
