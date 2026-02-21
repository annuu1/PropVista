import { Hero } from "@/components/home/hero";
import { Testimonials } from "@/components/home/testimonials";
import { TrustSection } from "@/components/home/trust-section";
import { PropertyGrid } from "@/components/properties/property-grid";
import { AreaGuide } from "@/components/seo/area-guide";
import { getFeaturedProperties } from "@/lib/properties";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featured = await getFeaturedProperties();

  return (
    <>
      <Hero />
      <section className="section-wrap mt-12 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-[0_24px_58px_-38px_rgba(15,23,42,0.65)] sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">Featured Collection</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Featured Properties in Jaipur</h2>
            <p className="mt-2 text-sm text-slate-600">
              Handpicked homes and investment assets powered by real estate insights and verified transaction behavior.
            </p>
          </div>
          <p className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
            SEO Focus: India property search, Rajasthan rentals
          </p>
        </div>
        <div className="mt-6">
          <PropertyGrid properties={featured} />
        </div>
      </section>

      <section className="section-wrap mt-10 rounded-2xl border border-emerald-200 bg-emerald-50/75 p-4 text-sm text-emerald-900 sm:p-5">
        <p className="font-semibold">AI Market Signal:</p>
        <p className="mt-1">
          Buyer intent is strongest near high-connectivity corridors. Users from Rajasthan, IN are actively searching for 2-3 BHK rentals and
          ready-to-move inventory.
        </p>
      </section>

      <section className="section-wrap mt-16">
        <AreaGuide
          title="Jagatpura Area Guide"
          overview="Jagatpura is among Jaipur's fastest-growing residential zones with strong demand for flats and plotted developments, especially around Akshay Patra and Mahal Road."
          facilities={[
            "JECRC University and Poornima University",
            "EHCC and Apex Hospitals",
            "Akshay Patra Temple and local shopping hubs"
          ]}
          connectivity={[
            "15-20 min to Jaipur International Airport",
            "Excellent access via Mahal Road and Tonk Road",
            "Nearby railway connectivity via Durgapura"
          ]}
          highlights={[
            "High rental demand",
            "Growing social infrastructure",
            "Strong appreciation potential"
          ]}
        />
      </section>

      <TrustSection />
      <Testimonials />
    </>
  );
}
