import { Role } from "@prisma/client";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { generateUniquePropertySlug } from "@/lib/slug";
import { propertySchema } from "@/lib/validations";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || undefined;
  const city = searchParams.get("city") || undefined;

  const properties = await prisma.property.findMany({
    where: {
      status: "AVAILABLE",
      ...(city ? { city: { equals: city, mode: "insensitive" } } : {}),
      ...(q
        ? {
            OR: [
              { title: { contains: q, mode: "insensitive" } },
              { locality: { contains: q, mode: "insensitive" } },
              { city: { contains: q, mode: "insensitive" } }
            ]
          }
        : {})
    },
    include: { images: true },
    orderBy: { createdAt: "desc" }
  });

  return NextResponse.json(properties);
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session?.user || session.user.role !== Role.ADMIN) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await request.json();
  const parsed = propertySchema.safeParse(payload);

  if (!parsed.success) {
    const flattened = parsed.error.flatten();
    return NextResponse.json(
      { error: flattened.formErrors[0] || "Validation failed", fieldErrors: flattened.fieldErrors },
      { status: 400 }
    );
  }

  const slug = await generateUniquePropertySlug(parsed.data.title);

  const property = await prisma.property.create({
    data: {
      title: parsed.data.title,
      slug,
      description: parsed.data.description,
      price: parsed.data.price,
      area: parsed.data.area,
      city: parsed.data.city,
      locality: parsed.data.locality,
      fullAddress: parsed.data.fullAddress,
      listingPurpose: parsed.data.listingPurpose,
      propertyType: parsed.data.propertyType,
      possessionStatus: parsed.data.possessionStatus,
      isReraVerified: parsed.data.isReraVerified,
      manualTags: parsed.data.manualTags,
      priceLabel: parsed.data.priceLabel,
      bhk: parsed.data.bhk,
      sizeSqft: parsed.data.sizeSqft,
      amenities: parsed.data.amenities,
      latitude: parsed.data.latitude,
      longitude: parsed.data.longitude,
      status: parsed.data.status,
      featured: parsed.data.featured,
      seoMetaTitle: parsed.data.seoMetaTitle,
      seoMetaDescription: parsed.data.seoMetaDescription,
      creatorId: session.user.id,
      images: {
        create: parsed.data.imageUrls.map((url, idx) => ({
          url,
          alt: parsed.data.imageAlts[idx] || parsed.data.title
        }))
      }
    },
    include: { images: true }
  });

  return NextResponse.json(property, { status: 201 });
}
