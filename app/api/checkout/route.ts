import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { getProductBySlug } from "@/lib/products";

export async function POST(request: Request) {
  try {
    const { slug } = await request.json();

    const product = getProductBySlug(slug);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    if (!product.available) {
      return NextResponse.json({ error: "Product unavailable" }, { status: 400 });
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

    // Build line items — use saved Stripe Price ID if set, otherwise create a price on the fly
    const lineItems = product.stripePriceId
      ? [{ price: product.stripePriceId, quantity: 1 }]
      : [
          {
            price_data: {
              currency: "usd",
              unit_amount: product.price,
              product_data: {
                name: product.title,
                description: product.description,
              },
            },
            quantity: 1,
          },
        ];

    const session = await getStripe().checkout.sessions.create({
      line_items: lineItems,
      mode: "payment",
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/shop/${product.slug}`,
      metadata: {
        productSlug: product.slug,
        productType: product.type,
      },
      // For physical goods, collect shipping address
      ...(product.type === "print" && {
        shipping_address_collection: {
          allowed_countries: ["US", "CA", "GB", "AU", "DE", "FR"],
        },
      }),
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
