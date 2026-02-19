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
    <section className="space-y-6 rounded-2xl border border-brand-100 bg-white p-6">
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="text-brand-700">{overview}</p>
      <div className="grid gap-5 md:grid-cols-3">
        <div>
          <h3 className="font-semibold">Nearby Facilities</h3>
          <ul className="mt-2 space-y-1 text-sm text-brand-700">
            {facilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold">Connectivity</h3>
          <ul className="mt-2 space-y-1 text-sm text-brand-700">
            {connectivity.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold">Local Highlights</h3>
          <ul className="mt-2 space-y-1 text-sm text-brand-700">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
