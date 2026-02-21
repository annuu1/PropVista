import { CircleCheckBig, Compass, Landmark, Sparkles } from "lucide-react";

export function AreaGuide({
  title,
  overview,
  facilities,
  connectivity,
  highlights
}: {
  title: string;
  overview: string;
  facilities: string[];
  connectivity: string[];
  highlights: string[];
}) {
  return (
    <section className="space-y-6 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.5)] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">{title}</h2>
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">
          <Sparkles className="h-3.5 w-3.5" />
          Local Intelligence
        </span>
      </div>
      <p className="text-slate-600">{overview}</p>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-slate-50/75 p-4">
          <h3 className="inline-flex items-center gap-2 font-semibold text-slate-900">
            <Landmark className="h-4 w-4 text-emerald-600" />
            Nearby Facilities
          </h3>
          <ul className="mt-2 space-y-2 text-sm text-slate-600">
            {facilities.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CircleCheckBig className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-slate-50/75 p-4">
          <h3 className="inline-flex items-center gap-2 font-semibold text-slate-900">
            <Compass className="h-4 w-4 text-emerald-600" />
            Connectivity
          </h3>
          <ul className="mt-2 space-y-2 text-sm text-slate-600">
            {connectivity.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CircleCheckBig className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-slate-50/75 p-4">
          <h3 className="inline-flex items-center gap-2 font-semibold text-slate-900">
            <Sparkles className="h-4 w-4 text-emerald-600" />
            Local Highlights
          </h3>
          <ul className="mt-2 space-y-2 text-sm text-slate-600">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CircleCheckBig className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
