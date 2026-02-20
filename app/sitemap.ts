import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const properties = await prisma.property.findMany({
    select: { slug: true, updatedAt: true }
  });

  const staticRoutes = [
    "",
    "/properties",
    "/contact",
    "/seo/jaipur-real-estate",
    "/seo/jagatpura-properties",
    "/seo/flats-in-jagatpura",
    "/seo/plots-in-jagatpura",
    "/seo/residential-properties-jaipur"
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8
  }));

  const propertyRoutes = properties.map((property) => ({
    url: `${SITE_URL}/properties/${property.slug}`,
    lastModified: property.updatedAt,
    changeFrequency: "daily" as const,
    priority: 0.9
  }));

  return [...staticRoutes, ...propertyRoutes];
}
