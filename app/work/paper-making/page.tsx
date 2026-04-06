import type { Metadata } from "next";
import GalleryGrid from "@/components/work/GalleryGrid";
import { getByCategory } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Paper Making",
  description:
    "Handmade paper works by Hanna-Mae Greenfield — cotton rag, abacá, and botanically-embedded sheets.",
};

export default function PaperMakingPage() {
  const works = getByCategory("paper-making");

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-12">
        <h1 className="font-display text-5xl text-bark">Paper Making</h1>
        <p className="mt-3 text-warm-gray text-sm max-w-lg">
          Handmade sheets in cotton rag, abacá, and plant-inclusion compositions.
          Exploring the ecology and materiality of paper as both medium and subject.
        </p>
      </div>
      <GalleryGrid artworks={works} />
    </div>
  );
}
