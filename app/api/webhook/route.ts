import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import type Stripe from "stripe";

export async function POST(request: Request) {
  const body = await request.text();
  const sig = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!sig || !webhookSecret) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = getStripe().webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const { productSlug, productType } = session.metadata ?? {};

    // Send download email for digital products
    if (productType === "digital" && session.customer_email) {
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY ?? "");
      const downloadUrl = getDownloadUrl(productSlug);

      await resend.emails.send({
        from: "Hanna-Mae Greenfield <no-reply@hannamaegreenfield.com>",
        to: session.customer_email,
        subject: "Your download from Hanna-Mae Greenfield",
        html: `
          <p>Thank you for your purchase!</p>
          <p>Your download is ready: <a href="${downloadUrl}">${downloadUrl}</a></p>
          <p>This link is for personal use only.</p>
          <br/>
          <p>— Hanna-Mae</p>
        `,
      });
    }
  }

  return NextResponse.json({ received: true });
}

/**
 * Map product slugs to their download URLs.
 * Store your files in /public/downloads/ or on a CDN.
 */
function getDownloadUrl(slug: string | undefined): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const map: Record<string, string> = {
    "studio-notes-pdf": `${siteUrl}/downloads/studio-notes.pdf`,
  };
  return map[slug ?? ""] ?? siteUrl;
}
