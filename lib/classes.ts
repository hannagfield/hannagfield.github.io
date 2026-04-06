export interface ClassOffering {
  slug: string;
  title: string;
  description: string;
  details: string[];
  capacity: string;
  price: number;
  format: "in-person" | "online" | "hybrid";
  image: string;
  shopSlug?: string; // links to shop product for booking
}

export const classes: ClassOffering[] = [
  {
    slug: "oil-painting-fundamentals",
    title: "Oil Painting Fundamentals",
    description:
      "A 4-week introduction to oil painting for beginners and those returning to the practice. We move through color mixing, layering, and composition while drawing on personal storytelling as a foundation for image-making.",
    details: [
      "4 sessions, 2 hours each",
      "Small group — 8 students max",
      "All skill levels welcome",
      "Materials list provided upon enrollment",
    ],
    capacity: "8 students",
    price: 18000,
    format: "in-person",
    image: "/images/class-oil.jpg",
    shopSlug: "oil-painting-fundamentals",
  },
  {
    slug: "hand-papermaking-workshop",
    title: "Hand Papermaking Workshop",
    description:
      "A one-day workshop exploring the history, ecology, and craft of hand papermaking. Participants learn to pull sheets, use a deckle, and experiment with inclusions. No prior experience needed.",
    details: [
      "One full day (10am – 4pm)",
      "Limited to 6 participants",
      "All materials provided",
      "Take home a bundle of handmade paper",
    ],
    capacity: "6 students",
    price: 9500,
    format: "in-person",
    image: "/images/class-paper.jpg",
    shopSlug: "hand-papermaking-workshop",
  },
  {
    slug: "critical-making-seminar",
    title: "Critical Making Seminar",
    description:
      "An ongoing seminar series exploring the intersection of technology, material culture, and identity through hands-on making. Topics rotate — past sessions have included 3D scanning, letterpress, and natural dyeing.",
    details: [
      "Monthly sessions, 2.5 hours",
      "Open enrollment",
      "Sliding scale pricing available",
      "Rooted in empathy-building and cooperative learning",
    ],
    capacity: "12 students",
    price: 4500,
    format: "in-person",
    image: "/images/class-critical.jpg",
  },
];
