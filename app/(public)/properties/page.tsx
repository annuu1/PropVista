import type { Metadata } from "next";
import { PropertyType } from "@prisma/client";
import { PropertyGrid } from "@/components/properties/property-grid";
import { SearchFilters } from "@/components/properties/search-filters";
import { buildMetadata } from "@/lib/seo";
import { getProperties } from "@/lib/properties";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "Properties in Jaipur Rajasthan | PropVista",
  description: "Browse verified flats, plots, villas, and commercial properties in Jaipur with dedicated Jagatpura inventory.",
  path: "/properties"
});

export default async function PropertiesPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const properties = await getProperties({
    q: params.q,
    type: params.type as PropertyType | undefined,
    minPrice: params.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
    bhk: params.bhk ? Number(params.bhk) : undefined
  });

  return (
    <section className="section-wrap mt-10 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Properties in Jaipur</h1>
        <p className="text-brand-700">Explore premium homes and plots in Jagatpura, Akshay Patra, and nearby high-growth localities.</p>
      </div>
      <SearchFilters />
      <PropertyGrid properties={properties} />
    </section>
  );
}
