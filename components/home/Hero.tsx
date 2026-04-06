import Link from "next/link";

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 md:py-28">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <div>
          <h1 className="font-display text-6xl md:text-7xl text-bark leading-none">
            Hanna-Mae
            <br />
            <span className="italic text-terracotta">Greenfield</span>
          </h1>
          <p className="mt-8 text-lg text-warm-gray leading-relaxed max-w-sm">
            Artist and arts educator making paper, painting, and drawing.
            Based in Philadelphia.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/work/painting"
              className="inline-block border border-bark px-6 py-2.5 text-sm tracking-wide text-bark hover:bg-bark hover:text-cream transition-colors"
            >
              View Work
            </Link>
            <Link
              href="/contact"
              className="inline-block px-6 py-2.5 text-sm tracking-wide text-terracotta hover:underline underline-offset-4 transition"
            >
              Get in touch →
            </Link>
          </div>
        </div>

        {/* Portrait placeholder */}
        <div className="aspect-[3/4] bg-sand flex items-end p-6">
          <p className="text-xs text-warm-gray italic">
            Portrait — add your image to /public/images/portrait.jpg
          </p>
        </div>
      </div>
    </section>
  );
}
