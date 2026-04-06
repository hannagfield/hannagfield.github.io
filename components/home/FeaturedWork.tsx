import Link from "next/link";
import { artworks } from "@/lib/gallery";

const featured = artworks
  .filter((a) => a.category === "painting")
  .slice(0, 3);

export default function FeaturedWork() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 border-t border-sand">
      <div className="flex items-end justify-between mb-10">
        <h2 className="font-display text-4xl text-bark">Recent Work</h2>
        <Link
          href="/work/painting"
          className="text-sm text-terracotta hover:underline underline-offset-4"
        >
          View all →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {featured.map((artwork) => (
          <Link
            key={artwork.slug}
            href="/work/painting"
            className="group block"
          >
            {/* Image placeholder */}
            <div className="aspect-[4/5] bg-sand overflow-hidden">
              <div className="w-full h-full bg-sand group-hover:bg-[#ddd0be] transition-colors duration-300 flex items-end p-4">
                <span className="text-xs text-warm-gray italic opacity-0 group-hover:opacity-100 transition-opacity">
                  {artwork.title}
                </span>
              </div>
            </div>
            <div className="mt-3">
              <p className="text-sm font-medium text-bark">{artwork.title}</p>
              <p className="text-xs text-warm-gray mt-0.5">
                {artwork.medium}, {artwork.year}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
