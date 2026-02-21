import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";

export function buildMetadata({
  title,
  description,
  path
}: {
  title: string;
  description?: string;
  path?: string;
}): Metadata {
  const metaDescription = description || SITE_DESCRIPTION;
  const canonical = `${SITE_URL}${path || ""}`;

  return {
    title,
    description: metaDescription,
    alternates: {
      canonical
    },
    openGraph: {
      title,
      description: metaDescription,
      url: canonical,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: metaDescription
    }
  };
}

export function propertySchemaJsonLd(property: {
  title: string;
  description: string;
  slug: string;
  price: number;
  city: string;
  locality: string;
  images: { url: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: property.title,
    description: property.description,
    image: property.images.map((img) => img.url),
    address: {
      "@type": "PostalAddress",
      addressLocality: property.locality,
      addressRegion: "Rajasthan",
      addressCountry: "IN",
      addressCity: property.city
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: property.price,
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/properties/${property.slug}`
    }
  };
}

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: SITE_NAME,
  areaServed: ["Jaipur", "Jagatpura", "Rajasthan"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    postalCode: "302017",
    addressCountry: "IN"
  },
  telephone: "+91-98765-43210",
  url: SITE_URL
};

export function buildFacetCanonicalPath({
  basePath,
  params,
  allowlist
}: {
  basePath: string;
  params: Record<string, string | undefined>;
  allowlist: string[];
}) {
  const canonicalParams = new URLSearchParams();

  allowlist.forEach((key) => {
    const value = params[key];
    if (value) canonicalParams.set(key, value);
  });

  const query = canonicalParams.toString();
  return query ? `${basePath}?${query}` : basePath;
}
