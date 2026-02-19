import Link from "next/link";
import type { ReactNode } from "react";
import { AreaGuide } from "@/components/seo/area-guide";

type LandingTemplateProps = {
  heading: string;
  intro: string;
  content: ReactNode;
};

export function LandingTemplate({ heading, intro, content }: LandingTemplateProps) {
  return (
    <section className="section-wrap mt-10 space-y-8">
      <header className="rounded-2xl border border-brand-100 bg-white p-7">
        <h1 className="text-3xl font-bold">{heading}</h1>
        <p className="mt-3 text-brand-700">{intro}</p>
      </header>

      <div className="rounded-2xl border border-brand-100 bg-white p-7 text-brand-700">{content}</div>

      <AreaGuide
        title="Local Insights: Jagatpura, Jaipur"
        overview="Jagatpura offers residential growth, educational institutions, and upcoming infrastructure making it ideal for end-users and investors."
        facilities={[
          "Schools: VIBGYOR High, Ryan International",
          "Hospitals: EHCC, Jeevan Rekha",
          "Markets: Akshay Patra circle retail belt"
        ]}
        connectivity={[
          "Airport: approx 8-10 km",
          "Railway: Durgapura and Gandhi Nagar access",
          "Major roads: Tonk Road, Mahal Road"
        ]}
        highlights={[
          "Balanced inventory across flats and plots",
          "Good rental demand from students and professionals",
          "Steady yearly capital appreciation"
        ]}
      />

      <div className="rounded-2xl border border-brand-100 bg-brand-900 p-7 text-white">
        <h2 className="text-2xl font-bold">Explore Verified Listings</h2>
        <p className="mt-2 text-brand-50">Shortlist the best options with full support from enquiry to final possession.</p>
        <div className="mt-4 flex gap-3">
          <Link href="/properties" className="rounded bg-white px-4 py-2 font-semibold text-brand-900">
            View Properties
          </Link>
          <Link href="/contact" className="rounded border border-white/60 px-4 py-2 font-semibold">
            Talk to Expert
          </Link>
        </div>
      </div>
    </section>
  );
}
