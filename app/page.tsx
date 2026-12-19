import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { homePage } from "@/lib/page-content";

export const metadata: Metadata = buildMetadata(homePage);
export default function HomePage() { return <MarketingPage data={homePage} />; }
