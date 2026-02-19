import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function AdminOverviewPage() {
  const [properties, enquiries, users, featured] = await Promise.all([
    prisma.property.count(),
    prisma.enquiry.count(),
    prisma.user.count(),
    prisma.property.count({ where: { featured: true } })
  ]);

  const latestProperties = await prisma.property.findMany({
    take: 8,
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard Overview</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Total Properties", properties],
          ["Total Enquiries", enquiries],
          ["Users", users],
          ["Featured", featured]
        ].map(([label, value]) => (
          <article key={label} className="rounded-xl border border-brand-100 bg-white p-5">
            <p className="text-sm text-brand-700">{label}</p>
            <p className="mt-1 text-2xl font-bold">{value}</p>
          </article>
        ))}
      </div>
      <div className="rounded-xl border border-brand-100 bg-white p-5">
        <h2 className="text-xl font-semibold">Recent Listings</h2>
        <div className="mt-3 space-y-2 text-sm">
          {latestProperties.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-md bg-brand-50 p-3">
              <span>{item.title}</span>
              <Link href={`/admin/properties/${item.id}/edit`} className="font-semibold text-brand-700">
                Edit
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
