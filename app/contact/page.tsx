import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Hanna-Mae Greenfield.",
};

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-16">
        {/* Left: info */}
        <div>
          <h1 className="font-display text-5xl text-bark mb-6">Contact</h1>
          <p className="text-sm text-warm-gray leading-relaxed mb-8 max-w-sm">
            I welcome inquiries about commissions, prints, teaching
            collaborations, residencies, and press. I aim to respond within a
            few days.
          </p>

          <div className="space-y-4 text-sm text-bark">
            <div>
              <p className="text-xs uppercase tracking-widest text-warm-gray mb-1">
                Instagram
              </p>
              <a
                href="https://instagram.com/hannagfield"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-terracotta transition-colors"
              >
                @hannagfield
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-warm-gray mb-1">
                Based in
              </p>
              <p>Philadelphia, PA</p>
            </div>
          </div>
        </div>

        {/* Right: form */}
        <div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
