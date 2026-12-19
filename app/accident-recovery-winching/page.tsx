import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { accidentRecoveryPage } from "@/lib/page-content";

export const metadata: Metadata = buildMetadata(accidentRecoveryPage);
export default function AccidentRecoveryPage() { return <MarketingPage data={accidentRecoveryPage} />; }
