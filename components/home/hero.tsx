import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500 py-20 text-white">
      <div className="section-wrap relative z-10">
        <p className="text-sm uppercase tracking-[0.16em] text-brand-100">Jaipur Real Estate Specialists</p>
        <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
          Verified Properties in Jaipur with Focus on Jagatpura and Akshay Patra
        </h1>
        <p className="mt-4 max-w-2xl text-brand-50">
          Discover premium flats, plots, villas, and commercial spaces backed by fast assistance, transparent paperwork, and deep local expertise.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/properties" className="rounded-md bg-white px-6 py-3 font-semibold text-brand-900">
            Explore Listings
          </Link>
          <Link href="/contact" className="rounded-md border border-white/60 px-6 py-3 font-semibold text-white">
            Talk to Advisor
          </Link>
        </div>
      </div>
    </section>
  );
}
