import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  const canonicalReady = /^https:\/\//i.test(siteConfig.websiteUrl) && !siteConfig.websiteUrl.includes("[");
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
    ],
    ...(canonicalReady ? { sitemap: [`${siteConfig.websiteUrl.replace(/\/$/, "")}/sitemap.xml`, `${siteConfig.websiteUrl.replace(/\/$/, "")}/sitemap-images.xml`] } : {}),
  };
}
