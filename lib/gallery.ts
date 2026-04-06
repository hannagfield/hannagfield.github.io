export interface Artwork {
  slug: string;
  title: string;
  year: number;
  medium: string;
  dimensions: string;
  image: string;
  category: "painting" | "paper-making" | "printmaking";
}

export const artworks: Artwork[] = [
  // ── Paintings ─────────────────────────────────────────────────────
  {
    slug: "morning-light",
    title: "Morning Light",
    year: 2023,
    medium: "Oil on linen panel",
    dimensions: '8" × 10"',
    image: "/images/morning-light.jpg",
    category: "painting",
  },
  {
    slug: "prayer-hands",
    title: "Prayer Hands",
    year: 2023,
    medium: "Oil on canvas",
    dimensions: '16" × 20"',
    image: "/images/prayer-hands.jpg",
    category: "painting",
  },
  {
    slug: "brooklyn-venus",
    title: "Brooklyn Venus",
    year: 2024,
    medium: "Oil on wood panel",
    dimensions: '20" × 30"',
    image: "/images/brooklyn-venus.jpg",
    category: "painting",
  },
  {
    slug: "summer-in-brooklyn",
    title: "Summer in Brooklyn",
    year: 2024,
    medium: "Oil on aluminum panel",
    dimensions: '20" × 30"',
    image: "/images/summer-in-brooklyn.jpg",
    category: "painting",
  },
  {
    slug: "adventure-and-stability",
    title: "Adventure and Stability",
    year: 2023,
    medium: "Oil on linen panel",
    dimensions: '9" × 12"',
    image: "/images/adventure-and-stability.jpg",
    category: "painting",
  },
  {
    slug: "expired-polaroid-of-cathie",
    title: "Expired Polaroid of Cathie",
    year: 2023,
    medium: "Oil on board",
    dimensions: '14" × 15"',
    image: "/images/expired-polaroid-of-cathie.jpg",
    category: "painting",
  },
  {
    slug: "texas-summer",
    title: "Texas Summer",
    year: 2023,
    medium: "Oil on linen",
    dimensions: '20" × 30"',
    image: "/images/texas-summer.jpg",
    category: "painting",
  },
  {
    slug: "morning-air",
    title: "Morning Air",
    year: 2023,
    medium: "Oil on canvas",
    dimensions: '16" × 19"',
    image: "/images/morning-air.jpg",
    category: "painting",
  },
  {
    slug: "untitled-oil-2023",
    title: "Untitled",
    year: 2023,
    medium: "Oil on linen",
    dimensions: '9" × 12"',
    image: "/images/untitled-oil-2023.jpg",
    category: "painting",
  },
  {
    slug: "untitled-acrylic-2023",
    title: "Untitled",
    year: 2023,
    medium: "Acrylic on linen",
    dimensions: '9" × 12"',
    image: "/images/untitled-acrylic-2023.jpg",
    category: "painting",
  },
  // ── Paper Making ──────────────────────────────────────────────────
  {
    slug: "paper-01",
    title: "Sheet Study I",
    year: 2023,
    medium: "Handmade cotton rag paper",
    dimensions: '11" × 14"',
    image: "/images/paper-01.jpg",
    category: "paper-making",
  },
  {
    slug: "paper-02",
    title: "Sheet Study II",
    year: 2024,
    medium: "Handmade abacá paper",
    dimensions: '8" × 10"',
    image: "/images/paper-02.jpg",
    category: "paper-making",
  },
  {
    slug: "paper-03",
    title: "Botanical Inclusion",
    year: 2024,
    medium: "Handmade paper with plant inclusions",
    dimensions: '12" × 16"',
    image: "/images/paper-03.jpg",
    category: "paper-making",
  },
  // ── Printmaking ────────────────────────────────────────────────────
  {
    slug: "print-01",
    title: "Impression I",
    year: 2023,
    medium: "Screenprint, 2 colors",
    dimensions: '11" × 17"',
    image: "/images/print-01.jpg",
    category: "printmaking",
  },
  {
    slug: "print-02",
    title: "Impression II",
    year: 2024,
    medium: "Linocut on handmade paper",
    dimensions: '9" × 12"',
    image: "/images/print-02.jpg",
    category: "printmaking",
  },
];

export function getByCategory(category: Artwork["category"]): Artwork[] {
  return artworks.filter((a) => a.category === category);
}
