"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { BarChart3, Building2, Clock3, Database, MapPin, Search, SlidersHorizontal, TrainFront, Users, ChevronDown, ChevronUp } from "lucide-react";
import { AnimatedStat } from "@/components/home/animated-stat";

export function Hero() {
  const router = useRouter();

  // Search purpose tabs
  const tabs = [
    { label: "Buy", value: "buy" },
    { label: "Rent", value: "rent" },
    { label: "Projects", value: "projects" }
  ];

  const [activeTab, setActiveTab] = useState<"buy" | "rent" | "projects">("buy");
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("Jaipur");
  const [propertyType, setPropertyType] = useState("");
  const [bhk, setBhk] = useState("");
  
  // Advanced filters state
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [possession, setPossession] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();

    // Map intent parameter
    params.set("intent", activeTab);

    if (query.trim()) params.set("q", query.trim());
    if (city.trim()) params.set("city", city.trim());
    if (propertyType) params.set("type", propertyType);
    if (bhk) params.set("bhk", bhk);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (possession) params.set("possession", possession);

    router.push(`/properties?${params.toString()}`);
  };

  const handleQuickSearch = (term: string, additionalParams: Record<string, string> = {}) => {
    const params = new URLSearchParams();
    params.set("city", "Jaipur");
    params.set("q", term);
    params.set("intent", activeTab);
    
    Object.entries(additionalParams).forEach(([key, val]) => {
      params.set(key, val);
    });

    router.push(`/properties?${params.toString()}`);
  };

  return (
    <section className="relative overflow-hidden pb-12 pt-14 text-white sm:pb-16 sm:pt-20">
      {/* Background and Ambient Effects */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(110deg, rgba(7,25,56,0.94) 12%, rgba(9,42,77,0.86) 50%, rgba(13,71,83,0.76) 100%), url('https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1800&q=80')"
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(34,197,94,0.25),transparent_40%)]" />
      <div className="absolute -left-20 top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />

      <div className="section-wrap relative z-10">
        <p className="fade-up text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400 sm:text-sm">
          Jaipur Real Estate Advisor
        </p>
        <h1 className="fade-up mt-4 max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl bg-gradient-to-r from-white via-slate-100 to-emerald-300 bg-clip-text text-transparent">
          Find Your Next Home in Jaipur with Confidence
        </h1>
        <p className="fade-up mt-5 max-w-3xl text-sm text-slate-300/90 leading-relaxed sm:text-lg">
          Access verified listing data, compare transaction benchmarks, and make informed choices. Your trusted source for buying, selling, or renting properties in Jagatpura, Akshay Patra, and growth zones.
        </p>

        {/* Localized Banner Tag */}
        <div className="fade-up mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-300 sm:text-sm">
          <MapPin className="h-4 w-4 text-emerald-400" />
          Active Zones: Demand is soaring in Jagatpura & Mahal Road
        </div>

        {/* REDESIGNED SEARCH PANEL */}
        <div className="fade-up mt-8">
          {/* Tab selectors placed elegantly above the main search bar */}
          <div className="flex gap-1.5 ml-2 mb-2">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveTab(tab.value as any)}
                className={`relative rounded-t-xl px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  activeTab === tab.value
                    ? "bg-slate-950/75 text-white border-t border-x border-white/10"
                    : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Sleek Floating Pill Container */}
          <form
            onSubmit={handleSearchSubmit}
            className="rounded-2xl md:rounded-full border border-white/15 bg-slate-950/75 p-2 backdrop-blur-xl shadow-[0_24px_60px_-15px_rgba(5,15,40,0.9)] transition-all hover:border-emerald-500/20"
          >
            <div className="grid gap-2 md:grid-cols-[1.5fr_1fr_0.8fr_auto] items-center">
              
              {/* Field 1: Locality/Project Input */}
              <div className="flex flex-col px-4 py-1.5 border-b md:border-b-0 md:border-r border-white/10">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-emerald-400" /> Locality / Project
                </span>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. Jagatpura, Akshay Patra"
                  className="mt-1 w-full bg-transparent text-sm font-semibold text-white placeholder:text-slate-400 outline-none"
                />
              </div>

              {/* Field 2: Property Type Dropdown */}
              <div className="flex flex-col px-4 py-1.5 border-b md:border-b-0 md:border-r border-white/10">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Property Type</span>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="mt-1 w-full bg-transparent text-sm font-semibold text-white outline-none cursor-pointer [&>option]:text-slate-900 [&>option]:bg-white"
                >
                  <option value="">Any Property Type</option>
                  <option value="FLAT">Flat / Apartment</option>
                  <option value="PLOT">Plot / Land</option>
                  <option value="VILLA">Villa / House</option>
                  <option value="COMMERCIAL">Commercial Space</option>
                </select>
              </div>

              {/* Field 3: BHK / Bedrooms */}
              <div className="flex flex-col px-4 py-1.5 md:border-r border-white/10">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Bedrooms</span>
                <select
                  value={bhk}
                  onChange={(e) => setBhk(e.target.value)}
                  className="mt-1 w-full bg-transparent text-sm font-semibold text-white outline-none cursor-pointer [&>option]:text-slate-900 [&>option]:bg-white"
                >
                  <option value="">Any BHK</option>
                  <option value="1">1 BHK</option>
                  <option value="2">2 BHK</option>
                  <option value="3">3 BHK</option>
                  <option value="4">4+ BHK</option>
                </select>
              </div>

              {/* Actions Section */}
              <div className="flex items-center justify-between md:justify-end gap-2 px-3 py-1.5 md:py-0">
                <button
                  type="button"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white transition duration-200"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>{showAdvanced ? "Basic" : "More"}</span>
                  {showAdvanced ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                </button>

                <button
                  type="submit"
                  className="w-full md:w-auto flex items-center justify-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-400 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition-all duration-200"
                >
                  <Search className="h-4.5 w-4.5" />
                  <span>Search</span>
                </button>
              </div>
            </div>
          </form>

          {/* Advanced Collapsible Filter Drawer */}
          <div
            className={`transition-all duration-300 ease-in-out overflow-hidden ${
              showAdvanced ? "max-h-[300px] opacity-100 mt-3" : "max-h-0 opacity-0"
            }`}
          >
            <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-5 backdrop-blur-xl grid gap-4 sm:grid-cols-2 md:grid-cols-4">
              
              {/* City Selection */}
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">City</span>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1.5 w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-sm font-medium text-white outline-none cursor-pointer [&>option]:text-slate-900 [&>option]:bg-white"
                >
                  <option value="Jaipur">Jaipur</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Bengaluru">Bengaluru</option>
                </select>
              </div>

              {/* Min Budget */}
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Min Budget (₹)</span>
                <input
                  type="number"
                  placeholder="Min price"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="mt-1.5 w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-sm font-medium text-white placeholder:text-slate-500 outline-none focus:border-emerald-500/50"
                />
              </div>

              {/* Max Budget */}
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Max Budget (₹)</span>
                <input
                  type="number"
                  placeholder="Max price"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="mt-1.5 w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-sm font-medium text-white placeholder:text-slate-500 outline-none focus:border-emerald-500/50"
                />
              </div>

              {/* Possession Status */}
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Possession</span>
                <select
                  value={possession}
                  onChange={(e) => setPossession(e.target.value)}
                  className="mt-1.5 w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-sm font-medium text-white outline-none cursor-pointer [&>option]:text-slate-900 [&>option]:bg-white"
                >
                  <option value="">Any Possession</option>
                  <option value="new-launches">New Launch</option>
                  <option value="under-construction">Under Construction</option>
                  <option value="ready-to-move">Ready to Move</option>
                </select>
              </div>

            </div>
          </div>

          {/* Quick Search Shortcut Badges (Scrollable on mobile) */}
          <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar scroll-smooth pb-1 -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap">
            <button
              type="button"
              onClick={() => handleQuickSearch("Metro")}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2 text-xs font-semibold text-slate-300 transition duration-200 whitespace-nowrap shrink-0"
            >
              <TrainFront className="h-3.5 w-3.5 text-emerald-400" />
              Near Metro Stations
            </button>
            <button
              type="button"
              onClick={() => handleQuickSearch("Ready to Move", { possession: "ready-to-move" })}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2 text-xs font-semibold text-slate-300 transition duration-200 whitespace-nowrap shrink-0"
            >
              <Clock3 className="h-3.5 w-3.5 text-emerald-400" />
              Ready to Move In
            </button>
            <button
              type="button"
              onClick={() => handleQuickSearch("Akshay Patra", { q: "Akshay Patra" })}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 px-4 py-2 text-xs font-semibold text-emerald-300 transition duration-200 whitespace-nowrap shrink-0"
            >
              <BarChart3 className="h-3.5 w-3.5 text-emerald-400" />
              AI Match: Best Value near Akshay Patra
            </button>
          </div>
        </div>

        {/* Primary Call-to-actions */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/properties"
            className="rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 hover:scale-[1.02] transition-all duration-200"
          >
            Explore Jaipur Listings
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 hover:border-white/50 duration-200"
          >
            Contact Advisor
          </Link>
        </div>
      </div>
    </section>
  );
}

