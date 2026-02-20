import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-900 via-brand-700 to-accent-500" />
      <div className="absolute -left-10 top-8 h-52 w-52 rounded-full bg-white/20 blur-3xl" />
      <div className="absolute -right-10 bottom-4 h-52 w-52 rounded-full bg-accent-200/40 blur-3xl" />
      <div className="section-wrap relative z-10">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-100">Jaipur Real Estate Specialists</p>
        <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
          Verified Properties in Jaipur with Focus on Jagatpura and Akshay Patra
        </h1>
        <p className="mt-4 max-w-2xl text-base text-brand-50">
          Discover premium flats, plots, villas, and commercial spaces backed by fast assistance, transparent paperwork, and deep local expertise.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/properties" className="rounded-md bg-white px-6 py-3 font-semibold text-brand-900 transition hover:bg-brand-50">
            Explore Listings
          </Link>
          <Link href="/contact" className="rounded-md border border-white/60 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
            Talk to Advisor
          </Link>
        </div>
      </div>
    </section>
  );
}
