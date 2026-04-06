export type ProductType = "print" | "digital" | "class";

export interface Product {
  slug: string;
  title: string;
  type: ProductType;
  price: number; // in cents
  description: string;
  medium?: string;
  dimensions?: string;
  year?: number;
  image: string;
  stripePriceId: string; // add your Stripe Price ID here
  available: boolean;
}

export const products: Product[] = [
  // ── Physical prints ──────────────────────────────────────────────
  {
    slug: "brooklyn-venus-print",
    title: "Brooklyn Venus — Print",
    type: "print",
    price: 15000,
    description:
      "Archival giclée print of Brooklyn Venus (2024). Printed on heavyweight fine-art paper with archival inks.",
    medium: "Archival giclée print",
    dimensions: '20" × 30"',
    year: 2024,
    image: "/images/brooklyn-venus.jpg",
    stripePriceId: "",
    available: true,
  },
  {
    slug: "texas-summer-print",
    title: "Texas Summer — Print",
    type: "print",
    price: 12000,
    description:
      "Archival giclée print of Texas Summer (2023). Warm golden tones on linen.",
    medium: "Archival giclée print",
    dimensions: '20" × 30"',
    year: 2023,
    image: "/images/texas-summer.jpg",
    stripePriceId: "",
    available: true,
  },
  {
    slug: "morning-light-print",
    title: "Morning Light — Print",
    type: "print",
    price: 8000,
    description: "Archival giclée print of Morning Light (2023).",
    medium: "Archival giclée print",
    dimensions: '8" × 10"',
    year: 2023,
    image: "/images/morning-light.jpg",
    stripePriceId: "",
    available: true,
  },
  // ── Digital downloads ─────────────────────────────────────────────
  {
    slug: "studio-notes-pdf",
    title: "Studio Notes — Digital PDF",
    type: "digital",
    price: 800,
    description:
      "A 20-page PDF with process notes, materials lists, color mixing guides, and studio reflections from two years of oil painting practice.",
    image: "/images/studio-notes.jpg",
    stripePriceId: "",
    available: true,
  },
  // ── Class bookings ────────────────────────────────────────────────
  {
    slug: "oil-painting-fundamentals",
    title: "Oil Painting Fundamentals",
    type: "class",
    price: 18000,
    description:
      "A 4-week introduction to oil painting. Covers color mixing, brush technique, and composition. Limited to 8 participants.",
    image: "/images/class-oil.jpg",
    stripePriceId: "",
    available: true,
  },
  {
    slug: "hand-papermaking-workshop",
    title: "Hand Papermaking Workshop",
    type: "class",
    price: 9500,
    description:
      "A one-day workshop exploring the history and craft of hand papermaking. All materials provided. Limited to 6 participants.",
    image: "/images/class-paper.jpg",
    stripePriceId: "",
    available: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(cents / 100);
}

export const productTypeLabel: Record<ProductType, string> = {
  print: "Original Print",
  digital: "Digital Download",
  class: "Class / Workshop",
};
