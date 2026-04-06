import type { Metadata } from "next";
import ClassCard from "@/components/teaching/ClassCard";
import { classes } from "@/lib/classes";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Teaching",
  description:
    "Classes, workshops, and seminars with Hanna-Mae Greenfield — oil painting, paper making, and critical making.",
};

export default function TeachingPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="max-w-xl mb-16">
        <h1 className="font-display text-5xl text-bark mb-4">Teaching</h1>
        <p className="text-sm text-warm-gray leading-relaxed">
          My teaching practice centers empathy-building, cooperative learning,
          and cross-cultural dialogue through material-based narrative. I offer
          classes and workshops in painting, paper making, and critical making
          at various skill levels.
        </p>
        <p className="text-sm text-warm-gray leading-relaxed mt-3">
          Interested in a private lesson, school residency, or custom workshop?{" "}
          <Link href="/contact" className="text-terracotta hover:underline underline-offset-4">
            Get in touch.
          </Link>
        </p>
      </div>

      {/* Classes grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map((cls) => (
          <ClassCard key={cls.slug} cls={cls} />
        ))}
      </div>

      {/* Approach section */}
      <div className="mt-24 border-t border-sand pt-16 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="font-display text-4xl text-bark mb-6">
            Pedagogical Approach
          </h2>
          <div className="space-y-4 text-sm text-bark leading-relaxed">
            <p>
              I believe in the studio as a site of inquiry. My classes draw on
              personal storytelling and object histories as foundations for
              image-making, helping students develop patience and creative
              confidence alongside technical skill.
            </p>
            <p>
              Currently I work at the Loretta C. Duckworth Scholars Studio at
              Temple University, developing secondary art curriculum that
              integrates 3D scanning and printing technologies with traditional
              media.
            </p>
          </div>
        </div>
        <div>
          <h2 className="font-display text-4xl text-bark mb-6">
            School &amp; Community Work
          </h2>
          <div className="space-y-4 text-sm text-bark leading-relaxed">
            <p>
              I am available for school residencies, community art programs, and
              collaborative mural projects. Recent community work includes
              leading the Philly Cares student mural initiative across 15
              Philadelphia schools.
            </p>
            <Link
              href="/contact"
              className="inline-block border border-bark px-6 py-2.5 text-sm tracking-wide text-bark hover:bg-bark hover:text-cream transition-colors mt-4"
            >
              Work with me
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
