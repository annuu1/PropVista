import type { Metadata } from "next";
import { LandingTemplate } from "@/components/seo/landing-template";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Flats in Jagatpura Jaipur | 2BHK 3BHK Apartments",
  description: "Explore premium and budget flats in Jagatpura Jaipur with amenities, connectivity, and legal verified inventory.",
  path: "/seo/flats-in-jagatpura"
});

export default function FlatsInJagatpuraPage() {
  return (
    <LandingTemplate
      heading="Flats in Jagatpura Jaipur"
      intro="Apartments in Jagatpura are ideal for families and professionals due to schools, hospitals, and quick airport access."
      content={
        <>
          <p>
            The strongest demand remains in gated 2BHK and 3BHK units with clubhouse and security. Micro-locations near Akshay Patra and Railway overbridge hold superior resale value.
          </p>
          <p className="mt-3">
            Compare ready-to-move and under-construction flats based on possession timeline, developer track record, and budget.
          </p>
        </>
      }
    />
  );
}
