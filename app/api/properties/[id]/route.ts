import { Role } from "@prisma/client";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { generateUniquePropertySlug } from "@/lib/slug";
import { propertySchema } from "@/lib/validations";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = await prisma.property.findUnique({
    where: { id },
    include: { images: true }
  });

  if (!property) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(property);
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  if (session.user.role !== Role.ADMIN) {
    const existing = await prisma.property.findUnique({
      where: { id },
      select: { creatorId: true }
    });
    if (!existing || existing.creatorId !== session.user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }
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

  const property = await prisma.property.update({
    where: { id },
    data: {
      title: parsed.data.title,
      slug: await generateUniquePropertySlug(parsed.data.title, id),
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
      images: {
        deleteMany: {},
        create: parsed.data.imageUrls.map((url, idx) => ({
          url,
          alt: parsed.data.imageAlts[idx] || parsed.data.title
        }))
      }
    },
    include: { images: true }
  });

  return NextResponse.json(property);
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  if (session.user.role !== Role.ADMIN) {
    const existing = await prisma.property.findUnique({
      where: { id },
      select: { creatorId: true }
    });
    if (!existing || existing.creatorId !== session.user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }
  }

  await prisma.property.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
