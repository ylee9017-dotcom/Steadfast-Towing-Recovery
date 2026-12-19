import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { lockoutPage } from "@/lib/page-content";

export const metadata: Metadata = buildMetadata(lockoutPage);
export default function LockoutServicePage() { return <MarketingPage data={lockoutPage} />; }
