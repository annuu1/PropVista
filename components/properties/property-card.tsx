import { PropertyType } from "@prisma/client";
import { BedDouble, MapPin, Maximize2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FavoriteButton } from "@/components/properties/favorite-button";
import { Badge } from "@/components/ui/badge";
import { formatINR } from "@/lib/utils";

type PropertyCardProps = {
  property: {
    id: string;
    title: string;
    slug: string;
    price: number;
    locality: string;
    city: string;
    bhk: number | null;
    sizeSqft: number | null;
    propertyType: PropertyType;
    featured: boolean;
    images: { url: string; alt: string }[];
  };
};

export function PropertyCard({ property }: PropertyCardProps) {
  const image = property.images[0]?.url || "https://images.unsplash.com/photo-1568605114967-8130f3a36994";

  return (
    <article className="group overflow-hidden rounded-2xl border border-white/60 bg-white/85 shadow-card backdrop-blur transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/properties/${property.slug}`} className="relative block h-56">
        <Image src={image} alt={property.images[0]?.alt || property.title} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
        {property.featured && <Badge className="absolute left-3 top-3 bg-accent-500 text-white">Featured</Badge>}
      </Link>
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-lg font-bold text-brand-900">{formatINR(property.price)}</p>
          <FavoriteButton propertyId={property.id} />
        </div>
        <Link href={`/properties/${property.slug}`} className="line-clamp-2 text-base font-semibold text-brand-900 hover:text-brand-700">
          {property.title}
        </Link>
        <div className="flex items-center text-sm text-brand-700">
          <MapPin className="mr-1 h-4 w-4" /> {property.locality}, {property.city}
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs text-brand-700">
          {property.bhk && (
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-1">
              <BedDouble className="h-3.5 w-3.5" /> {property.bhk} BHK
            </span>
          )}
          {property.sizeSqft && (
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-1">
              <Maximize2 className="h-3.5 w-3.5" /> {property.sizeSqft} sqft
            </span>
          )}
          <span className="rounded-full bg-brand-50 px-2 py-1">{property.propertyType.toLowerCase()}</span>
        </div>
      </div>
    </article>
  );
}
