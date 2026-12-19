/**
 * Replace every bracketed value with verified business information before launch.
 * Do not publish placeholder credentials, response times, reviews, or contact details.
 */
export const siteConfig = {
  businessName: "[BUSINESS NAME]",
  phone: "[PHONE]",
  mainCity: "[CITY, STATE]",
  nearbyCities: ["[CITY 2]", "[CITY 3]", "[CITY 4]"],
  address: "Service-area business",
  yearsInBusiness: "[X]",
  licensedAndInsured: "[yes/no]",
  averageResponseTime: "[XX minutes]",
  hours: "24/7",
  websiteUrl: "[CANONICAL WEBSITE URL]",
  logoPath: "/brand/logo.svg",
  geo: { latitude: "", longitude: "" },
  googleReviewUrl: "[GOOGLE REVIEW LINK]",
  socialLinks: {
    facebook: "[FACEBOOK URL]",
    instagram: "[INSTAGRAM URL]",
    linkedin: "[LINKEDIN URL]",
  },
  paymentMethods: "[CONFIRM ACCEPTED PAYMENT METHODS]",
} as const;

export const displayAddress = siteConfig.address === "Service-area business"
  ? `Service-area business · ${siteConfig.mainCity}`
  : siteConfig.address;

export const phoneDigits = siteConfig.phone.replace(/[^\d+]/g, "");
export const phoneHref = /^\+?\d{7,15}$/.test(phoneDigits) ? `tel:${phoneDigits}` : "/contact/";
