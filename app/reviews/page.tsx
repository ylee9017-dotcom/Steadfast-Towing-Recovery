import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { reviewsPage } from "@/lib/batch6-content";
export const metadata: Metadata = buildMetadata(reviewsPage);
export default function ReviewsPage() { return <MarketingPage data={reviewsPage} />; }
