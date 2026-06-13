import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Real Estate Experts in Jaipur | PropVista",
  description: "Connect with PropVista for flats, plots, and villas in Jagatpura and across Jaipur.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <section className="section-wrap mt-10 grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Talk to Jaipur Property Experts</h1>
        <p className="text-brand-700">Share your budget and requirements. Our advisor will connect with suitable options in Jagatpura and nearby localities.</p>
        <div className="rounded-xl border border-brand-100 bg-white p-5 text-sm text-brand-700">
          <p><strong>Phone:</strong> +91-9376965381</p>
          <p><strong>Email:</strong> avninaina223@gmail.com</p>
          <p><strong>Office:</strong> Akshay Patra, Jagatpura, Jaipur</p>
        </div>
      </div>
      <EnquiryForm />
    </section>
  );
}
