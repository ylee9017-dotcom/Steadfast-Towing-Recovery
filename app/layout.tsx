import type { Metadata, Viewport } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const canonicalSiteUrl = /^https:\/\//i.test(siteConfig.websiteUrl) && !siteConfig.websiteUrl.includes("[")
  ? siteConfig.websiteUrl.replace(/\/$/, "")
  : undefined;
const verifiedSocialLinks = Object.values(siteConfig.socialLinks).filter((url) => /^https?:\/\//i.test(url) && !url.includes("["));
const latitude = Number(siteConfig.geo.latitude);
const longitude = Number(siteConfig.geo.longitude);
const verifiedGeo = siteConfig.geo.latitude.trim() && siteConfig.geo.longitude.trim() && Number.isFinite(latitude) && Number.isFinite(longitude)
  ? { latitude, longitude }
  : undefined;
const hasConfiguredAddress = (value: string) => value !== "Service-area business" && !value.startsWith("[");

export const metadata: Metadata = {
  ...(canonicalSiteUrl ? { metadataBase: new URL(canonicalSiteUrl) } : {}),
  title: `${siteConfig.businessName} | 24/7 Towing & Roadside Assistance`,
  description: `24/7 towing and roadside assistance in ${siteConfig.mainCity}. Contact dispatch or request roadside help online.`,
  twitter: { card: "summary_large_image" },
  icons: { icon: [{ url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" }, { url: "/icon-512.png", sizes: "512x512", type: "image/png" }], shortcut: "/favicon-32x32.png", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1F3A",
};

const verifiedServiceAreas = [siteConfig.mainCity, ...siteConfig.nearbyCities].filter((area) => !area.includes("["));
const verifiedPhone = /^\+?\d{7,15}$/.test(siteConfig.phone.replace(/[^\d+]/g, ""));
const businessSchema = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  ...(siteConfig.businessName.includes("[") ? {} : { name: siteConfig.businessName }),
  ...(verifiedPhone ? { telephone: siteConfig.phone } : {}),
  openingHours: "Mo-Su 00:00-23:59",
  ...(verifiedServiceAreas.length ? { areaServed: verifiedServiceAreas } : {}),
  ...(verifiedSocialLinks.length ? { sameAs: verifiedSocialLinks } : {}),
  ...(canonicalSiteUrl ? { logo: `${canonicalSiteUrl}${siteConfig.logoPath}` } : {}),
  ...(verifiedGeo ? { geo: { "@type": "GeoCoordinates", ...verifiedGeo } } : {}),
  ...(hasConfiguredAddress(siteConfig.address)
    ? { address: { "@type": "PostalAddress", streetAddress: siteConfig.address } }
    : {}),
  description: `24/7 towing and roadside assistance serving ${siteConfig.mainCity} and nearby communities.`,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Sora:wght@600;700;800&display=swap" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Sora:wght@600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema).replace(/</g, "\\u003c") }} />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}
