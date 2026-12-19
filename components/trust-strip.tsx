import { siteConfig } from "@/lib/site-config";

export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Service information">
      <div className="trust-strip__item"><strong>24/7</strong><span>Dispatch availability</span></div>
      <div className="trust-strip__item"><strong>{siteConfig.averageResponseTime}</strong><span>Typical response time</span></div>
      <div className="trust-strip__item"><strong>{siteConfig.licensedAndInsured}</strong><span>License &amp; insurance status</span></div>
      <div className="trust-strip__item"><strong>Upfront</strong><span>Pricing discussed before dispatch</span></div>
    </section>
  );
}
