import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { motorcyclePage } from "@/lib/page-content";

export const metadata: Metadata = buildMetadata(motorcyclePage);
export default function MotorcycleTowingPage() { return <MarketingPage data={motorcyclePage} />; }
