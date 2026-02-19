export function TrustSection() {
  const points = [
    "Verified and curated listings",
    "Dedicated advisor for every enquiry",
    "Assistance with legal and home loan process",
    "Data-driven pricing guidance for Jaipur"
  ];

  return (
    <section className="section-wrap mt-16 rounded-2xl border border-brand-100 bg-white p-8">
      <h2 className="text-3xl font-bold">Why Choose PropVista?</h2>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {points.map((point) => (
          <p key={point} className="rounded-md bg-brand-50 p-3 text-sm text-brand-700">
            {point}
          </p>
        ))}
      </div>
    </section>
  );
}
