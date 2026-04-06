import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Hanna-Mae Greenfield is an artist and arts educator making paper, painting, and drawing, based in Philadelphia.",
};

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Portrait */}
        <div className="md:sticky md:top-28">
          <div className="aspect-[3/4] bg-sand flex items-end p-6">
            <p className="text-xs text-warm-gray italic">
              Add your portrait to /public/images/portrait.jpg
            </p>
          </div>
        </div>

        {/* Bio */}
        <div>
          <h1 className="font-display text-5xl text-bark mb-8">About</h1>

          <div className="prose prose-sm max-w-none space-y-5 text-bark leading-relaxed">
            <p>
              Hanna-Mae Greenfield is an artist and arts educator making paper,
              painting, and drawing. Her practice investigates how learners can
              leverage technology, personal storytelling, and object histories to
              develop patience while exploring identity and interpersonal
              dynamics.
            </p>
            <p>
              Originally from Plano, Texas, she holds a BFA in Fine Arts and
              Design from the Maryland Institute College of Art and is currently
              pursuing an M.Ed. in Art Education at the Tyler School of Art and
              Architecture at Temple University. She has studied abroad in Rome
              and exhibited work in Philadelphia, Baltimore, New York, and Rome.
            </p>
            <p>
              She currently works at the Loretta C. Duckworth Scholars Studio,
              where she engages with 3D scanning and printing technologies for
              secondary art curriculum development. Her pedagogical approach
              centers empathy-building, cooperative learning, and cross-cultural
              dialogue through material-based narrative practices.
            </p>
          </div>

          {/* CV highlights */}
          <div className="mt-12">
            <h2 className="font-display text-3xl text-bark mb-6">Selected Activity</h2>
            <ul className="divide-y divide-sand">
              {[
                {
                  year: "2025",
                  desc: "Critical Making Workshop, Temple University Libraries",
                },
                {
                  year: "2025",
                  desc: "Project Leader, Philly Cares Mural Initiative (15 schools)",
                },
                {
                  year: "2024",
                  desc: '"Just Like Heaven," Random Access Gallery, New York, NY',
                },
                {
                  year: "2024",
                  desc: "Work listed on Collect Bean platform",
                },
                {
                  year: "2023–",
                  desc: "Loretta C. Duckworth Scholars Studio, Temple University",
                },
              ].map((item, i) => (
                <li key={i} className="py-4 flex gap-8 items-baseline">
                  <span className="text-xs text-warm-gray w-12 shrink-0">
                    {item.year}
                  </span>
                  <span className="text-sm text-bark">{item.desc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-block border border-bark px-6 py-2.5 text-sm tracking-wide text-bark hover:bg-bark hover:text-cream transition-colors"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
