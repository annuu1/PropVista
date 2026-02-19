import type { Metadata } from "next";
import { LandingTemplate } from "@/components/seo/landing-template";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Residential Properties Jaipur | Homes and Plots",
  description: "Find top residential properties in Jaipur including flats, villas, and plots in growth zones like Jagatpura.",
  path: "/seo/residential-properties-jaipur"
});

export default function ResidentialPropertiesJaipurPage() {
  return (
    <LandingTemplate
      heading="Residential Properties in Jaipur"
      intro="Jaipur offers diversified residential inventory across affordable, mid-segment, and premium projects."
      content={
        <>
          <p>
            Whether you need a self-use apartment or land parcel for long-term returns, localized market guidance is essential. Jagatpura provides a balanced mix of affordability and future upside.
          </p>
          <p className="mt-3">
            PropVista assists with shortlist creation, site visits, negotiation strategy, and closing support.
          </p>
        </>
      }
    />
  );
}
