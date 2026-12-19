/**
 * Clearly-marked sample/demo business information for preview purposes.
 * Replace with verified live business details before public launch.
 */
export const siteConfig = {
  businessName: "Demo Towing & Recovery",
  phone: "(123) 456-7890",
  mainCity: "Example City, XX",
  nearbyCities: ["Sampletown", "Testville", "Fakeburg"],
  address: "1234 Example Street, Suite 100, Example City, XX 00000",
  yearsInBusiness: "12",
  licensedAndInsured: "Yes",
  averageResponseTime: "25 min",
  hours: "24/7",
  websiteUrl: "https://example.com",
  logoPath: "/brand/logo.svg",
  geo: { latitude: "37.7749", longitude: "-122.4194" },
  googleReviewUrl: "https://example.com/reviews",
  socialLinks: {
    facebook: "https://example.com/facebook",
    instagram: "https://example.com/instagram",
    linkedin: "https://example.com/linkedin",
  },
  paymentMethods: "Cash, Visa, Mastercard, Debit (Demo)",
} as const;

export const displayAddress = siteConfig.address;

export const phoneDigits = siteConfig.phone.replace(/[^\d+]/g, "");
export const phoneHref = /^\+?\d{7,15}$/.test(phoneDigits) ? `tel:${phoneDigits}` : "/contact/";
