import Link from "next/link";
import { DeletePropertyButton } from "@/components/dashboard/delete-property-button";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

export default async function DashboardPropertiesPage() {
  const session = await getSession();

  if (!session?.user) {
    return null;
  }

  const properties = await prisma.property.findMany({
    where: {
      creatorId: session.user.id
    },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">My Properties</h1>
        <Link href="/dashboard/properties/new" className="rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white">
          Add Property
        </Link>
      </div>
      <div className="rounded-xl border border-brand-100 bg-white">
        {properties.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            You haven&apos;t listed any properties yet.
          </div>
        ) : (
          properties.map((property) => (
            <div key={property.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-100 p-4 last:border-0">
              <div>
                <p className="font-semibold">{property.title}</p>
                <p className="text-sm text-brand-700">{property.locality}, {property.city} | {property.status}</p>
              </div>
              <div className="flex items-center gap-2">
                <Link href={`/dashboard/properties/${property.id}/edit`} className="rounded-md border border-brand-200 px-3 py-1.5 text-xs font-semibold text-brand-700">
                  Edit
                </Link>
                <DeletePropertyButton id={property.id} />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
