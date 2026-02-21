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
    basePath: "/buy",
    params,
    allowlist: ["city", "type"]
  });

  return buildMetadata({
    title: city ? `Buy Property in ${city} | PropVista` : "Buy Property in India | PropVista",
    description: city
      ? `Explore verified flats, villas, plots, and commercial assets in ${city} with real estate insights and transparent pricing.`
      : "Explore verified flats, villas, plots, and commercial assets across India with real estate insights.",
    path: canonicalPath
  });
}

export default async function BuyPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const properties = await getProperties({
    intent: "buy",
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
        <h1 className="text-3xl font-bold">Buy Properties</h1>
        <p className="text-brand-700">Find flats, villas, plots, commercial spaces, and land with advanced filters and verified listings.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <DiscoveryFilters intent="buy" />
        <div>
          <PropertyGrid properties={properties} />
        </div>
      </div>
    </section>
  );
}
