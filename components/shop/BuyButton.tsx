"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/products";

interface BuyButtonProps {
  product: Product;
}

export default function BuyButton({ product }: BuyButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    if (!product.available) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: product.slug }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong");
      }

      const { url } = await res.json();
      if (url) {
        window.location.href = url;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <button
        onClick={handleCheckout}
        disabled={loading || !product.available}
        className={`w-full border py-3 text-sm tracking-wide transition-colors ${
          product.available
            ? "border-bark text-bark hover:bg-bark hover:text-cream cursor-pointer"
            : "border-sand text-warm-gray cursor-not-allowed"
        }`}
      >
        {loading
          ? "Redirecting..."
          : product.available
          ? `Purchase — ${formatPrice(product.price)}`
          : "Sold Out"}
      </button>
      {error && <p className="text-xs text-terracotta">{error}</p>}
      {product.type === "digital" && (
        <p className="text-xs text-warm-gray">
          Download link delivered by email after purchase.
        </p>
      )}
      {product.type === "print" && (
        <p className="text-xs text-warm-gray">
          Shipped within 5–7 business days. Contact for international shipping.
        </p>
      )}
    </div>
  );
}
