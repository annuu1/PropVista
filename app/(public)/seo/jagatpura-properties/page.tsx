import type { Metadata } from "next";
import { LandingTemplate } from "@/components/seo/landing-template";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Property in Jagatpura Jaipur | Buy Verified Listings",
  description: "Find trusted property in Jagatpura Jaipur including apartments, villas, and plots near Akshay Patra.",
  path: "/seo/jagatpura-properties"
});

export default function JagatpuraPropertiesPage() {
  return (
    <LandingTemplate
      heading="Property in Jagatpura Jaipur"
      intro="Jagatpura combines affordable and premium segments, making it a preferred destination for homebuyers and investors."
      content={
        <>
          <p>
            The locality has strong absorption in 2BHK and 3BHK inventory, plus plotted townships around Akshay Patra and Mahal Road. New launches and ready projects both show stable demand in this micro-market.
          </p>
          <p className="mt-3">
            Buyers benefit from growing retail, strong educational presence, and practical commuting to central Jaipur.
          </p>
        </>
      }
    />
  );
}
