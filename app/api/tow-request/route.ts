import { NextResponse } from "next/server";

const text = (form: FormData, key: string, max: number) => String(form.get(key) ?? "").trim().slice(0, max);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const form = await request.formData();
  const origin = new URL(request.url).origin;
  const redirect = (status: string) => NextResponse.redirect(new URL(`/contact/?request=${status}`, origin), 303);

  // Honeypot: silently accept bot submissions without sending mail.
  if (text(form, "company_website", 200)) return redirect("sent");

  const name = text(form, "name", 100);
  const phone = text(form, "phone", 30);
  const location = text(form, "location", 300);
  const vehicle = text(form, "vehicle", 120);
  const issue = text(form, "issue", 2000);
  if (name.length < 2 || phone.length < 7 || location.length < 5 || vehicle.length < 2 || issue.length < 10) {
    return redirect("invalid");
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.TOW_REQUEST_TO_EMAIL;
  const from = process.env.TOW_REQUEST_FROM_EMAIL;
  if (!apiKey || !to || !from || !emailPattern.test(to) || !emailPattern.test(from)) {
    return redirect("not-configured");
  }

  const message = [
    "New towing / roadside request",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Pickup location: ${location}`,
    `Vehicle: ${vehicle}`,
    `Issue: ${issue}`,
    "\nThis is an enquiry only. Confirm availability, scope, price and arrival directly with the customer.",
  ].join("\n");

  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject: "New tow / roadside request", text: message }),
      cache: "no-store",
    });
    if (!result.ok) return redirect("delivery-error");
    return redirect("sent");
  } catch {
    return redirect("delivery-error");
  }
}
