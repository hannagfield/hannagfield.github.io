import type { Artwork } from "@/lib/gallery";

interface GalleryGridProps {
  artworks: Artwork[];
}

export default function GalleryGrid({ artworks }: GalleryGridProps) {
  if (artworks.length === 0) {
    return (
      <p className="text-warm-gray text-sm italic">No works in this category yet.</p>
    );
  }

  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
      {artworks.map((artwork) => (
        <div key={artwork.slug} className="break-inside-avoid group">
          {/* Image placeholder — replace with next/image once you add photos */}
          <div className="w-full bg-sand aspect-[4/5] overflow-hidden">
            <div className="w-full h-full bg-sand group-hover:bg-[#ddd0be] transition-colors duration-300" />
          </div>
          <div className="mt-3 pb-6">
            <p className="text-sm font-medium text-bark">{artwork.title}</p>
            <p className="text-xs text-warm-gray mt-0.5">
              {artwork.medium}, {artwork.dimensions}, {artwork.year}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
