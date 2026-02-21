import { PropertyCard } from "@/components/properties/property-card";

export function PropertyGrid({
  properties
}: {
  properties: Array<{
    id: string;
    title: string;
    slug: string;
    price: number;
    locality: string;
    city: string;
    bhk: number | null;
    sizeSqft: number | null;
    propertyType: "FLAT" | "PLOT" | "VILLA" | "COMMERCIAL";
    listingPurpose: "SALE" | "RENT";
    possessionStatus: "NEW_LAUNCH" | "UNDER_CONSTRUCTION" | "READY_TO_MOVE" | null;
    isReraVerified: boolean;
    manualTags: string[];
    priceLabel: string | null;
    featured: boolean;
    images: { url: string; alt: string }[];
  }>;
}) {
  if (!properties.length) {
    return <p className="rounded-xl border border-dashed border-brand-200 p-8 text-center text-brand-700">No properties found for selected filters.</p>;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}
