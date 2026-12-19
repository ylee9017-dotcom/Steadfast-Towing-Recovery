import { ImagePlaceholder } from "@/components/image-placeholder";
import { TrustStrip } from "@/components/trust-strip";
import { phoneHref, siteConfig } from "@/lib/site-config";

export type FaqItem = { question: string; answer: string };
export type RelatedItem = { title: string; href: string; description: string; image: string; alt: string };
export type ImageSlot = { filename: string; alt: string; subject: string; caption?: string };
export type CopySection = { eyebrow?: string; heading: string; paragraphs: string[]; bullets?: string[]; image?: ImageSlot; imageSide?: "left" | "right" };
export type ProcessStep = { title: string; description: string };
export type Benefit = { title: string; description: string };
export type EquipmentRow = { vehicle: string; service: string; notes: string };
export type ServiceCard = { title: string; href: string; description: string; image?: ImageSlot };

export type MarketingPageData = {
  pageName: string;
  path: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  title: string;
  description: string;
  h1: string;
  lede: string;
  layout: "A" | "B" | "C" | "D" | "E";
  hero: ImageSlot;
  heroCaption?: string;
  ogImage: string;
  quickAnswer: string;
  intro: CopySection;
  extraSections: CopySection[];
  processHeading: string;
  processIntro: string;
  process: ProcessStep[];
  benefitsHeading: string;
  benefitsIntro: string;
  benefits: Benefit[];
  equipmentHeading: string;
  equipmentIntro: string;
  equipmentImage: ImageSlot;
  equipment: EquipmentRow[];
  areaHeading: string;
  areaCopy: string[];
  reviewsIntro: string;
  faqs: FaqItem[];
  related: RelatedItem[];
  serviceSchema?: boolean;
  heroStats?: { label: string; value: string }[];
  serviceCards?: ServiceCard[];
  serviceCardsHeading?: string;
  serviceCardsIntro?: string;
  mapEmbedPlaceholder?: boolean;
  blogCards?: { title: string; slug: string; excerpt: string; image: ImageSlot; category: string }[];
  caseStudies?: { label: string; title: string; description: string; evidence: string[]; image: ImageSlot }[];
  contactPanel?: boolean;
  editorialMeta?: { author: string; reviewedBy: string; lastUpdated: string; note: string };
  authorPortrait?: ImageSlot;
};

const phoneLabel = siteConfig.phone;
const brand = siteConfig.businessName;

function jsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function PageStructuredData({ data }: { data: MarketingPageData }) {
  const base = siteConfig.websiteUrl.startsWith("https://") && !siteConfig.websiteUrl.includes("[")
    ? siteConfig.websiteUrl.replace(/\/$/, "")
    : "";
  const heroUrl = `${base}/images/${data.hero.filename}`;
  const breadcrumbs = data.path === "/" ? undefined : {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", ...(base ? { item: `${base}/` } : {}) },
      { "@type": "ListItem", position: 2, name: data.pageName, ...(base ? { item: `${base}${data.path}` } : {}) },
    ],
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  const serviceAreas = [siteConfig.mainCity, ...siteConfig.nearbyCities].filter((area) => !area.includes("["));
  const hasVerifiedPhone = /^\+?\d{7,15}$/.test(siteConfig.phone.replace(/[^\d+]/g, ""));
  const service = data.serviceSchema ? {
    "@context": "https://schema.org",
    "@type": "Service",
    name: data.pageName,
    serviceType: data.primaryKeyword,
    provider: { "@type": "AutomotiveBusiness", ...(brand.includes("[") ? {} : { name: brand }), ...(hasVerifiedPhone ? { telephone: siteConfig.phone } : {}) },
    ...(serviceAreas.length ? { areaServed: serviceAreas } : {}),
    ...(hasVerifiedPhone ? { availableChannel: { "@type": "ServiceChannel", servicePhone: siteConfig.phone } } : {}),
    description: data.description,
  } : undefined;
  const imageObject = {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    ...(base ? { contentUrl: heroUrl } : {}),
    name: data.hero.filename,
    caption: data.hero.alt,
    description: data.hero.subject,
    width: "1920",
    height: "1080",
  };
  return (
    <>
      {[breadcrumbs, faq, service, imageObject].filter(Boolean).map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      ))}
    </>
  );
}

