"use client";

import { PropertyStatus, PropertyType } from "@prisma/client";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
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
  propertyType: PropertyType;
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

export function PropertyForm({ initial }: { initial?: PropertyFormValues }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const payload = {
      title: formData.get("title"),
      description: formData.get("description"),
      price: Number(formData.get("price")),
      area: formData.get("area"),
      city: formData.get("city"),
      locality: formData.get("locality"),
      fullAddress: formData.get("fullAddress"),
      propertyType: formData.get("propertyType"),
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
      imageUrls: String(formData.get("imageUrls") || "")
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      imageAlts: String(formData.get("imageAlts") || "")
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean)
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
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-brand-100 bg-white p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Input name="title" defaultValue={initial?.title} placeholder="Property title" required />
        <Input name="price" defaultValue={initial?.price} placeholder="Price" type="number" required />
      </div>
      <Textarea name="description" defaultValue={initial?.description} placeholder="Description" rows={4} required />
      <div className="grid gap-4 md:grid-cols-3">
        <Input name="area" defaultValue={initial?.area} placeholder="Area" required />
        <Input name="locality" defaultValue={initial?.locality} placeholder="Locality" required />
        <Input name="city" defaultValue={initial?.city || "Jaipur"} placeholder="City" required />
      </div>
      <Input name="fullAddress" defaultValue={initial?.fullAddress} placeholder="Full address" required />
      <div className="grid gap-4 md:grid-cols-4">
        <select name="propertyType" defaultValue={initial?.propertyType} className="rounded-md border border-brand-100 px-3 py-2 text-sm">
          {Object.values(PropertyType).map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
        <Input name="bhk" defaultValue={initial?.bhk || undefined} placeholder="BHK" type="number" />
        <Input name="sizeSqft" defaultValue={initial?.sizeSqft || undefined} placeholder="Size sqft" type="number" />
        <select name="status" defaultValue={initial?.status || PropertyStatus.AVAILABLE} className="rounded-md border border-brand-100 px-3 py-2 text-sm">
          {Object.values(PropertyStatus).map((status) => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>
      <Input name="amenities" defaultValue={initial?.amenities?.join(", ")} placeholder="Amenities (comma separated)" required />
      <div className="grid gap-4 md:grid-cols-2">
        <Input name="latitude" defaultValue={initial?.latitude || undefined} placeholder="Latitude" type="number" step="0.000001" />
        <Input name="longitude" defaultValue={initial?.longitude || undefined} placeholder="Longitude" type="number" step="0.000001" />
      </div>
      <Textarea name="imageUrls" defaultValue={initial?.images.map((img) => img.url).join("\n")} placeholder="Image URLs (one per line)" rows={4} required />
      <Textarea name="imageAlts" defaultValue={initial?.images.map((img) => img.alt).join("\n")} placeholder="Image alt text (one per line)" rows={3} required />
      <div className="grid gap-4 md:grid-cols-2">
        <Input name="seoMetaTitle" defaultValue={initial?.seoMetaTitle || undefined} placeholder="SEO Meta title" />
        <Input name="seoMetaDescription" defaultValue={initial?.seoMetaDescription || undefined} placeholder="SEO Meta description" />
      </div>
      <label className="inline-flex items-center gap-2 text-sm text-brand-700">
        <input type="checkbox" name="featured" defaultChecked={initial?.featured} />
        Featured listing
      </label>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Button type="submit" disabled={loading}>{loading ? "Saving..." : "Save Property"}</Button>
    </form>
  );
}
