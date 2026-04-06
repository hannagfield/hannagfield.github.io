const news = [
  {
    date: "2025",
    text: "Led Critical Making Workshop at Temple University Libraries.",
  },
  {
    date: "2025",
    text: "Selected as project leader for the Philly Cares student mural initiative — 15 partner schools.",
  },
  {
    date: "2024",
    text: 'Featured in "Just Like Heaven" at Random Access Gallery, New York, NY.',
  },
  {
    date: "2024",
    text: "Work listed on Collect Bean platform.",
  },
];

export default function NewsSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 border-t border-sand">
      <h2 className="font-display text-4xl text-bark mb-10">News</h2>
      <ul className="divide-y divide-sand">
        {news.map((item, i) => (
          <li key={i} className="py-4 flex gap-8 items-baseline">
            <span className="text-xs text-warm-gray w-10 shrink-0">{item.date}</span>
            <p className="text-sm text-bark leading-relaxed">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
