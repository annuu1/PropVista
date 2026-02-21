import { ListingPurpose, PossessionStatus, Prisma, PropertyType } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type PropertyFilters = {
  q?: string;
  city?: string;
  category?: string;
  locality?: string;
  type?: PropertyType;
  furnishing?: "furnished" | "semi-furnished" | "unfurnished";
  possession?: "new-launches" | "under-construction" | "ready-to-move";
  sort?: "latest" | "price_asc" | "price_desc";
  intent?: "buy" | "rent" | "projects";
  minPrice?: number;
  maxPrice?: number;
  bhk?: number;
};

export async function getProperties(filters: PropertyFilters = {}) {
  const intentTypeMap: Record<NonNullable<PropertyFilters["intent"]>, PropertyType[]> = {
    buy: [PropertyType.FLAT, PropertyType.VILLA, PropertyType.PLOT, PropertyType.COMMERCIAL],
    rent: [PropertyType.FLAT, PropertyType.VILLA, PropertyType.COMMERCIAL],
    projects: [PropertyType.FLAT, PropertyType.VILLA, PropertyType.COMMERCIAL]
  };
  const intentPurposeMap: Record<NonNullable<PropertyFilters["intent"]>, ListingPurpose> = {
    buy: ListingPurpose.SALE,
    rent: ListingPurpose.RENT,
    projects: ListingPurpose.SALE
  };

  const possessionEnumMap: Record<NonNullable<PropertyFilters["possession"]>, PossessionStatus> = {
    "new-launches": PossessionStatus.NEW_LAUNCH,
    "under-construction": PossessionStatus.UNDER_CONSTRUCTION,
    "ready-to-move": PossessionStatus.READY_TO_MOVE
  };

  const furnishingAmenityMap: Record<NonNullable<PropertyFilters["furnishing"]>, string[]> = {
    furnished: ["furnished", "fully furnished"],
    "semi-furnished": ["semi furnished", "semi-furnished"],
    unfurnished: ["unfurnished"]
  };

  const possessionWhere = filters.possession ? { possessionStatus: possessionEnumMap[filters.possession] } : {};

  const categoryWhere =
    filters.category === "pg-hostel"
      ? {
          OR: [
            { title: { contains: "pg", mode: "insensitive" as const } },
            { title: { contains: "hostel", mode: "insensitive" as const } },
            { description: { contains: "pg", mode: "insensitive" as const } },
            { description: { contains: "hostel", mode: "insensitive" as const } }
          ]
        }
      : {};

  const where: Prisma.PropertyWhereInput = {
    ...(filters.intent ? { propertyType: { in: intentTypeMap[filters.intent] } } : {}),
    ...(filters.intent ? { listingPurpose: intentPurposeMap[filters.intent] } : {}),
    ...(filters.q
      ? {
          OR: [
            { title: { contains: filters.q, mode: "insensitive" } },
            { locality: { contains: filters.q, mode: "insensitive" } },
            { city: { contains: filters.q, mode: "insensitive" } }
          ]
        }
      : {}),
    ...(filters.city ? { city: { equals: filters.city, mode: "insensitive" } } : {}),
    ...(filters.locality ? { locality: { contains: filters.locality, mode: "insensitive" } } : {}),
    ...(filters.type ? { propertyType: filters.type } : {}),
    ...(filters.furnishing ? { amenities: { hasSome: furnishingAmenityMap[filters.furnishing] } } : {}),
    ...(filters.bhk ? { bhk: filters.bhk } : {}),
    ...(filters.minPrice || filters.maxPrice
      ? {
          price: {
            ...(filters.minPrice ? { gte: filters.minPrice } : {}),
            ...(filters.maxPrice ? { lte: filters.maxPrice } : {})
          }
        }
      : {}),
    ...possessionWhere,
    ...categoryWhere,
    status: "AVAILABLE"
  };

  const orderBy: Prisma.PropertyOrderByWithRelationInput[] =
    filters.sort === "price_asc"
      ? [{ price: "asc" }, { createdAt: "desc" }]
      : filters.sort === "price_desc"
      ? [{ price: "desc" }, { createdAt: "desc" }]
      : [{ featured: "desc" }, { createdAt: "desc" }];

  return prisma.property.findMany({
    where,
    include: {
      images: true,
      _count: { select: { favorites: true } }
    },
    orderBy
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

export async function getHeaderLocations() {
  const rows = await prisma.property.findMany({
    where: {
      status: "AVAILABLE",
      city: { not: "" }
    },
    select: { city: true },
    distinct: ["city"],
    orderBy: { city: "asc" }
  });

  return rows.map((row) => row.city.trim()).filter(Boolean);
}

export function parsePropertyTypeParam(value?: string): PropertyType | undefined {
  if (!value) return undefined;
  const normalized = value.trim().toLowerCase();

  if (normalized === "flat") return PropertyType.FLAT;
  if (normalized === "villa") return PropertyType.VILLA;
  if (normalized === "plot" || normalized === "land") return PropertyType.PLOT;
  if (normalized === "commercial") return PropertyType.COMMERCIAL;

  return undefined;
}
