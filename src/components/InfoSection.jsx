const features = [
  {
    id: 1,
    icon: "🧩",
    title: "Wide Range of Event Supplies",
    description:
      "Access a complete catalog of event-ready inventory across technical, decor, and logistics needs.",
  },
  {
    id: 2,
    icon: "✅",
    title: "Verified Manpower",
    description:
      "Hire trusted and trained crews for setup, operations, and on-site support with confidence.",
  },
  {
    id: 3,
    icon: "⚡",
    title: "Quick Delivery & Setup",
    description:
      "Meet tight timelines with streamlined dispatch, fast turnaround, and punctual setup teams.",
  },
  {
    id: 4,
    icon: "💰",
    title: "Affordable Pricing",
    description:
      "Get transparent and competitive rates built for startups, agencies, and enterprise events.",
  },
];

const InfoSection = () => {
  return (
    <section className="bg-slate-100 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-7 sm:mb-10">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Why Choose Show Rental Company?
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.id}
              className="flex h-full min-h-52 flex-col rounded-xl bg-white p-5 shadow-soft transition hover:-translate-y-1"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-brand/10 text-2xl">
                {feature.icon}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">{feature.title}</h3>
              <p className="text-sm leading-6 text-slate-600">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InfoSection;
