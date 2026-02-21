"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Intent = "buy" | "rent" | "projects";

type DiscoveryFiltersProps = {
  intent: Intent;
};

export function DiscoveryFilters({ intent }: DiscoveryFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [q, setQ] = useState(searchParams.get("q") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "latest");
  const [city, setCity] = useState(searchParams.get("city") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [type, setType] = useState(searchParams.get("type") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [bhk, setBhk] = useState(searchParams.get("bhk") || "");
  const [furnishing, setFurnishing] = useState(searchParams.get("furnishing") || "");
  const [possession, setPossession] = useState(searchParams.get("possession") || "");

  const propertyTypeOptions = useMemo(() => {
    if (intent === "rent") return ["flat", "commercial"];
    if (intent === "projects") return ["flat", "villa", "commercial"];
    return ["flat", "villa", "plot", "land", "commercial"];
  }, [intent]);

  function applyFilters(nextSort?: string) {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (city) params.set("city", city);
    if (nextSort || sort) params.set("sort", nextSort || sort);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (type) params.set("type", type);
    if (category) params.set("category", category);
    if (bhk) params.set("bhk", bhk);
    if (furnishing) params.set("furnishing", furnishing);
    if (possession) params.set("possession", possession);

    router.push(`/${intent}?${params.toString()}`);
  }

  return (
    <div className="space-y-4">
      <form
        className="glass-panel flex flex-wrap items-center gap-3 rounded-2xl p-4 md:flex-nowrap"
        onSubmit={(e: FormEvent) => {
          e.preventDefault();
          applyFilters();
        }}
      >
        <Input
          placeholder="Search locality, builder, project..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="w-full min-w-0 md:flex-1"
        />
        <select
          value={sort}
          onChange={(e) => {
            const nextSort = e.target.value;
            setSort(nextSort);
            applyFilters(nextSort);
          }}
          className="w-full rounded-md border border-brand-100 px-3 py-2 text-sm md:w-[220px] md:shrink-0"
        >
          <option value="latest">Sort: Latest</option>
          <option value="price_asc">Sort: Price Low to High</option>
          <option value="price_desc">Sort: Price High to Low</option>
        </select>
      </form>

      <aside className="glass-panel rounded-2xl p-4">
        <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-700">Filters</h3>
        <div className="mt-3 grid gap-3">
          <Input placeholder="City (e.g. Jaipur)" value={city} onChange={(e) => setCity(e.target.value)} />

          <div className="grid grid-cols-2 gap-2">
            <Input type="number" placeholder="Min Budget" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
            <Input type="number" placeholder="Max Budget" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
          </div>

          <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-md border border-brand-100 px-3 py-2 text-sm">
            <option value="">Property Type</option>
            {propertyTypeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          {intent === "rent" && (
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-md border border-brand-100 px-3 py-2 text-sm">
              <option value="">Rent Category</option>
              <option value="flat">Flat</option>
              <option value="pg-hostel">PG / Hostel</option>
              <option value="commercial">Commercial</option>
            </select>
          )}

          <Input type="number" placeholder="BHK" value={bhk} onChange={(e) => setBhk(e.target.value)} />

          {intent !== "projects" && (
            <select value={furnishing} onChange={(e) => setFurnishing(e.target.value)} className="rounded-md border border-brand-100 px-3 py-2 text-sm">
              <option value="">Furnishing</option>
              <option value="furnished">Furnished</option>
              <option value="semi-furnished">Semi-Furnished</option>
              <option value="unfurnished">Unfurnished</option>
            </select>
          )}

          {(intent === "projects" || intent === "buy") && (
            <select value={possession} onChange={(e) => setPossession(e.target.value)} className="rounded-md border border-brand-100 px-3 py-2 text-sm">
              <option value="">Possession Status</option>
              <option value="new-launches">New Launches</option>
              <option value="under-construction">Under Construction</option>
              <option value="ready-to-move">Ready to Move</option>
            </select>
          )}

          <div className="flex gap-2">
            <Button type="button" className="flex-1" onClick={() => applyFilters()}>
              Apply Filters
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="flex-1"
              onClick={() => {
                setQ("");
                setSort("latest");
                setCity("");
                setMinPrice("");
                setMaxPrice("");
                setType("");
                setCategory("");
                setBhk("");
                setFurnishing("");
                setPossession("");
                router.push(`/${intent}`);
              }}
            >
              Reset
            </Button>
          </div>
        </div>
      </aside>
    </div>
  );
}
