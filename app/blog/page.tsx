import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { blogPage } from "@/lib/batch6-content";
export const metadata: Metadata = buildMetadata(blogPage);
export default function BlogPage() { return <MarketingPage data={blogPage} />; }
