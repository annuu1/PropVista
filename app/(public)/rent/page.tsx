import type { Metadata } from "next";
import { DiscoveryFilters } from "@/components/properties/discovery-filters";
import { PropertyGrid } from "@/components/properties/property-grid";
import { getProperties, parsePropertyTypeParam } from "@/lib/properties";
import { buildFacetCanonicalPath, buildMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}): Promise<Metadata> {
  const params = await searchParams;
  const city = params.city?.trim();
  const canonicalPath = buildFacetCanonicalPath({
    basePath: "/rent",
    params,
    allowlist: ["city", "type", "category"]
  });

  return buildMetadata({
    title: city ? `Rent Property in ${city} | PropVista` : "Rent Property in India | PropVista",
    description: city
      ? `Browse flats, PG/hostel options, and commercial rentals in ${city} with trusted market insights.`
      : "Browse flats, PG/hostel options, and commercial rentals across India with trusted market insights.",
    path: canonicalPath
  });
}

export default async function RentPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const properties = await getProperties({
    intent: "rent",
    q: params.q,
    city: params.city,
    type: parsePropertyTypeParam(params.type),
    category: params.category,
    furnishing: params.furnishing as "furnished" | "semi-furnished" | "unfurnished" | undefined,
    possession: params.possession as "new-launches" | "under-construction" | "ready-to-move" | undefined,
    sort: params.sort as "latest" | "price_asc" | "price_desc" | undefined,
    minPrice: params.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
    bhk: params.bhk ? Number(params.bhk) : undefined
  });

  return (
    <section className="section-wrap mt-10 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Rent Properties</h1>
        <p className="text-brand-700">Discover rental flats, PG/hostel options, and commercial spaces with pricing and location intelligence.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <DiscoveryFilters intent="rent" />
        <div>
          <PropertyGrid properties={properties} />
        </div>
      </div>
    </section>
  );
}
