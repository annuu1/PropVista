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
      <section className="section-wrap mt-12 space-y-5">
        <h2 className="text-3xl font-bold">Featured Properties in Jaipur</h2>
        <PropertyGrid properties={featured} />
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
