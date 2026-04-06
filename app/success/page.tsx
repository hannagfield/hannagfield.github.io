import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Order Confirmed",
};

export default function SuccessPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-32 text-center">
      <h1 className="font-display text-5xl text-bark mb-4">Thank you.</h1>
      <p className="text-sm text-warm-gray leading-relaxed mb-8">
        Your order is confirmed. For prints, you&#39;ll receive shipping details
        by email within 1–2 business days. For digital downloads, check your
        inbox for a download link.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/shop"
          className="border border-bark px-6 py-2.5 text-sm tracking-wide text-bark hover:bg-bark hover:text-cream transition-colors"
        >
          Back to Shop
        </Link>
        <Link
          href="/"
          className="text-sm text-terracotta hover:underline underline-offset-4 flex items-center"
        >
          Home →
        </Link>
      </div>
    </div>
  );
}
