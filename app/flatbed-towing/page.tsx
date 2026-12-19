import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { flatbedPage } from "@/lib/page-content";

export const metadata: Metadata = buildMetadata(flatbedPage);
export default function FlatbedTowingPage() { return <MarketingPage data={flatbedPage} />; }
