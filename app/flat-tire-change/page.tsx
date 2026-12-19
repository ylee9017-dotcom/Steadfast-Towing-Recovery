import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { flatTirePage } from "@/lib/page-content";

export const metadata: Metadata = buildMetadata(flatTirePage);
export default function FlatTireChangePage() { return <MarketingPage data={flatTirePage} />; }
