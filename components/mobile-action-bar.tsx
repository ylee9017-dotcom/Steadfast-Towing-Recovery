import { phoneHref } from "@/lib/site-config";

export function MobileActionBar() {
  return (
    <div className="mobile-action-bar" aria-label="Quick contact actions">
      <a className="button button--primary" href={phoneHref}>Call Now</a>
      <a className="button button--light-outline" href="/contact/">Request a Tow</a>
    </div>
  );
}
