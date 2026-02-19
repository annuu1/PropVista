export const SITE_NAME = "PropVista Jaipur";
export const SITE_URL = process.env.NEXTAUTH_URL || "http://localhost:3000";
export const SITE_DESCRIPTION =
  "Premium real estate platform for properties in Jaipur, Jagatpura, and Akshay Patra with verified listings and fast enquiry support.";

export const NAV_LINKS = [
  { href: "/properties", label: "Properties" },
  { href: "/seo/jaipur-real-estate", label: "Jaipur Real Estate" },
  { href: "/seo/jagatpura-properties", label: "Jagatpura" },
  { href: "/contact", label: "Contact" }
] as const;
