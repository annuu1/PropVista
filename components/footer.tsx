import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/60 bg-white/70 backdrop-blur">
      <div className="section-wrap grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <BrandLogo className="text-base font-semibold tracking-tight" />
          <p className="mt-3 text-sm text-brand-700">Trusted property experts for Jagatpura, Akshay Patra, and all prime Jaipur zones.</p>
        </div>
        <div>
          <h4 className="font-semibold">Popular Searches</h4>
          <ul className="mt-3 space-y-2 text-sm text-brand-700">
            <li><Link href="/seo/jaipur-real-estate">Properties in Jaipur</Link></li>
            <li><Link href="/seo/jagatpura-properties">Property in Jagatpura Jaipur</Link></li>
            <li><Link href="/seo/flats-in-jagatpura">Flats in Jagatpura</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Contact</h4>
          <p className="mt-3 text-sm text-brand-700">+91-98765-43210</p>
          <p className="text-sm text-brand-700">hello@propvista.in</p>
        </div>
        <div>
          <h4 className="font-semibold">Address</h4>
          <p className="mt-3 text-sm text-brand-700">Near Akshay Patra Chauraha, Jagatpura, Jaipur, Rajasthan</p>
        </div>
      </div>
    </footer>
  );
}
