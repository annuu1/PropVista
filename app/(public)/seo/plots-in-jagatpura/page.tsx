import type { Metadata } from "next";
import { LandingTemplate } from "@/components/seo/landing-template";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Plots in Jagatpura Jaipur | Residential Plot Investment",
  description: "Discover legal residential plots in Jagatpura Jaipur with growth potential, wide roads, and planned infrastructure.",
  path: "/seo/plots-in-jagatpura"
});

export default function PlotsInJagatpuraPage() {
  return (
    <LandingTemplate
      heading="Plots in Jagatpura Jaipur"
      intro="Plot investment in Jagatpura continues to grow due to upcoming infra and expanding residential demand."
      content={
        <>
          <p>
            Buyers should verify title records, approved map, zoning, and road width before finalizing. PropVista supports legal scrutiny and fair valuation for every plot option.
          </p>
          <p className="mt-3">
            East Jaipur plotted corridors have shown consistent long-term appreciation, especially near established civic facilities.
          </p>
        </>
      }
    />
  );
}
