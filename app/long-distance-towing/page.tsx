import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { longDistancePage } from "@/lib/page-content";

export const metadata: Metadata = buildMetadata(longDistancePage);
export default function LongDistanceTowingPage() { return <MarketingPage data={longDistancePage} />; }
