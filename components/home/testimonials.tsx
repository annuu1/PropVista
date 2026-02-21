import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Ritika Sharma",
    location: "Jaipur",
    text: "PropVista helped us finalize a 3BHK in Jagatpura in less than two weeks. The process was transparent and smooth."
  },
  {
    name: "Vikas Gupta",
    location: "Mumbai",
    text: "Best real estate support for plots near Akshay Patra. Legal documents and negotiation were handled perfectly."
  },
  {
    name: "Nikhil Jain",
    location: "Rajasthan",
    text: "Strong inventory in Jaipur and fast response time. Highly professional team with local market understanding."
  }
];

export function Testimonials() {
  return (
    <section className="section-wrap mt-16">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">Social Proof</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">What Buyers Say</h2>
        </div>
        <p className="hidden text-sm text-slate-500 md:block">Trusted by families and investors across India</p>
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {testimonials.map((item) => (
          <article
            key={item.name}
            className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-[0_18px_42px_-28px_rgba(15,23,42,0.55)] transition hover:-translate-y-1"
          >
            <Quote className="h-5 w-5 text-emerald-600" />
            <p className="mt-3 text-sm text-slate-600">{item.text}</p>
            <div className="mt-4 flex items-center gap-1 text-amber-500">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-900">{item.name}</p>
            <p className="text-xs text-slate-500">{item.location}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
