import type { Metadata } from "next";
import { LandingTemplate } from "@/components/seo/landing-template";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Jaipur Real Estate | Properties in Jaipur Rajasthan",
  description: "Comprehensive guide and listings for real estate in Jaipur Rajasthan with top opportunities in Jagatpura.",
  path: "/seo/jaipur-real-estate"
});

export default function JaipurRealEstatePage() {
  return (
    <LandingTemplate
      heading="Jaipur Real Estate Market"
      intro="Jaipur remains one of Rajasthan's strongest residential markets with high demand in east Jaipur localities like Jagatpura and Mahindra SEZ corridor."
      content={
        <>
          <p>
            Buyers searching for properties in Jaipur prioritize connectivity, social infrastructure, and legal clarity. Jagatpura and Akshay Patra pocket consistently attract end users due to wide roads, educational hubs, and fast access to airport and Tonk Road.
          </p>
          <p className="mt-3">
            From ready-to-move flats to JDA approved plots, PropVista provides verified options aligned to budget and investment goals.
          </p>
        </>
      }
    />
  );
}
