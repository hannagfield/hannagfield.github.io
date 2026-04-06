import type { Metadata } from "next";
import GalleryGrid from "@/components/work/GalleryGrid";
import { getByCategory } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Painting",
  description:
    "Oil paintings on linen, canvas, wood panel, and aluminum by Hanna-Mae Greenfield.",
};

export default function PaintingPage() {
  const paintings = getByCategory("painting");

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-12">
        <h1 className="font-display text-5xl text-bark">Painting</h1>
        <p className="mt-3 text-warm-gray text-sm max-w-lg">
          Oil and acrylic on linen, canvas, wood panel, and aluminum.
          Work spanning 2023–present.
        </p>
      </div>
      <GalleryGrid artworks={paintings} />
    </div>
  );
}
