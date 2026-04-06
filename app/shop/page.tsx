import type { Metadata } from "next";
import ProductCard from "@/components/shop/ProductCard";
import { products, type ProductType } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Prints, digital downloads, and class bookings from Hanna-Mae Greenfield.",
};

const filters: { label: string; value: ProductType | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Prints", value: "print" },
  { label: "Digital", value: "digital" },
  { label: "Classes", value: "class" },
];

export default function ShopPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-12">
        <h1 className="font-display text-5xl text-bark">Shop</h1>
        <p className="mt-3 text-sm text-warm-gray max-w-lg">
          Archival prints, digital resources, and class enrollments. All
          purchases support an independent studio practice.
        </p>
      </div>

      {/* Category sections */}
      {filters.slice(1).map(({ label, value }) => {
        const items = products.filter((p) => p.type === value);
        if (items.length === 0) return null;
        return (
          <div key={value} className="mb-20">
            <h2 className="font-display text-3xl text-bark border-b border-sand pb-4 mb-8">
              {label}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {items.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
