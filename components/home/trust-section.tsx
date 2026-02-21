import { ArrowRight, BadgeCheck, Building2, Database, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { AnimatedStat } from "@/components/home/animated-stat";

export function TrustSection() {
  const points = [
    {
      icon: <Database className="h-5 w-5 text-emerald-600" />,
      title: "Real Estate Insights",
      text: "Live transaction intelligence helps buyers and sellers benchmark market value faster."
    },
    {
      icon: <BadgeCheck className="h-5 w-5 text-emerald-600" />,
      title: "Verified Inventory",
      text: "Only quality-screened properties and builders with compliance-first listing standards."
    },
    {
      icon: <ShieldCheck className="h-5 w-5 text-emerald-600" />,
      title: "Confidence Layer",
      text: "Document checks and local legal guidance reduce risk for first-time and repeat buyers."
    },
    {
      icon: <Building2 className="h-5 w-5 text-emerald-600" />,
      title: "Citywise Opportunity Mapping",
      text: "Compare Mumbai rentals, Jaipur corridors, and emerging micro-markets in one dashboard."
    }
  ];

  return (
    <section className="section-wrap mt-16">
      <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Data-Driven Confidence</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Why people choose PropVista for smarter decisions</h2>
          <p className="mt-4 max-w-2xl text-sm text-slate-600 sm:text-base">
            Built for high-intent India property search journeys where users need transparency, speed, and conversion-focused recommendations.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-900 p-4">
              <AnimatedStat value={92} suffix="%" label="Users report faster decision cycles" />
            </div>
            <div className="rounded-2xl bg-slate-900 p-4">
              <AnimatedStat value={4} suffix=".8/5" label="Average platform trust score" />
            </div>
          </div>

          <Link
            href="/seo/jaipur-real-estate"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500"
          >
            Explore Real Estate Insights
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-3">
          {points.map((point) => (
            <article key={point.title} className="glass-panel rounded-2xl p-4 sm:p-5">
              <div className="inline-flex rounded-xl bg-emerald-50 p-2">{point.icon}</div>
              <h3 className="mt-3 text-base font-semibold text-slate-900">{point.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{point.text}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-900">
        Rajasthan, IN trend alert: 2 and 3 BHK demand remains strongest around Jagatpura, Mansarovar Extension, and Ajmer Road.
      </div>
    </section>
  );
}
