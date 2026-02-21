import { ListingPurpose, PossessionStatus, PropertyType } from "@prisma/client";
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
    listingPurpose: ListingPurpose;
    possessionStatus: PossessionStatus | null;
    isReraVerified: boolean;
    manualTags: string[];
    priceLabel: string | null;
    featured: boolean;
    images: { url: string; alt: string }[];
  };
};

export function PropertyCard({ property }: PropertyCardProps) {
  const image = property.images[0]?.url || "https://images.unsplash.com/photo-1568605114967-8130f3a36994";
  const topLeftTag =
    property.possessionStatus === "READY_TO_MOVE"
      ? "Ready to Move"
      : property.possessionStatus === "UNDER_CONSTRUCTION"
      ? "Under Construction"
      : property.possessionStatus === "NEW_LAUNCH"
      ? "New Launch"
      : null;
  const listingLabel = property.listingPurpose === "RENT" ? "For Rent" : "For Sale";

  return (
    <article className="group overflow-hidden rounded-2xl border border-white/60 bg-white/85 shadow-card backdrop-blur transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/properties/${property.slug}`} className="relative block h-56">
        <Image src={image} alt={property.images[0]?.alt || property.title} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
        {topLeftTag && <Badge className="absolute left-3 top-3 bg-white/95 text-brand-900">{topLeftTag}</Badge>}
        {property.featured && <Badge className="absolute left-3 top-11 bg-accent-500 text-white">Featured</Badge>}
        {property.isReraVerified && <Badge className="absolute right-3 top-3 bg-brand-900 text-white">RERA</Badge>}
        <div className="absolute bottom-3 left-3 rounded-full bg-brand-900/90 px-3 py-1 text-xs font-semibold text-white">{listingLabel}</div>
        <div className="absolute bottom-3 right-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand-900">
          {property.priceLabel || formatINR(property.price)}
        </div>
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
          {property.manualTags?.slice(0, 2).map((tag) => (
            <span key={tag} className="rounded-full bg-accent-500/15 px-2 py-1 text-accent-600">{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
