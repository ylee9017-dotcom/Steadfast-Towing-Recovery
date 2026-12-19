import { locationNavigation, serviceNavigation } from "@/lib/navigation";
import { displayAddress, phoneHref, siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const socials = Object.entries(siteConfig.socialLinks).filter(([, url]) => /^https?:\/\//i.test(url) && !url.includes("["));
  const reviewUrlIsReady = /^https?:\/\//i.test(siteConfig.googleReviewUrl) && !siteConfig.googleReviewUrl.includes("[");
  return (
    <footer className="site-footer">
      <div className="site-footer__top shell">
        <div className="site-footer__identity">
          <a className="brand-lockup brand-lockup--footer" href="/">
            <span className="brand-lockup__mark" aria-hidden="true">
              <svg viewBox="0 0 44 44"><path d="M5 9h13l8 13-8 13H5l8-13L5 9Z" /><path d="M22 9h13l8 13-8 13H22l8-13-8-13Z" /></svg>
            </span>
            <span className="brand-lockup__text"><strong>{siteConfig.businessName}</strong><small>TOWING &amp; ROADSIDE ASSISTANCE</small></span>
          </a>
          <p>24/7 towing and roadside assistance across {siteConfig.mainCity} and the surrounding service area.</p>
          <a className="footer-phone" href={phoneHref}>{siteConfig.phone}</a>
          <p className="footer-address">{displayAddress}</p>
          <p className="footer-hours">Dispatch hours: <strong>24/7</strong></p>
        </div>

        <div className="site-footer__column">
          <h2>Services</h2>
          <ul>{serviceNavigation.map((item) => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}</ul>
        </div>

        <div className="site-footer__column">
          <h2>Service Areas</h2>
          <ul>
            <li><a href="/service-areas/">All service areas</a></li>
            {locationNavigation.map((item) => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}
          </ul>
          <h2 className="site-footer__subheading">Company</h2>
          <ul>
            <li><a href="/about/">About us</a></li>
            <li><a href="/towing-prices/">Towing prices guide</a></li>
            <li><a href="/reviews/">Reviews &amp; case studies</a></li>
            <li><a href="/blog/">Roadside safety hub</a></li>
            <li><a href="/contact/">Contact / request a tow</a></li>
          </ul>
        </div>

        <div className="site-footer__column site-footer__column--contact">
          <h2>Need roadside help?</h2>
          <p>Tell dispatch where you are, what you drive, and what happened. Service availability and pricing are confirmed before a truck is sent.</p>
          <a className="button button--primary" href={phoneHref}>Call Now</a>
          <a className="footer-request-link" href="/contact/">Or request a tow online <span aria-hidden="true">↗</span></a>
          {socials.length ? <div className="footer-socials" aria-label="Social media links">{socials.map(([name, url]) => <a href={url} aria-label={name} key={name} rel="noopener noreferrer" target="_blank">{name.slice(0, 2).toUpperCase()}</a>)}</div> : null}
          {reviewUrlIsReady ? <a className="footer-review-link" href={siteConfig.googleReviewUrl} target="_blank" rel="noopener noreferrer">Review us on Google</a> : <span className="footer-review-link footer-review-link--placeholder">[GOOGLE REVIEW LINK — ADD AFTER VERIFICATION]</span>}
        </div>
      </div>
      <div className="site-footer__bottom">
        <div className="shell site-footer__bottom-inner">
          <span>© {new Date().getFullYear()} {siteConfig.businessName}. All rights reserved.</span>
          <div><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a><a href="/faq/">FAQs</a></div>
        </div>
      </div>
    </footer>
  );
}
