import Link from "next/link";
import type { ClassOffering } from "@/lib/classes";
import { formatPrice } from "@/lib/products";

interface ClassCardProps {
  cls: ClassOffering;
}

export default function ClassCard({ cls }: ClassCardProps) {
  return (
    <div className="border border-sand p-6 flex flex-col gap-4 hover:border-warm-gray transition-colors">
      {/* Image placeholder */}
      <div className="aspect-video bg-sand" />

      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs uppercase tracking-widest text-sage">
            {cls.format}
          </span>
        </div>
        <h3 className="font-display text-2xl text-bark">{cls.title}</h3>
        <p className="mt-2 text-sm text-warm-gray leading-relaxed">
          {cls.description}
        </p>
      </div>

      <ul className="space-y-1">
        {cls.details.map((d, i) => (
          <li key={i} className="flex items-start gap-2 text-xs text-bark">
            <span className="text-sage mt-0.5">—</span>
            {d}
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-sand">
        <span className="font-display text-2xl text-bark">
          {formatPrice(cls.price)}
        </span>
        {cls.shopSlug ? (
          <Link
            href={`/shop/${cls.shopSlug}`}
            className="inline-block border border-terracotta px-4 py-2 text-sm text-terracotta hover:bg-terracotta hover:text-cream transition-colors"
          >
            Enroll →
          </Link>
        ) : (
          <Link
            href="/contact"
            className="inline-block border border-bark px-4 py-2 text-sm text-bark hover:bg-bark hover:text-cream transition-colors"
          >
            Inquire
          </Link>
        )}
      </div>
    </div>
  );
}