export function PageMetadataTitle({ data }: { data: MarketingPageData }) {
  return <PageStructuredData data={data} />;
}

function Image({ slot, page, kind = "section" }: { slot: ImageSlot; page: string; kind?: "hero" | "section" | "card" | "related" | "avatar" }) {
  const sizes = kind === "hero" ? "(max-width: 760px) 100vw, 55vw" : kind === "related" ? "(max-width: 760px) 100vw, 25vw" : kind === "avatar" ? "240px" : kind === "card" ? "(max-width: 760px) 100vw, 33vw" : "(max-width: 760px) 100vw, 50vw";
  return (
    <ImagePlaceholder
      filename={slot.filename}
      width={kind === "hero" ? 1920 : kind === "related" ? 600 : kind === "avatar" ? 240 : kind === "card" ? 800 : 1200}
      height={kind === "hero" ? 1080 : kind === "related" ? 400 : kind === "avatar" ? 240 : kind === "card" ? 600 : 800}
      alt={slot.alt}
      page={page}
      subject={slot.subject}
      caption={slot.caption}
      responsive={kind === "hero"}
      mobileFilename={kind === "hero" ? slot.filename.replace("-hero.webp", "-hero-mobile.webp") : undefined}
      sizes={sizes}
    />
  );
}

function Hero({ data }: { data: MarketingPageData }) {
  if (data.layout === "A") {
    return (
      <section className="page-hero page-hero--A section-dark">
        <div className="page-hero__backdrop"><Image slot={data.hero} page={data.pageName} kind="hero" /></div>
        <div className="page-hero__shade" aria-hidden="true" />
        <div className="shell page-hero__grid page-hero__grid--A">
          <div className="page-hero__copy">
            <div className="dispatch-badge"><span aria-hidden="true" />Dispatch Online — Available Now</div>
            <p className="eyebrow">24/7 TOWING &amp; ROADSIDE ASSISTANCE</p>
            <h1>{data.h1}</h1>
            <p className="page-hero__lede">{data.lede}</p>
            <div className="hero-actions beacon-glow">
              <a className="button button--primary" href="/contact/">Request a Tow</a>
              <a className="button button--ghost" href={phoneHref}>Call {phoneLabel}</a>
            </div>
            <div className="hero-badges"><span>24/7 Dispatch</span><span>{siteConfig.averageResponseTime} ETA</span><span>{siteConfig.licensedAndInsured} Licensed &amp; Insured</span></div>
          </div>
          <aside className="hero-request-card">
            <span className="hero-request-card__eyebrow">START A REQUEST</span>
            <h2>Where do you need help?</h2>
            <p>Share the essentials. Dispatch can confirm the service, location, availability and price before sending a vehicle.</p>
            <form className="hero-request-card__form" action="/contact/" method="get">
              <label htmlFor="hero-location">Pickup location</label>
              <input id="hero-location" name="location" placeholder="Street, highway or map location" required />
              <div className="hero-request-card__form-row">
                <div><label htmlFor="hero-vehicle">Vehicle</label><select id="hero-vehicle" name="vehicle" defaultValue=""><option value="" disabled>Select vehicle</option><option>Car / SUV</option><option>Pickup / van</option><option>Motorcycle</option><option>Commercial vehicle</option></select></div>
                <div><label htmlFor="hero-issue">Issue</label><select id="hero-issue" name="issue" defaultValue=""><option value="" disabled>Select issue</option><option>Breakdown</option><option>Accident / recovery</option><option>Battery / tire / lockout</option><option>Vehicle transport</option></select></div>
              </div>
              <button className="button button--primary button--wide" type="submit">Request a Tow <span aria-hidden="true">↗</span></button>
            </form>
            <div className="hero-request-card__note">For immediate assistance, call {phoneLabel}.</div>
          </aside>
        </div>
      </section>
    );
  }

  if (data.layout === "B") {
    return (
      <section className="page-hero page-hero--B section-dark">
        <div className="shell page-hero__grid page-hero__grid--B">
          <div className="page-hero__copy">
            <p className="eyebrow">{data.pageName.toUpperCase()} · {siteConfig.mainCity}</p>
            <h1>{data.h1}</h1>
            <p className="page-hero__lede">{data.lede}</p>
            <div className="hero-actions beacon-glow"><a className="button button--primary" href="/contact/">Request a Tow</a><a className="button button--ghost" href={phoneHref}>Call {phoneLabel}</a></div>
            <div className="hero-badges"><span>24/7 Dispatch</span><span>Clear Service Scope</span><span>Upfront Pricing</span></div>
          </div>
          <div className="page-hero__visual page-hero__visual--chevron"><Image slot={data.hero} page={data.pageName} kind="hero" /></div>
        </div>
      </section>
    );
  }

  if (data.layout === "C") {
    return (
      <section className="page-hero page-hero--C section-dark">
        <div className="shell page-hero__copy page-hero__copy--wide">
          <p className="eyebrow">{data.pageName.toUpperCase()} · DISPATCH READY 24/7</p>
          <h1>{data.h1}</h1>
          <p className="page-hero__lede">{data.lede}</p>
          <div className="hero-actions beacon-glow"><a className="button button--primary" href="/contact/">Request a Tow</a><a className="button button--ghost" href={phoneHref}>Call {phoneLabel}</a></div>
          <div className="hero-stat-row">
            {(data.heroStats ?? [{ value: "24/7", label: "Dispatch availability" }, { value: siteConfig.averageResponseTime, label: "Response estimate" }, { value: "Clear", label: "Pricing before dispatch" }]).map((stat) => <div className="stat-plate" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
          </div>
        </div>
        <div className="shell page-hero__wide-image"><Image slot={data.hero} page={data.pageName} kind="hero" /></div>
      </section>
    );
  }

  if (data.layout === "D") {
    return (
      <section className="page-hero page-hero--D section-dark radar-rings">
        <div className="shell page-hero__grid page-hero__grid--D">
          <div className="page-hero__copy">
            <p className="eyebrow">SERVICE AREA · {siteConfig.mainCity}</p>
            <h1>{data.h1}</h1>
            <p className="page-hero__lede">{data.lede}</p>
            <div className="hero-actions beacon-glow"><a className="button button--primary" href="/contact/">Request a Tow</a><a className="button button--ghost" href={phoneHref}>Call {phoneLabel}</a></div>
            <div className="dispatch-badge"><span aria-hidden="true" />24/7 Dispatch Line</div>
          </div>
          <div className="page-hero__visual page-hero__visual--radar">
            <Image slot={data.hero} page={data.pageName} kind="hero" />
            <div className="map-pin-label"><span aria-hidden="true">⌖</span><div><strong>{siteConfig.mainCity}</strong><small>Confirm exact coverage with dispatch</small></div></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-hero page-hero--E section-dark">
      <div className="shell page-hero__grid page-hero__grid--E">
        <div className="page-hero__copy">
          <div className="dispatch-badge"><span aria-hidden="true" />Dispatch Online — Available Now</div>
          <p className="eyebrow">24/7 RESPONSE COORDINATION</p>
          <h1>{data.h1}</h1>
          <p className="page-hero__lede">{data.lede}</p>
          <div className="hero-actions beacon-glow"><a className="button button--primary" href="/contact/">Request a Tow</a><a className="button button--ghost" href={phoneHref}>Call {phoneLabel}</a></div>
        </div>
        <div className="page-hero__dashboard">
          <Image slot={data.hero} page={data.pageName} kind="hero" />
          <div className="dashboard-stat-grid">
            <div className="dashboard-stat"><span>DISPATCH</span><strong>24 / 7</strong><small>Call coordination</small></div>
            <div className="dashboard-stat"><span>ETA</span><strong>{siteConfig.averageResponseTime}</strong><small>Confirm by location</small></div>
            <div className="dashboard-stat dashboard-stat--wide"><span>STATUS</span><strong>Availability confirmed before dispatch</strong><small>Service and equipment depend on the vehicle and situation</small></div>
          </div>
        </div>
      </div>
    </section>
  );
}


function HeroImagePreload({ data }: { data: MarketingPageData }) {
  void data;
  return (
    <link rel="preload" as="image" href="/images/photos/hero-tow-night.jpg" fetchPriority="high" />
  );
}

function Breadcrumbs({ data }: { data: MarketingPageData }) {
  if (data.path === "/") return null;
  return <nav className="breadcrumb-strip" aria-label="Breadcrumb"><div className="shell"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">{data.pageName}</span></div></nav>;
}


function EditorialMeta({ data }: { data: MarketingPageData }) {
  if (!data.editorialMeta) return null;
  return <section className="editorial-meta shell" aria-label="Editorial information">{data.authorPortrait ? <div className="editorial-meta__portrait"><Image slot={data.authorPortrait} page={data.pageName} kind="avatar" /></div> : null}<p><strong>Author:</strong> {data.editorialMeta.author}</p><p><strong>Reviewed by:</strong> {data.editorialMeta.reviewedBy}</p><p><strong>Last updated:</strong> <time dateTime={data.editorialMeta.lastUpdated}>{data.editorialMeta.lastUpdated}</time></p><p className="fine-print">{data.editorialMeta.note}</p></section>;
}

function QuickAnswer({ text }: { text: string }) {
  return <section className="quick-answer shell" aria-labelledby="quick-answer-heading"><div className="quick-answer__label">QUICK ANSWER</div><div><h2 id="quick-answer-heading">What should you know?</h2><p>{text}</p></div></section>;
}

function CopySectionView({ section, pageName, index }: { section: CopySection; pageName: string; index: number }) {
  return (
    <section className={`content-section ${index % 2 ? "content-section--white" : "content-section--ice"}`}>
      <div className={`shell content-split ${section.imageSide === "left" ? "content-split--reverse" : ""}`}>
        <div className="content-copy">
          {section.eyebrow ? <p className="eyebrow">{section.eyebrow}</p> : null}
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          {section.bullets ? <ul className="check-list">{section.bullets.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul> : null}
        </div>
        {section.image ? <Image slot={section.image} page={pageName} /> : <div className="content-aside-card"><span className="content-aside-card__kicker">DISPATCH NOTE</span><strong>Confirm before the truck rolls.</strong><p>Vehicle details, exact location, service access and the expected charge are part of a clear request.</p></div>}
      </div>
    </section>
  );
}

function ProcessSection({ data }: { data: MarketingPageData }) {
  return (
    <section className="content-section section-dark section--angled">
      <div className="shell">
        <p className="eyebrow">A CLEAR HANDOFF</p><h2>{data.processHeading}</h2><p className="section-intro">{data.processIntro}</p>
        <ol className="process-grid">{data.process.map((step, index) => <li key={step.title}><span className="process-grid__number">0{index + 1}</span><h3>{step.title}</h3><p>{step.description}</p></li>)}</ol>
      </div>
    </section>
  );
}

function BenefitsSection({ data }: { data: MarketingPageData }) {
  return (
    <section className="content-section content-section--ice">
      <div className="shell"><p className="eyebrow">WHAT A GOOD SERVICE CALL LOOKS LIKE</p><h2>{data.benefitsHeading}</h2><p className="section-intro">{data.benefitsIntro}</p>
        <div className="benefit-grid">{data.benefits.map((benefit, index) => <article className="benefit-card" key={benefit.title}><span className="benefit-card__index">{String(index + 1).padStart(2, "0")}</span><h3>{benefit.title}</h3><p>{benefit.description}</p></article>)}</div>
      </div>
    </section>
  );
}

function EquipmentSection({ data }: { data: MarketingPageData }) {
  return (
    <section className="content-section content-section--white">
      <div className="shell"><p className="eyebrow">VEHICLE &amp; EQUIPMENT FIT</p><h2>{data.equipmentHeading}</h2><p className="section-intro">{data.equipmentIntro}</p>
        <div className="equipment-layout"><div className="equipment-table-wrap"><table className="equipment-table"><thead><tr><th>Vehicle / situation</th><th>Possible service</th><th>What dispatch checks</th></tr></thead><tbody>{data.equipment.map((row) => <tr key={row.vehicle}><th scope="row">{row.vehicle}</th><td>{row.service}</td><td>{row.notes}</td></tr>)}</tbody></table></div><div className="equipment-image"><Image slot={data.equipmentImage} page={data.pageName} /></div></div>
      </div>
    </section>
  );
}

function AreaSection({ data }: { data: MarketingPageData }) {
  return (
    <section className="content-section section-dark area-section radar-rings">
      <div className="shell area-section__grid"><div><p className="eyebrow">LOCAL DISPATCH CONTEXT</p><h2>{data.areaHeading}</h2>{data.areaCopy.map((p, i) => <p key={i}>{p}</p>)}<div className="area-tags"><span>{siteConfig.mainCity}</span>{siteConfig.nearbyCities.map((city) => <span key={city}>{city}</span>)}</div></div><div className="area-panel"><div className="area-panel__rings" aria-hidden="true"><i /><i /><i /><b>⌖</b></div><strong>Service-area check</strong><p>Send a pin, street address, highway marker or nearby landmark so dispatch can verify coverage and access.</p><a href="/contact/" className="text-link text-link--orange">Share your location <span aria-hidden="true">↗</span></a></div></div>
    </section>
  );
}

function ReviewsSection({ data }: { data: MarketingPageData }) {
  const sampleReviews = [
    { quote: "Sample review text: called (123) 456-7890 in Example City and the demo flatbed driver arrived right on time.", author: "John Doe · Demo Customer · Example City, XX" },
    { quote: "Sample review text: quick jump start in Sampletown. Clear sample quote and friendly roadside service.", author: "Jane Sample · Demo Review · Sampletown" },
    { quote: "Sample review text: motorcycle strapped safely onto the flatbed in Testville for a test preview tow.", author: "Alex Test · Demo Feedback · Testville" },
  ];
  return (
    <section className="content-section content-section--ice">
      <div className="shell"><p className="eyebrow">CUSTOMER FEEDBACK (SAMPLE DEMO DATA)</p><h2>Sample customer experiences.</h2><p className="section-intro">{data.reviewsIntro}</p>
        <div className="review-placeholder-grid">{sampleReviews.map((review) => <article className="review-placeholder" key={review.author}><div aria-hidden="true" className="review-placeholder__stars">★★★★★</div><p>&ldquo;{review.quote}&rdquo;</p><small>{review.author}</small></article>)}</div>
        <p className="fine-print">These are clearly labeled sample demo reviews created for preview purposes. Replace with verified customer reviews before launch.</p>
      </div>
    </section>
  );
}

function FaqSection({ data }: { data: MarketingPageData }) {
  return (
    <section className="content-section content-section--white">
      <div className="shell faq-layout"><div><p className="eyebrow">STRAIGHT ANSWERS</p><h2>Frequently asked questions about {data.primaryKeyword.toLowerCase()}.</h2><p>Every roadside situation is different. These answers explain the details to prepare and what dispatch needs to confirm for your specific call.</p></div><div className="faq-list">{data.faqs.map((faq, index) => <details className="faq-item" key={faq.question} open={index === 0}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></div>
    </section>
  );
}

function RelatedSection({ data }: { data: MarketingPageData }) {
  return (
    <section className="content-section content-section--ice">
      <div className="shell"><p className="eyebrow">KEEP EXPLORING</p><h2>Related towing and roadside resources.</h2><p className="section-intro">Choose a service that matches the vehicle and problem. If you are unsure, call dispatch and describe what has happened before selecting a service.</p>
        <div className="related-grid">{data.related.map((item) => <a className="related-card" href={item.href} key={item.href}><Image slot={{ filename: item.image, alt: item.alt, subject: item.title }} page={data.pageName} kind="related" /><div className="related-card__copy"><h3>{item.title}</h3><p>{item.description}</p><span>Explore service <b aria-hidden="true">↗</b></span></div></a>)}</div>
      </div>
    </section>
  );
}

function ServiceCards({ data }: { data: MarketingPageData }) {
  if (!data.serviceCards) return null;
  return (
    <section className="content-section content-section--white">
      <div className="shell"><p className="eyebrow">ONE DISPATCH LINE · MULTIPLE SERVICE TYPES</p><h2>{data.serviceCardsHeading ?? "Explore towing and roadside assistance services."}</h2><p className="section-intro">{data.serviceCardsIntro ?? "Choose the service that most closely describes the situation. Some calls need a tow, while others may be resolved at the roadside. Dispatch will confirm the available option after reviewing the vehicle, location and access conditions."}</p>
        <div className="service-hub-grid">{data.serviceCards.map((item) => <a className="service-hub-card" href={item.href} key={item.href}>{item.image ? <Image slot={item.image} page={data.pageName} kind="card" /> : <div className="service-hub-card__text-media" aria-hidden="true"><span>{item.title.toUpperCase()}</span><strong>24/7</strong></div>}<div><h3>{item.title}</h3><p>{item.description}</p><span>View service details <b aria-hidden="true">↗</b></span></div></a>)}</div>
      </div>
    </section>
  );
}

function MapEmbedPlaceholder({ data }: { data: MarketingPageData }) {
  if (!data.mapEmbedPlaceholder) return null;
  return (
    <section className="content-section content-section--white map-embed-section">
      <div className="shell">
        <p className="eyebrow">MAP &amp; COVERAGE REFERENCE (DEMO)</p>
        <h2>Sample dispatch headquarters &amp; service area.</h2>
        <p className="section-intro">Previewing demo coverage around {siteConfig.mainCity}, {siteConfig.nearbyCities.join(", ")}. Call {siteConfig.phone} to test the sample dispatch line.</p>
        <div className="map-embed-placeholder" role="region" aria-label="Sample service area map card for Example City">
          <img
            src="/images/photos/dispatch-center-crew.jpg"
            alt="Sample 24/7 towing dispatch center monitoring city coverage maps"
            referrerPolicy="no-referrer"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.42 }}
          />
          <div className="map-embed-placeholder__grid" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
          <div className="map-embed-placeholder__pin" aria-hidden="true">⌖</div>
          <div className="map-embed-placeholder__copy">
            <strong>{siteConfig.businessName.toUpperCase()} — DEMO MAP</strong>
            <span>{siteConfig.address}</span>
            <span>Dispatch: {siteConfig.phone} · Covering {siteConfig.mainCity}, {siteConfig.nearbyCities.join(", ")}</span>
          </div>
        </div>
        <p className="fine-print">Sample address and coverage data shown for preview purposes only.</p>
      </div>
    </section>
  );
}


function BlogCards({ data }: { data: MarketingPageData }) {
  if (!data.blogCards?.length) return null;
  return (
    <section className="content-section content-section--white">
      <div className="shell"><p className="eyebrow">ROADSIDE FIELD NOTES</p><h2>Practical roadside safety guides.</h2><p className="section-intro">These starter guides are educational resources, not a substitute for emergency services, local road authority instructions or the vehicle manufacturer's guidance. Check the date and local rules before acting on advice.</p>
        <div className="related-grid">{data.blogCards.map((item) => <article className="related-card" id={item.slug} key={item.slug}><Image slot={item.image} page={data.pageName} kind="related" /><div className="related-card__copy"><span className="eyebrow">{item.category}</span><h3>{item.title}</h3><p>{item.excerpt}</p><a href={`/contact/?topic=${encodeURIComponent(item.title)}`}>Ask dispatch about this situation <b aria-hidden="true">↗</b></a></div></article>)}</div>
      </div>
    </section>
  );
}

function CaseStudySlots({ data }: { data: MarketingPageData }) {
  if (!data.caseStudies?.length) return null;
  return (
    <section className="content-section content-section--white">
      <div className="shell"><p className="eyebrow">DOCUMENTED WORK ONLY</p><h2>Case studies need real job records.</h2><p className="section-intro">The following layouts are evidence slots, not completed stories. Publish a case only after the customer, date, location, vehicle description, service performed and permission to share have been confirmed. Do not add a rescue outcome, time saving or price unless the job record supports it.</p>
        <div className="benefit-grid">{data.caseStudies.map((item) => <article className="benefit-card" key={item.label}><span className="benefit-card__index">{item.label}</span><h3>{item.title}</h3><p>{item.description}</p><Image slot={item.image} page={data.pageName} kind="card" /><ul className="check-list">{item.evidence.map((entry) => <li key={entry}><span aria-hidden="true">□</span>{entry}</li>)}</ul></article>)}</div>
      </div>
    </section>
  );
}

function ContactPanel({ data }: { data: MarketingPageData }) {
  if (!data.contactPanel) return null;
  return (
    <section className="content-section content-section--white">
      <div className="shell contact-extra-grid">
        <div><p className="eyebrow">REQUEST COORDINATION</p><h2>Send dispatch the details needed to assess the call.</h2><p>Use the request form to share a callback number, precise pickup point, vehicle and issue. Submission is not a dispatch confirmation. Wait for a direct response that confirms whether the request can be accepted, the expected charge and the current arrival estimate.</p><p>For an immediate conversation, use the phone number shown in the site header and footer. If anyone is injured, there is an active danger, a fire, a hazardous-material release or a live traffic emergency, contact the appropriate emergency service first.</p></div>
        <div className="contact-form-card"><h3>Request a tow or roadside assessment</h3><p>Required fields are marked. Do not include payment card data or sensitive personal documents.</p><form action="/api/tow-request" method="post" className="contact-request-form">
          <label>Name<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
          <label>Phone number<input name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={30} /></label>
          <label>Pickup location<input name="location" autoComplete="street-address" required minLength={5} maxLength={300} placeholder="Street, highway, direction or map pin" /></label>
          <label>Vehicle<input name="vehicle" required maxLength={120} placeholder="Year, make, model and vehicle type" /></label>
          <label>What happened?<textarea name="issue" rows={4} required minLength={10} maxLength={2000} placeholder="Describe the issue, condition and access restrictions." /></label>
          <label className="form-honeypot" aria-hidden="true">Leave this field empty<input name="company_website" tabIndex={-1} autoComplete="off" /></label>
          <button type="submit" className="button button--primary">Send request details</button>
          <p className="fine-print">The request endpoint must be configured with the email service credentials listed in the README. A submitted form is not an accepted dispatch or a confirmed price.</p>
        </form></div>
      </div>
    </section>
  );
}

function FinalCta({ data }: { data: MarketingPageData }) {
  return <section className="final-cta"><div className="shell final-cta__inner"><div><p className="eyebrow">24/7 DISPATCH · {siteConfig.mainCity}</p><h2>Need a clear next step?</h2><p>Call with your location and vehicle details. Ask dispatch to confirm availability, service scope and the price before a truck is assigned.</p></div><div className="final-cta__actions"><a href={phoneHref} className="final-cta__phone">{phoneLabel}</a><a href="/contact/" className="button button--dark">Request a Tow <span aria-hidden="true">↗</span></a></div></div></section>;
}

export function MarketingPage({ data }: { data: MarketingPageData }) {
  return (
    <>
      <PageStructuredData data={data} />
      <HeroImagePreload data={data} />
      <Breadcrumbs data={data} />
      <Hero data={data} />
      <div className="chevron-divider" aria-hidden="true" />
      <div className="shell"><TrustStrip /></div>
      <QuickAnswer text={data.quickAnswer} />
      <EditorialMeta data={data} />
      <CopySectionView section={data.intro} pageName={data.pageName} index={0} />
      {data.extraSections.map((section, index) => <CopySectionView key={section.heading} section={section} pageName={data.pageName} index={index + 1} />)}
      {data.serviceCards ? <ServiceCards data={data} /> : null}
      {data.blogCards ? <BlogCards data={data} /> : null}
      {data.caseStudies ? <CaseStudySlots data={data} /> : null}
      {data.contactPanel ? <ContactPanel data={data} /> : null}
      <MapEmbedPlaceholder data={data} />
      <ProcessSection data={data} />
      <BenefitsSection data={data} />
      <EquipmentSection data={data} />
      <AreaSection data={data} />
      <ReviewsSection data={data} />
      <FaqSection data={data} />
      <RelatedSection data={data} />
      <FinalCta data={data} />
    </>
  );
}

export function buildMetadata(data: MarketingPageData) {
  const brandSuffix = ` | ${brand}`;
  const title = `${data.title.slice(0, Math.max(1, 60 - brandSuffix.length))}${brandSuffix}`;
  const description = data.description.slice(0, 155);
  const canonicalReady = siteConfig.websiteUrl.startsWith("https://") && !siteConfig.websiteUrl.includes("[");
  return {
    title,
    description,
    ...(canonicalReady ? { alternates: { canonical: data.path } } : {}),
    openGraph: {
      type: "website" as const,
      title,
      description,
      ...(canonicalReady ? { url: `${siteConfig.websiteUrl.replace(/\/$/, "")}${data.path}` } : {}),
      images: [{ url: `/images/${data.ogImage}`, width: 1200, height: 630, alt: `${data.pageName} social graphic` }],
    },
    twitter: { card: "summary_large_image" as const, title, description },
  };
}
