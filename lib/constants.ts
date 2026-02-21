export const SITE_NAME = "PropVista Jaipur";

function normalizeSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXTAUTH_URL || "http://localhost:3000";
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;

  try {
    const parsed = new URL(withProtocol);
    return parsed.origin;
  } catch {
    return "http://localhost:3000";
  }
}

export const SITE_URL = normalizeSiteUrl();
export const SITE_DESCRIPTION =
  "Premium real estate platform for properties in Jaipur, Jagatpura, and Akshay Patra with verified listings and fast enquiry support.";

export const NAV_LINKS = [
  { href: "/properties", label: "Properties" },
  { href: "/seo/jaipur-real-estate", label: "Jaipur Real Estate" },
  { href: "/seo/jagatpura-properties", label: "Jagatpura" },
  { href: "/contact", label: "Contact" }
] as const;
