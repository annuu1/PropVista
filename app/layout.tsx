import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { LeadCapturePopup } from "@/components/forms/lead-capture-popup";
import { Header } from "@/components/header";
import { Providers } from "@/components/providers";
import { localBusinessSchema } from "@/lib/seo";
import { buildMetadata } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = buildMetadata({
  title: "Properties in Jaipur | PropVista",
  description:
    "Find verified flats, plots, villas, and commercial property in Jaipur with dedicated focus on Jagatpura and Akshay Patra.",
  path: "/"
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="CBy9i2_ff891bdqKze64mg2OYR_aOFVRTF4-01jGcB4" />
      </head>
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
          <LeadCapturePopup />
        </Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      </body>
    </html>
  );
}
