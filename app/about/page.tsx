import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { aboutPage } from "@/lib/page-content";

export const metadata: Metadata = buildMetadata(aboutPage);
export default function AboutPage() { return <MarketingPage data={aboutPage} />; }
