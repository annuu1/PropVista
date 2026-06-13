"use client";

import { PropertyType } from "@prisma/client";
import { useRouter, useSearchParams } from "next/navigation";
import type { FormEvent } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SearchFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [q, setQ] = useState(searchParams.get("q") || "");
  const [city, setCity] = useState(searchParams.get("city") || "");
  const [type, setType] = useState(searchParams.get("type") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [bhk, setBhk] = useState(searchParams.get("bhk") || "");
  const [intent, setIntent] = useState(searchParams.get("intent") || "");
  const [possession, setPossession] = useState(searchParams.get("possession") || "");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (city) params.set("city", city);
    if (type) params.set("type", type);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (bhk) params.set("bhk", bhk);
    if (intent) params.set("intent", intent);
    if (possession) params.set("possession", possession);
    router.push(`/properties?${params.toString()}`);
  };

  return (
    <form onSubmit={submit} className="glass-panel grid gap-3 rounded-2xl p-4 md:grid-cols-8">
      <Input placeholder="Jagatpura, Jaipur" value={q} onChange={(e) => setQ(e.target.value)} className="md:col-span-2" />
      <Input placeholder="City (e.g. Jaipur)" value={city} onChange={(e) => setCity(e.target.value)} />
      
      <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-md border border-brand-100 bg-white/90 px-3 py-2 text-sm text-brand-900 outline-none">
        <option value="">Type</option>
        {Object.values(PropertyType).map((value) => (
          <option key={value} value={value}>{value}</option>
        ))}
      </select>

      <select value={intent} onChange={(e) => setIntent(e.target.value)} className="rounded-md border border-brand-100 bg-white/90 px-3 py-2 text-sm text-brand-900 outline-none">
        <option value="">Intent</option>
        <option value="buy">Buy</option>
        <option value="rent">Rent</option>
        <option value="projects">Projects</option>
      </select>

      <Input type="number" placeholder="Min price" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
      <Input type="number" placeholder="Max price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
      
      <div className="flex gap-2 md:col-span-1">
        <Input type="number" placeholder="BHK" value={bhk} onChange={(e) => setBhk(e.target.value)} />
        <Button type="submit">Search</Button>
      </div>
    </form>
  );
}
