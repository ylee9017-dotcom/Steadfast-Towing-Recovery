import { allPages } from "@/lib/all-pages";
import { siteConfig } from "@/lib/site-config";

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export function GET() {
  const base = siteConfig.websiteUrl.replace(/\/$/, "");
  const empty = "<?xml version=\"1.0\" encoding=\"UTF-8\"?><urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\" xmlns:image=\"http://www.google.com/schemas/sitemap-image/1.1\"></urlset>";
  if (!/^https:\/\//i.test(base) || base.includes("[")) return new Response(empty, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
  const urls = allPages.filter((page) => !page.path.includes("towing-city-")).map((page) => {
    const slots = [page.hero, page.intro.image, ...page.extraSections.map((section) => section.image), page.equipmentImage, ...page.related.map((item) => ({ filename: item.image, alt: item.alt })), ...(page.serviceCards ?? []).map((item) => item.image), ...(page.blogCards ?? []).map((item) => item.image), ...(page.caseStudies ?? []).map((item) => item.image), page.authorPortrait].filter(Boolean) as { filename: string; alt: string }[];
    const unique = [...new Map(slots.map((slot) => [slot.filename, slot])).values()];
    const imageXml = unique.map((slot) => `<image:image><image:loc>${esc(`${base}/images/${slot.filename}`)}</image:loc><image:title>${esc(slot.alt)}</image:title></image:image>`).join("");
    return `<url><loc>${esc(`${base}${page.path}`)}</loc>${imageXml}</url>`;
  }).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls}</urlset>`, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
