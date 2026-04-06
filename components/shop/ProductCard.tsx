import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatPrice, productTypeLabel } from "@/lib/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/shop/${product.slug}`} className="group block">
      {/* Image placeholder */}
      <div className="aspect-[4/5] bg-sand overflow-hidden">
        <div className="w-full h-full bg-sand group-hover:bg-[#ddd0be] transition-colors duration-300" />
      </div>

      <div className="mt-3">
        <span className="text-xs uppercase tracking-widest text-sage">
          {productTypeLabel[product.type]}
        </span>
        <h3 className="font-display text-xl text-bark mt-1">{product.title}</h3>
        {product.dimensions && (
          <p className="text-xs text-warm-gray mt-0.5">{product.dimensions}</p>
        )}
        <p className="text-sm font-medium text-bark mt-2">
          {formatPrice(product.price)}
        </p>
        {!product.available && (
          <p className="text-xs text-warm-gray mt-1">Sold out</p>
        )}
      </div>
    </Link>
  );
}
