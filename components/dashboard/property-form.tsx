"use client";

import { ListingPurpose, PossessionStatus, PropertyStatus, PropertyType } from "@prisma/client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type PropertyFormValues = {
  id?: string;
  title: string;
  description: string;
  price: number;
  area: string;
  city: string;
  locality: string;
  fullAddress: string;
  listingPurpose: ListingPurpose;
  propertyType: PropertyType;
  possessionStatus?: PossessionStatus | null;
  isReraVerified: boolean;
  manualTags: string[];
  priceLabel?: string | null;
  bhk?: number | null;
  sizeSqft?: number | null;
  amenities: string[];
  latitude?: number | null;
  longitude?: number | null;
  status: PropertyStatus;
  featured: boolean;
  seoMetaTitle?: string | null;
  seoMetaDescription?: string | null;
  images: { url: string; alt: string }[];
};

type UploadedImage = {
  url: string;
  alt: string;
};

import type { Route } from "next";

export function PropertyForm({ initial, returnUrl = "/admin/properties" }: { initial?: PropertyFormValues, returnUrl?: Route }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>(
    initial?.images?.map((img) => ({ url: img.url, alt: img.alt })) || []
  );

  async function handleImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setUploadError(null);

    const formData = new FormData();
    Array.from(files).forEach((file) => {
      formData.append("files", file);
    });

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    setUploading(false);

    if (!response.ok) {
      setUploadError(data?.error || "Unable to upload image(s)");
      return;
    }

    const images = (data?.images || []).map((image: { url: string }) => ({
      url: image.url,
      alt: "Property image"
    }));

    setUploadedImages((prev) => [...prev, ...images]);
    event.target.value = "";
  }

  function removeImage(index: number) {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index));
  }

  function updateImageAlt(index: number, value: string) {
    setUploadedImages((prev) => prev.map((img, i) => (i === index ? { ...img, alt: value } : img)));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setFieldErrors({});

    const formData = new FormData(event.currentTarget);
    const payload = {
      title: formData.get("title"),
      description: formData.get("description"),
      price: Number(formData.get("price")),
      area: formData.get("area"),
      city: formData.get("city"),
      locality: formData.get("locality"),
      fullAddress: formData.get("fullAddress"),
      listingPurpose: formData.get("listingPurpose"),
      propertyType: formData.get("propertyType"),
      possessionStatus: formData.get("possessionStatus") || null,
      isReraVerified: formData.get("isReraVerified") === "on",
      manualTags: String(formData.get("manualTags") || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      priceLabel: formData.get("priceLabel") || null,
      bhk: formData.get("bhk") ? Number(formData.get("bhk")) : null,
      sizeSqft: formData.get("sizeSqft") ? Number(formData.get("sizeSqft")) : null,
      amenities: String(formData.get("amenities") || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      latitude: formData.get("latitude") ? Number(formData.get("latitude")) : null,
      longitude: formData.get("longitude") ? Number(formData.get("longitude")) : null,
      status: formData.get("status"),
      featured: formData.get("featured") === "on",
      seoMetaTitle: formData.get("seoMetaTitle") || null,
      seoMetaDescription: formData.get("seoMetaDescription") || null,
      imageUrls: uploadedImages.map((img) => img.url),
      imageAlts: uploadedImages.map((img) => img.alt || "Property image")
    };

    const response = await fetch(initial?.id ? `/api/properties/${initial.id}` : "/api/properties", {
      method: initial?.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    setLoading(false);

    if (!response.ok) {
      const data = await response.json();
      setError(data.error || "Failed to save property");
      setFieldErrors(data.fieldErrors || {});
      return;
    }

    router.push(returnUrl as Route);
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-brand-100 bg-white p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Input name="title" defaultValue={initial?.title} placeholder="Property title" required />
        <Input name="price" defaultValue={initial?.price} placeholder="Price" type="number" required />
      </div>
      {(fieldErrors.title?.[0] || fieldErrors.price?.[0]) && (
        <div className="grid gap-1 md:grid-cols-2">
          <p className="text-xs text-red-600">{fieldErrors.title?.[0]}</p>
          <p className="text-xs text-red-600">{fieldErrors.price?.[0]}</p>
        </div>
      )}
      <Textarea name="description" defaultValue={initial?.description} placeholder="Description" rows={4} required />
      {fieldErrors.description?.[0] && <p className="text-xs text-red-600">{fieldErrors.description[0]}</p>}
      <div className="grid gap-4 md:grid-cols-3">
        <Input name="area" defaultValue={initial?.area} placeholder="Area" required />
        <Input name="locality" defaultValue={initial?.locality} placeholder="Locality" required />
        <Input name="city" defaultValue={initial?.city || "Jaipur"} placeholder="City" required />
      </div>
      {(fieldErrors.area?.[0] || fieldErrors.locality?.[0] || fieldErrors.city?.[0]) && (
        <div className="grid gap-1 md:grid-cols-3">
          <p className="text-xs text-red-600">{fieldErrors.area?.[0]}</p>
          <p className="text-xs text-red-600">{fieldErrors.locality?.[0]}</p>
          <p className="text-xs text-red-600">{fieldErrors.city?.[0]}</p>
        </div>
      )}
      <Input name="fullAddress" defaultValue={initial?.fullAddress} placeholder="Full address" required />
      {fieldErrors.fullAddress?.[0] && <p className="text-xs text-red-600">{fieldErrors.fullAddress[0]}</p>}
      <div className="grid gap-4 md:grid-cols-4">
        <select name="listingPurpose" defaultValue={initial?.listingPurpose || ListingPurpose.SALE} className="rounded-md border border-brand-100 px-3 py-2 text-sm">
          {Object.values(ListingPurpose).map((purpose) => (
            <option key={purpose} value={purpose}>{purpose}</option>
          ))}
        </select>
        <select name="propertyType" defaultValue={initial?.propertyType} className="rounded-md border border-brand-100 px-3 py-2 text-sm">
          {Object.values(PropertyType).map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
        <Input name="bhk" defaultValue={initial?.bhk || undefined} placeholder="BHK" type="number" />
        <Input name="sizeSqft" defaultValue={initial?.sizeSqft || undefined} placeholder="Size sqft" type="number" />
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <select name="possessionStatus" defaultValue={initial?.possessionStatus || ""} className="rounded-md border border-brand-100 px-3 py-2 text-sm">
          <option value="">Possession Status</option>
          {Object.values(PossessionStatus).map((status) => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
        <Input name="priceLabel" defaultValue={initial?.priceLabel || undefined} placeholder="Price label (e.g. 42L - 60L)" />
        <Input name="manualTags" defaultValue={initial?.manualTags?.join(", ")} placeholder="Manual tags (comma separated)" />
        <select name="status" defaultValue={initial?.status || PropertyStatus.AVAILABLE} className="rounded-md border border-brand-100 px-3 py-2 text-sm">
          {Object.values(PropertyStatus).map((status) => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>
      {(fieldErrors.listingPurpose?.[0] || fieldErrors.propertyType?.[0] || fieldErrors.bhk?.[0] || fieldErrors.sizeSqft?.[0]) && (
        <div className="grid gap-1 md:grid-cols-4">
          <p className="text-xs text-red-600">{fieldErrors.listingPurpose?.[0]}</p>
          <p className="text-xs text-red-600">{fieldErrors.propertyType?.[0]}</p>
          <p className="text-xs text-red-600">{fieldErrors.bhk?.[0]}</p>
          <p className="text-xs text-red-600">{fieldErrors.sizeSqft?.[0]}</p>
        </div>
      )}
      {(fieldErrors.possessionStatus?.[0] || fieldErrors.priceLabel?.[0] || fieldErrors.manualTags?.[0] || fieldErrors.status?.[0]) && (
        <div className="grid gap-1 md:grid-cols-4">
          <p className="text-xs text-red-600">{fieldErrors.possessionStatus?.[0]}</p>
          <p className="text-xs text-red-600">{fieldErrors.priceLabel?.[0]}</p>
          <p className="text-xs text-red-600">{fieldErrors.manualTags?.[0]}</p>
          <p className="text-xs text-red-600">{fieldErrors.status?.[0]}</p>
        </div>
      )}
      <Input name="amenities" defaultValue={initial?.amenities?.join(", ")} placeholder="Amenities (comma separated)" required />
      {fieldErrors.amenities?.[0] && <p className="text-xs text-red-600">{fieldErrors.amenities[0]}</p>}
      <div className="grid gap-4 md:grid-cols-2">
        <Input name="latitude" defaultValue={initial?.latitude || undefined} placeholder="Latitude" type="number" step="0.000001" />
        <Input name="longitude" defaultValue={initial?.longitude || undefined} placeholder="Longitude" type="number" step="0.000001" />
      </div>

      <div className="space-y-3 rounded-xl border border-brand-100 bg-brand-50/50 p-4">
        <div>
          <p className="text-sm font-semibold text-brand-900">Property Images</p>
          <p className="text-xs text-brand-700">Upload multiple images. Supported: JPG, PNG, WEBP (max 8MB each).</p>
        </div>
        <Input type="file" multiple accept="image/*" onChange={handleImageUpload} />
        {uploading && <p className="text-xs text-brand-700">Uploading images...</p>}
        {uploadError && <p className="text-xs text-red-600">{uploadError}</p>}
        {fieldErrors.imageUrls?.[0] && <p className="text-xs text-red-600">{fieldErrors.imageUrls[0]}</p>}
        {fieldErrors.imageAlts?.[0] && <p className="text-xs text-red-600">{fieldErrors.imageAlts[0]}</p>}

        {uploadedImages.length > 0 && (
          <div className="grid gap-3 md:grid-cols-2">
            {uploadedImages.map((image, index) => (
              <div key={`${image.url}-${index}`} className="space-y-2 rounded-lg border border-brand-100 bg-white p-3">
                <div className="relative h-28 overflow-hidden rounded-md">
                  <Image src={image.url} alt={image.alt || `Property image ${index + 1}`} fill className="object-cover" />
                </div>
                <Input
                  value={image.alt}
                  onChange={(event) => updateImageAlt(index, event.target.value)}
                  placeholder={`Alt text for image ${index + 1}`}
                />
                <Button type="button" variant="outline" onClick={() => removeImage(index)}>
                  Remove
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Input name="seoMetaTitle" defaultValue={initial?.seoMetaTitle || undefined} placeholder="SEO Meta title" />
        <Input name="seoMetaDescription" defaultValue={initial?.seoMetaDescription || undefined} placeholder="SEO Meta description" />
      </div>
      {(fieldErrors.seoMetaTitle?.[0] || fieldErrors.seoMetaDescription?.[0]) && (
        <div className="grid gap-1 md:grid-cols-2">
          <p className="text-xs text-red-600">{fieldErrors.seoMetaTitle?.[0]}</p>
          <p className="text-xs text-red-600">{fieldErrors.seoMetaDescription?.[0]}</p>
        </div>
      )}
      <div className="flex flex-wrap gap-4">
        <label className="inline-flex items-center gap-2 text-sm text-brand-700">
          <input type="checkbox" name="featured" defaultChecked={initial?.featured} />
          Featured listing
        </label>
        <label className="inline-flex items-center gap-2 text-sm text-brand-700">
          <input type="checkbox" name="isReraVerified" defaultChecked={initial?.isReraVerified} />
          RERA verified
        </label>
      </div>
      {Object.keys(fieldErrors).length > 0 && (
        <ul className="rounded-lg border border-red-100 bg-red-50 p-3 text-xs text-red-700">
          {Object.entries(fieldErrors).map(([key, value]) => (
            <li key={key}>
              {key}: {value[0]}
            </li>
          ))}
        </ul>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Button type="submit" disabled={loading || uploading}>{loading ? "Saving..." : "Save Property"}</Button>
    </form>
  );
}
