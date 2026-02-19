const testimonials = [
  {
    name: "Ritika Sharma",
    text: "PropVista helped us finalize a 3BHK in Jagatpura in less than two weeks. The process was transparent and smooth."
  },
  {
    name: "Vikas Gupta",
    text: "Best real estate support for plots near Akshay Patra. Legal documents and negotiation were handled perfectly."
  },
  {
    name: "Nikhil Jain",
    text: "Strong inventory in Jaipur and fast response time. Highly professional team with local market understanding."
  }
];

export function Testimonials() {
  return (
    <section className="section-wrap mt-16">
      <h2 className="text-3xl font-bold">What Buyers Say</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {testimonials.map((item) => (
          <article key={item.name} className="rounded-xl border border-brand-100 bg-white p-5">
            <p className="text-sm text-brand-700">"{item.text}"</p>
            <p className="mt-4 text-sm font-semibold">{item.name}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
