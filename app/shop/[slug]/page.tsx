import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { products, getProductBySlug, formatPrice, productTypeLabel } from "@/lib/products";
import BuyButton from "@/components/shop/BuyButton";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.title,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Breadcrumb */}
      <nav className="text-xs text-warm-gray mb-10 flex gap-2">
        <Link href="/shop" className="hover:text-terracotta transition-colors">
          Shop
        </Link>
        <span>/</span>
        <span>{product.title}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-16">
        {/* Image */}
        <div className="aspect-[4/5] bg-sand" />

        {/* Details */}
        <div className="flex flex-col gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-sage">
              {productTypeLabel[product.type]}
            </span>
            <h1 className="font-display text-4xl text-bark mt-2">
              {product.title}
            </h1>
            {product.year && (
              <p className="text-sm text-warm-gray mt-1">{product.year}</p>
            )}
          </div>

          {(product.medium || product.dimensions) && (
            <div className="border-t border-b border-sand py-4 space-y-1">
              {product.medium && (
                <p className="text-sm text-bark">
                  <span className="text-warm-gray">Medium:</span> {product.medium}
                </p>
              )}
              {product.dimensions && (
                <p className="text-sm text-bark">
                  <span className="text-warm-gray">Dimensions:</span>{" "}
                  {product.dimensions}
                </p>
              )}
            </div>
          )}

          <p className="text-sm text-bark leading-relaxed">
            {product.description}
          </p>

          <div className="text-2xl font-display text-bark">
            {formatPrice(product.price)}
          </div>

          <BuyButton product={product} />
        </div>
      </div>
    </div>
  );
}
