import type { Metadata } from "next";
import { PropertyType } from "@prisma/client";
import { PropertyGrid } from "@/components/properties/property-grid";
import { SearchFilters } from "@/components/properties/search-filters";
import { buildMetadata } from "@/lib/seo";
import { getProperties } from "@/lib/properties";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}): Promise<Metadata> {
  const params = await searchParams;
  const city = params.city?.trim();
  const title = city ? `Properties in ${city} | India Property Search | PropVista` : "Properties in Jaipur Rajasthan | PropVista";
  const description = city
    ? `Browse verified flats, plots, villas, and commercial spaces in ${city} with PropVista real estate insights and Rajasthan rentals intelligence.`
    : "Browse verified flats, plots, villas, and commercial properties in Jaipur with dedicated Jagatpura inventory.";

  return buildMetadata({
    title,
    description,
    path: city ? `/properties?city=${encodeURIComponent(city)}` : "/properties"
  });
}

export default async function PropertiesPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const properties = await getProperties({
    q: params.q,
    city: params.city,
    type: params.type as PropertyType | undefined,
    minPrice: params.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
    bhk: params.bhk ? Number(params.bhk) : undefined,
    intent: params.intent as "buy" | "rent" | "projects" | undefined,
    possession: params.possession as "new-launches" | "under-construction" | "ready-to-move" | undefined
  });

  const headingCity = params.city?.trim() || "Jaipur";

  return (
    <section className="section-wrap mt-10 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Properties in {headingCity}</h1>
        <p className="text-brand-700">
          Explore premium homes and plots with India property search insights, verified inventory, and city-specific market intelligence.
        </p>
      </div>
      <SearchFilters />
      <PropertyGrid properties={properties} />
    </section>
  );
}
