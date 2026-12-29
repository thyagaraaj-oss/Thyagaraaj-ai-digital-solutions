import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = req.headers.get("stripe-signature");

  if (!webhookSecret || webhookSecret.includes("placeholder")) {
    return NextResponse.json(
      { error: "Stripe webhook is not configured yet." },
      { status: 503 }
    );
  }

  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header." },
      { status: 400 }
    );
  }

  await req.text();

  return NextResponse.json(
    {
      received: false,
      error:
        "Install the Stripe SDK and enable constructEvent verification before activating live webhooks.",
    },
    { status: 501 }
  );
}
