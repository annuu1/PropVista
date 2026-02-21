import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Breadcrumbs } from "@/components/properties/breadcrumbs";
import { PropertyGrid } from "@/components/properties/property-grid";
import { Badge } from "@/components/ui/badge";
import { getPropertyBySlug, getSimilarProperties } from "@/lib/properties";
import { SITE_URL } from "@/lib/constants";
import { formatINR } from "@/lib/utils";
import { propertySchemaJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    return {
      title: "Property Not Found"
    };
  }

  return {
    title: property.seoMetaTitle || `${property.title} | PropVista Jaipur`,
    description: property.seoMetaDescription || property.description.slice(0, 156),
    alternates: {
      canonical: `${SITE_URL}/properties/${property.slug}`
    },
    openGraph: {
      title: property.seoMetaTitle || property.title,
      description: property.seoMetaDescription || property.description.slice(0, 156),
      images: property.images.slice(0, 1).map((img) => ({ url: img.url, alt: img.alt }))
    }
  };
}

export default async function PropertyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const similar = await getSimilarProperties(property.id, property.locality);
  const schema = propertySchemaJsonLd(property);

  return (
    <section className="section-wrap mt-8 space-y-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Properties", href: "/properties" },
          { label: property.title }
        ]}
      />
      <div className="grid gap-6 lg:grid-cols-[1.9fr_1fr]">
        <div className="space-y-4">
          <div className="relative h-[350px] overflow-hidden rounded-2xl">
            <Image
              src={property.images[0]?.url || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"}
              alt={property.images[0]?.alt || property.title}
              fill
              className="object-cover"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {property.images.slice(1, 5).map((image) => (
              <div key={image.id} className="relative h-40 overflow-hidden rounded-xl">
                <Image src={image.url} alt={image.alt} fill className="object-cover" />
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-brand-100 bg-white p-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{property.listingPurpose === "RENT" ? "for rent" : "for sale"}</Badge>
              <Badge>{property.propertyType.toLowerCase()}</Badge>
              {property.possessionStatus && <Badge>{property.possessionStatus.toLowerCase().replaceAll("_", " ")}</Badge>}
              <Badge>{property.status.toLowerCase()}</Badge>
              {property.isReraVerified && <Badge>rera</Badge>}
              {property.featured && <Badge className="bg-accent-500 text-white">Featured</Badge>}
              {property.manualTags?.map((tag) => (
                <Badge key={tag} className="bg-brand-50 text-brand-700">
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="mt-4 text-3xl font-bold">{property.title}</h1>
            <p className="mt-2 text-xl font-semibold text-brand-700">{formatINR(property.price)}</p>
            <p className="mt-4 text-brand-700">{property.description}</p>
            <div className="mt-5 grid gap-3 text-sm text-brand-700 sm:grid-cols-2">
              <p><strong>Area:</strong> {property.area}</p>
              <p><strong>City:</strong> {property.city}</p>
              <p><strong>Locality:</strong> {property.locality}</p>
              <p><strong>Address:</strong> {property.fullAddress}</p>
              {property.bhk && <p><strong>BHK:</strong> {property.bhk}</p>}
              {property.sizeSqft && <p><strong>Size:</strong> {property.sizeSqft} sqft</p>}
            </div>
            <div className="mt-5">
              <h2 className="text-lg font-semibold">Amenities</h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {property.amenities.map((amenity) => (
                  <span key={amenity} className="rounded-full bg-brand-50 px-3 py-1 text-sm text-brand-700">
                    {amenity}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <EnquiryForm propertyId={property.id} />
          <div className="rounded-2xl border border-brand-100 bg-white p-5">
            <h3 className="text-lg font-semibold">Location & Map</h3>
            <p className="mt-2 text-sm text-brand-700">{property.fullAddress}</p>
            {property.latitude && property.longitude && (
              <a
                href={`https://www.google.com/maps?q=${property.latitude},${property.longitude}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-sm font-semibold text-brand-700 underline"
              >
                Open in Google Maps
              </a>
            )}
          </div>
        </div>
      </div>
      {similar.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Similar Properties in {property.locality}</h2>
          <PropertyGrid properties={similar} />
        </div>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </section>
  );
}
