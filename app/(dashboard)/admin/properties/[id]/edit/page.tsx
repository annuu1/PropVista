import { notFound } from "next/navigation";
import { PropertyForm } from "@/components/dashboard/property-form";
import { prisma } from "@/lib/prisma";

export default async function EditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const property = await prisma.property.findUnique({
    where: { id },
    include: { images: true }
  });

  if (!property) {
    notFound();
  }

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Edit Property</h1>
      <PropertyForm
        initial={{
          ...property,
          images: property.images
        }}
      />
    </div>
  );
}
