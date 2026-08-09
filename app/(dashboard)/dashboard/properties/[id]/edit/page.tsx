import { notFound, redirect } from "next/navigation";
import { PropertyForm } from "@/components/dashboard/property-form";
import type { Route } from "next";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

export default async function EditDashboardPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();

  if (!session?.user) {
    redirect("/login");
  }

  const { id } = await params;
  const property = await prisma.property.findUnique({
    where: { id },
    include: { images: true }
  });

  if (!property) {
    notFound();
  }

  if (property.creatorId !== session.user.id && session.user.role !== "ADMIN") {
     notFound(); // or redirect
  }

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Edit Property</h1>
      <PropertyForm
        initial={{
          ...property,
          images: property.images
        }}
        returnUrl={"/dashboard/properties" as Route}
      />
    </div>
  );
}
