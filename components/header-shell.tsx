"use client";

import Link from "next/link";
import { Heart, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BrandLogo } from "@/components/brand-logo";
import { HeaderUserMenu } from "@/components/header-user-menu";

type HeaderShellProps = {
  locations: string[];
  sessionUser: {
    name?: string | null;
    role?: "ADMIN" | "CLIENT";
  } | null;
};

export function HeaderShell({ locations, sessionUser }: HeaderShellProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedLocation, setSelectedLocation] = useState("");
  const isAdmin = sessionUser?.role === "ADMIN";
  const isLoggedIn = Boolean(sessionUser);
  const displayLocations = useMemo(() => (locations.length ? locations : ["Jaipur"]), [locations]);

  useEffect(() => {
    const queryCity = searchParams.get("city");
    setSelectedLocation(queryCity && displayLocations.includes(queryCity) ? queryCity : displayLocations[0]);
  }, [displayLocations, searchParams]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="section-wrap py-3">
        <div className="flex items-center gap-2 xl:gap-3">
          <BrandLogo className="shrink-0" />

          <label className="hidden items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-2 text-sm font-medium text-slate-700 sm:inline-flex">
            <select
              aria-label="Select location"
              value={selectedLocation}
              className="bg-transparent text-sm font-semibold text-slate-800 outline-none"
              onChange={(e) => {
                const city = e.target.value;
                setSelectedLocation(city);
                const params = new URLSearchParams();
                params.set("city", city);
                router.push(`/properties?${params.toString()}`);
              }}
            >
              {displayLocations.map((location) => (
                <option key={location}>{location}</option>
              ))}
            </select>
          </label>

          <nav className="hidden items-center gap-2 text-sm font-semibold text-slate-700 xl:flex">
            <div className="group relative">
              <Link href="/buy" className="rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">
                Buy
              </Link>
              <div className="invisible absolute left-0 top-11 z-20 w-56 rounded-xl border border-slate-200 bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                <Link href="/buy?type=flat" className="block rounded-lg px-3 py-2 hover:bg-slate-100">Flat</Link>
                <Link href="/buy?type=villa" className="block rounded-lg px-3 py-2 hover:bg-slate-100">Villa</Link>
                <Link href="/buy?type=plot" className="block rounded-lg px-3 py-2 hover:bg-slate-100">Plot</Link>
                <Link href="/buy?type=commercial" className="block rounded-lg px-3 py-2 hover:bg-slate-100">Commercial</Link>
                <Link href="/buy?type=land" className="block rounded-lg px-3 py-2 hover:bg-slate-100">Land</Link>
              </div>
            </div>

            <div className="group relative">
              <Link href="/rent" className="rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">
                Rent
              </Link>
              <div className="invisible absolute left-0 top-11 z-20 w-56 rounded-xl border border-slate-200 bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                <Link href="/rent?type=flat" className="block rounded-lg px-3 py-2 hover:bg-slate-100">Flat</Link>
                <Link href="/rent?category=pg-hostel" className="block rounded-lg px-3 py-2 hover:bg-slate-100">PG / Hostel</Link>
                <Link href="/rent?type=commercial" className="block rounded-lg px-3 py-2 hover:bg-slate-100">Commercial</Link>
              </div>
            </div>

            <div className="group relative">
              <Link href="/projects" className="rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">
                Projects
              </Link>
              <div className="invisible absolute left-0 top-11 z-20 w-64 rounded-xl border border-slate-200 bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                <Link href="/projects?possession=new-launches" className="block rounded-lg px-3 py-2 hover:bg-slate-100">New Launches</Link>
                <Link href="/projects?possession=under-construction" className="block rounded-lg px-3 py-2 hover:bg-slate-100">Under Construction</Link>
                <Link href="/projects?possession=ready-to-move" className="block rounded-lg px-3 py-2 hover:bg-slate-100">Ready to Move</Link>
              </div>
            </div>

            <Link href="/contact" className="rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">
              Agents
            </Link>
          </nav>

          <div className="hidden w-[210px] shrink-0 items-center rounded-full border border-slate-200 bg-white px-3 py-2.5 shadow-sm lg:flex xl:w-[250px]">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              aria-label="Search projects, localities"
              placeholder="Search projects, localities..."
              className="ml-2 w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 outline-none"
            />
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <Link
              href="/favorites"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:bg-slate-100"
              aria-label="Favorites"
            >
              <Heart className="h-4 w-4" />
            </Link>

            <Link href="/dashboard/properties/new" className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500">
              List Property Free
            </Link>

            <HeaderUserMenu isLoggedIn={isLoggedIn} userName={sessionUser?.name} isAdmin={isAdmin} />
          </div>
        </div>
      </div>
    </header>
  );
}
