export const primaryNavigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: "Service Areas", href: "/service-areas/" },
  { label: "About", href: "/about/" },
  { label: "FAQs", href: "/faq/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const serviceNavigation = [
  { label: "Emergency Towing", href: "/emergency-towing/" },
  { label: "Flatbed Towing", href: "/flatbed-towing/" },
  { label: "Heavy-Duty Towing", href: "/heavy-duty-towing/" },
  { label: "Long-Distance Towing", href: "/long-distance-towing/" },
  { label: "Motorcycle Towing", href: "/motorcycle-towing/" },
  { label: "Accident Recovery & Winching", href: "/accident-recovery-winching/" },
  { label: "Roadside Assistance", href: "/roadside-assistance/" },
  { label: "Jump Start & Battery Service", href: "/jump-start-battery-service/" },
  { label: "Flat Tire Change", href: "/flat-tire-change/" },
  { label: "Lockout Service", href: "/lockout-service/" },
  { label: "Fuel Delivery", href: "/fuel-delivery/" },
  { label: "Fleet & Commercial Accounts", href: "/fleet-commercial-towing/" },
] as const;

export const locationNavigation = [
  { label: "[CITY, STATE]", href: "/towing-city-1/" },
  { label: "[CITY 2]", href: "/towing-city-2/" },
  { label: "[CITY 3]", href: "/towing-city-3/" },
] as const;
