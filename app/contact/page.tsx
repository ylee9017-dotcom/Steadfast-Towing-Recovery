import type { Metadata } from "next";
import { MarketingPage, buildMetadata } from "@/components/marketing-page";
import { contactPage } from "@/lib/batch6-content";

export const metadata: Metadata = buildMetadata(contactPage);

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ request?: string }> }) {
  const { request } = await searchParams;
  const message = request === "sent"
    ? "Your request details were sent. This is not dispatch confirmation; wait for a representative to confirm service, price and estimated arrival."
    : request === "not-configured"
      ? "The online request inbox is not configured yet. Please call the published phone number instead."
      : request === "delivery-error"
        ? "The request could not be delivered. Please call the published phone number so dispatch can review your details."
        : request === "invalid"
          ? "Please complete each required field with valid details and submit again."
          : "";
  return <><MarketingPage data={contactPage} />{message ? <div className="form-status" role="status">{message}</div> : null}</>;
}
