import Link from "next/link";
import { BarChart3, Building2, Clock3, Database, MapPin, Search, TrainFront, Users } from "lucide-react";
import { AnimatedStat } from "@/components/home/animated-stat";

export function Hero() {
  const searchTabs = ["Buy", "Rent", "Projects", "Commercial"];

  return (
    <section className="relative overflow-hidden pb-10 pt-14 text-white sm:pb-14 sm:pt-20">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(110deg, rgba(7,25,56,0.92) 10%, rgba(9,42,77,0.84) 48%, rgba(13,71,83,0.72) 100%), url('https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1800&q=80')"
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(34,197,94,0.22),transparent_36%)]" />
      <div className="absolute -left-20 top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />

      <div className="section-wrap relative z-10">
        <p className="fade-up text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200 sm:text-sm">
          India Property Search Platform
        </p>
        <h1 className="fade-up mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          Find Your Perfect Property with Confidence
        </h1>
        <p className="fade-up mt-5 max-w-3xl text-sm text-slate-100 sm:text-lg">
          Access real transaction data, compare prices, and make informed decisions. Your trusted partner for buying, selling, or renting
          properties across India with real estate insights for Mumbai rentals and Rajasthan growth corridors.
        </p>

        <div className="fade-up mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-200/45 bg-emerald-400/15 px-4 py-1.5 text-xs font-semibold text-emerald-100 sm:text-sm">
          <MapPin className="h-4 w-4" />
          Personalized for Rajasthan, IN: Demand is up in Jagatpura and Ajmer Road
        </div>

        <div className="fade-up mt-8 rounded-2xl border border-white/25 bg-white/10 p-4 backdrop-blur-xl shadow-[0_18px_55px_-18px_rgba(5,15,40,0.9)] sm:p-5">
          <div className="flex flex-wrap gap-2">
            {searchTabs.map((tab, index) => (
              <button
                key={tab}
                type="button"
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  index === 0 ? "bg-emerald-500 text-white" : "bg-white/10 text-slate-100 hover:bg-white/20"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-[200px_1fr_180px]">
            <label className="rounded-xl border border-white/20 bg-slate-900/40 p-3">
              <span className="text-xs uppercase tracking-[0.14em] text-slate-300">Location</span>
              <select className="mt-1 w-full bg-transparent text-sm font-semibold text-white outline-none">
                <option>Mumbai</option>
                <option>Jaipur</option>
                <option>Bengaluru</option>
              </select>
            </label>
            <label className="rounded-xl border border-white/20 bg-slate-900/40 p-3">
              <span className="text-xs uppercase tracking-[0.14em] text-slate-300">Search</span>
              <div className="mt-1 flex items-center gap-2">
                <Search className="h-4 w-4 text-slate-300" />
                <input
                  placeholder="Project / Locality / Builder"
                  className="w-full bg-transparent text-sm text-white placeholder:text-slate-300 outline-none"
                />
              </div>
            </label>
            <button
              type="button"
              className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
            >
              Search Listings
            </button>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {["Budget", "Property Type", "BHK", "Possession"].map((filter) => (
              <label key={filter} className="rounded-lg border border-white/20 bg-slate-900/35 px-3 py-2">
                <span className="text-[11px] uppercase tracking-[0.12em] text-slate-300">{filter}</span>
                <select className="mt-0.5 w-full bg-transparent text-sm font-medium text-white outline-none">
                  <option>Any</option>
                </select>
              </label>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-slate-100 transition hover:bg-white/20"
            >
              <TrainFront className="h-4 w-4" />
              Search by Metro Station
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-slate-100 transition hover:bg-white/20"
            >
              <Clock3 className="h-4 w-4" />
              Search by Commute Time
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-300/50 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-100 transition hover:bg-emerald-500/25"
            >
              <BarChart3 className="h-4 w-4" />
              AI Suggestion: Best value near planned metro links
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 rounded-2xl border border-white/20 bg-slate-950/45 p-4 sm:grid-cols-3 sm:p-5">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <Building2 className="h-5 w-5 text-emerald-300" />
            <div className="mt-2">
              <AnimatedStat value={50000} suffix="+" label="Properties Listed" />
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <Database className="h-5 w-5 text-emerald-300" />
            <div className="mt-2">
              <AnimatedStat value={2} suffix="M+" label="Transaction Records" />
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <Users className="h-5 w-5 text-emerald-300" />
            <div className="mt-2">
              <AnimatedStat value={500} suffix="+" label="Verified Agents" />
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-100">
          <span className="rounded-full border border-white/35 bg-white/10 px-3 py-1.5">Background Mode: Photo (Active)</span>
          <span className="rounded-full border border-white/25 bg-white/5 px-3 py-1.5">Optional: Video Loop</span>
          <span className="rounded-full border border-white/25 bg-white/5 px-3 py-1.5">Optional: Property Carousel</span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Link href="/properties" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
            Explore India Listings
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Get Expert Guidance
          </Link>
        </div>
      </div>
    </section>
  );
}
