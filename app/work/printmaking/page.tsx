import type { Metadata } from "next";
import GalleryGrid from "@/components/work/GalleryGrid";
import { getByCategory } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Printmaking",
  description:
    "Screenprints, linocuts, and relief prints by Hanna-Mae Greenfield.",
};

export default function PrintmakingPage() {
  const works = getByCategory("printmaking");

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-12">
        <h1 className="font-display text-5xl text-bark">Printmaking</h1>
        <p className="mt-3 text-warm-gray text-sm max-w-lg">
          Screenprints, linocuts, and relief works — often on handmade paper.
          Work spanning 2023–present.
        </p>
      </div>
      <GalleryGrid artworks={works} />
    </div>
  );
}
