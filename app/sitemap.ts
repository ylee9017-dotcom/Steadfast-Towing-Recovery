import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { allPages } from "@/lib/all-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.websiteUrl.replace(/\/$/, "");
  if (!/^https:\/\//i.test(base) || base.includes("[")) return [];
  return allPages
    .filter((page) => !page.path.includes("towing-city-"))
    .map((page) => ({ url: `${base}${page.path}`, changeFrequency: "monthly" as const, priority: page.path === "/" ? 1 : 0.7 }));
}
