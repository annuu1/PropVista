import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-950 text-slate-200">
      <div className="section-wrap grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <BrandLogo className="text-base font-semibold tracking-tight" tone="light" />
          <p className="mt-3 text-sm text-slate-300">Trusted property experts for Jagatpura, Akshay Patra, and all prime Jaipur zones.</p>
        </div>
        <div>
          <h4 className="font-semibold text-white">Popular Searches</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li><Link href="/seo/jaipur-real-estate" className="hover:text-emerald-300">Properties in Jaipur</Link></li>
            <li><Link href="/seo/jagatpura-properties" className="hover:text-emerald-300">Property in Jagatpura Jaipur</Link></li>
            <li><Link href="/seo/flats-in-jagatpura" className="hover:text-emerald-300">Flats in Jagatpura</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">Contact</h4>
          <p className="mt-3 text-sm text-slate-300">+91-9376965381</p>
          <p className="text-sm text-slate-300">avninaina223@gmail.com</p>
        </div>
        <div>
          <h4 className="font-semibold text-white">Address</h4>
          <p className="mt-3 text-sm text-slate-300">Near Akshay Patra Chauraha, Jagatpura, Jaipur, Rajasthan</p>
        </div>
      </div>
      <div className="section-wrap border-t border-slate-800 py-4 text-xs text-slate-400">
        India property search platform with verified listings, real estate insights, and Rajasthan rentals guidance.
      </div>
    </footer>
  );
}
