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
      ? "In Construction"
      : property.possessionStatus === "NEW_LAUNCH"
      ? "New Launch"
      : null;
  const listingLabel = property.listingPurpose === "RENT" ? "For Rent" : "For Sale";

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.015)] hover:shadow-[0_24px_50px_rgba(15,23,42,0.06)] hover:border-slate-200/60 transition-all duration-300 ease-out flex flex-col h-full">
      {/* Image Container with overlays */}
      <Link href={`/properties/${property.slug}`} className="relative block h-56 overflow-hidden bg-slate-100">
        <Image
          src={image}
          alt={property.images[0]?.alt || property.title}
          fill
          className="object-cover transition duration-700 ease-out group-hover:scale-108"
          sizes="(max-width: 768px) 100vw, 33vw"
          priority={property.featured}
        />
        
        {/* Floating Tags Stack (Top Left) */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5 z-10">
          {topLeftTag && (
            <span className="bg-slate-950/75 backdrop-blur-md text-white border border-white/10 text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
              {topLeftTag}
            </span>
          )}
          {property.featured && (
            <span className="bg-emerald-500 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm w-fit">
              Featured
            </span>
          )}
          {property.isReraVerified && (
            <span className="bg-indigo-600 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm w-fit">
              RERA Approved
            </span>
          )}
        </div>

        {/* Floating Favorite Button (Top Right) */}
        <div className="absolute right-3 top-3 z-10">
          <FavoriteButton propertyId={property.id} />
        </div>

        {/* Listing Purpose (Bottom Left) */}
        <div className="absolute bottom-3 left-3 bg-slate-950/70 backdrop-blur-md text-white border border-white/10 text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
          {listingLabel}
        </div>
      </Link>

      {/* Property Details Content */}
      <div className="flex-1 flex flex-col p-4 justify-between">
        <div className="space-y-1.5">
          {/* Price */}
          <div className="text-slate-900 font-extrabold text-xl tracking-tight leading-none">
            {formatINR(property.price)}
          </div>

          {/* Title */}
          <Link
            href={`/properties/${property.slug}`}
            className="line-clamp-2 text-sm font-semibold text-slate-800 hover:text-emerald-600 transition-colors duration-200 leading-snug block"
          >
            {property.title}
          </Link>

          {/* Location */}
          <div className="flex items-center text-xs text-slate-500">
            <MapPin className="mr-1 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
            <span className="truncate">{property.locality}, {property.city}</span>
          </div>
        </div>

        {/* Property Specs pills */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 pt-3 border-t border-slate-100">
          {property.bhk && (
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-50 border border-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600">
              <BedDouble className="h-3 w-3 text-slate-400" /> {property.bhk} BHK
            </span>
          )}
          {property.sizeSqft && (
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-50 border border-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600">
              <Maximize2 className="h-3 w-3 text-slate-400" /> {property.sizeSqft} sqft
            </span>
          )}
          <span className="rounded-md bg-slate-50 border border-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600 capitalize">
            {property.propertyType.toLowerCase()}
          </span>
          {property.manualTags?.slice(0, 1).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-emerald-50 border border-emerald-100/50 px-2 py-1 text-[11px] font-medium text-emerald-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
