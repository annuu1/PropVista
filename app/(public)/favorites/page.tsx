import { redirect } from "next/navigation";
import { PropertyGrid } from "@/components/properties/property-grid";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function FavoritesPage() {
  const session = await getSession();

  if (!session?.user) {
    redirect("/login");
  }

  const favorites = await prisma.favorite.findMany({
    where: { userId: session.user.id },
    include: {
      property: {
        include: { images: true }
      }
    },
    orderBy: { createdAt: "desc" }
  });

  return (
    <section className="section-wrap mt-10 space-y-4">
      <h1 className="text-3xl font-bold">Saved Properties</h1>
      <PropertyGrid properties={favorites.map((item) => item.property)} />
    </section>
  );
}
