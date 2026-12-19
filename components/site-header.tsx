import { primaryNavigation } from "@/lib/navigation";
import { displayAddress, phoneHref, siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="site-header__inner shell">
        <a className="brand-lockup" href="/" aria-label={`${siteConfig.businessName} home`}>
          <span className="brand-lockup__mark" aria-hidden="true">
            <svg viewBox="0 0 44 44" role="img">
              <path d="M5 9h13l8 13-8 13H5l8-13L5 9Z" />
              <path d="M22 9h13l8 13-8 13H22l8-13-8-13Z" />
            </svg>
          </span>
          <span className="brand-lockup__text">
            <strong>{siteConfig.businessName}</strong>
            <small>TOWING &amp; ROADSIDE ASSISTANCE</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {primaryNavigation.map((item) => (
            <a href={item.href} key={item.href}>{item.label}</a>
          ))}
        </nav>

        <div className="site-header__actions">
          <span className="header-area">{displayAddress}</span>
          <a className="header-phone" href={phoneHref} aria-label={`Call ${siteConfig.businessName} at ${siteConfig.phone}`}>
            <span className="header-phone__icon" aria-hidden="true">↗</span>
            <span>{siteConfig.phone}</span>
          </a>
          <a className="button button--primary button--header" href="/contact/">Request a Tow</a>
        </div>
      </div>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {primaryNavigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
      </nav>
    </header>
  );
}
