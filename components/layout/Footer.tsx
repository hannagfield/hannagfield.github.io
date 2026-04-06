import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-sand bg-cream mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col sm:flex-row justify-between items-start gap-8">
        {/* Left: name + tagline */}
        <div>
          <p className="font-display text-lg text-bark">Hanna-Mae Greenfield</p>
          <p className="text-sm text-warm-gray mt-1">
            Artist &amp; Arts Educator — Philadelphia, PA
          </p>
        </div>

        {/* Center: nav links */}
        <nav className="flex flex-col gap-2 text-sm text-bark">
          <Link href="/work/painting" className="hover:text-terracotta transition-colors">Painting</Link>
          <Link href="/work/paper-making" className="hover:text-terracotta transition-colors">Paper Making</Link>
          <Link href="/work/printmaking" className="hover:text-terracotta transition-colors">Printmaking</Link>
          <Link href="/teaching" className="hover:text-terracotta transition-colors">Teaching</Link>
          <Link href="/shop" className="hover:text-terracotta transition-colors">Shop</Link>
        </nav>

        {/* Right: social + contact */}
        <div className="flex flex-col gap-2 text-sm text-bark">
          <a
            href="https://instagram.com/hannagfield"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-terracotta transition-colors"
          >
            Instagram
          </a>
          <Link href="/contact" className="hover:text-terracotta transition-colors">
            Contact
          </Link>
          <Link href="/about" className="hover:text-terracotta transition-colors">
            About
          </Link>
        </div>
      </div>

      <div className="border-t border-sand">
        <p className="max-w-6xl mx-auto px-6 py-4 text-xs text-warm-gray">
          © {new Date().getFullYear()} Hanna-Mae Greenfield. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
