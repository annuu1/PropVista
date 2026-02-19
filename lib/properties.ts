import { Prisma, PropertyType } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type PropertyFilters = {
  q?: string;
  locality?: string;
  type?: PropertyType;
  minPrice?: number;
  maxPrice?: number;
  bhk?: number;
};

export async function getProperties(filters: PropertyFilters = {}) {
  const where: Prisma.PropertyWhereInput = {
    ...(filters.q
      ? {
          OR: [
            { title: { contains: filters.q, mode: "insensitive" } },
            { locality: { contains: filters.q, mode: "insensitive" } },
            { city: { contains: filters.q, mode: "insensitive" } }
          ]
        }
      : {}),
    ...(filters.locality ? { locality: { contains: filters.locality, mode: "insensitive" } } : {}),
    ...(filters.type ? { propertyType: filters.type } : {}),
    ...(filters.bhk ? { bhk: filters.bhk } : {}),
    ...(filters.minPrice || filters.maxPrice
      ? {
          price: {
            ...(filters.minPrice ? { gte: filters.minPrice } : {}),
            ...(filters.maxPrice ? { lte: filters.maxPrice } : {})
          }
        }
      : {}),
    status: "AVAILABLE"
  };

  return prisma.property.findMany({
    where,
    include: {
      images: true,
      _count: { select: { favorites: true } }
    },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }]
  });
}

export async function getPropertyBySlug(slug: string) {
  return prisma.property.findUnique({
    where: { slug },
    include: {
      images: true,
      enquiries: {
        take: 3,
        orderBy: { createdAt: "desc" }
      }
    }
  });
}

export async function getSimilarProperties(propertyId: string, locality: string) {
  return prisma.property.findMany({
    where: {
      id: { not: propertyId },
      locality,
      status: "AVAILABLE"
    },
    include: {
      images: true
    },
    take: 3
  });
}

export async function getFeaturedProperties() {
  return prisma.property.findMany({
    where: {
      featured: true,
      status: "AVAILABLE"
    },
    include: { images: true },
    take: 6,
    orderBy: { createdAt: "desc" }
  });
}
