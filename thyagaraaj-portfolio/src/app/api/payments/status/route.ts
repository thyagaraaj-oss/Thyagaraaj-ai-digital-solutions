import { NextResponse } from "next/server";

export async function GET() {
  const configured = {
    stripe:
      process.env.NEXT_PUBLIC_STRIPE_ENABLED === "true" &&
      Boolean(
        process.env.STRIPE_SECRET_KEY &&
          !process.env.STRIPE_SECRET_KEY.includes("placeholder")
      ),
    paypal:
      process.env.NEXT_PUBLIC_PAYPAL_ENABLED === "true" &&
      Boolean(process.env.PAYPAL_CLIENT_ID),
    wise: Boolean(process.env.NEXT_PUBLIC_WISE_PAYMENT_LINK),
    payoneer: Boolean(process.env.NEXT_PUBLIC_PAYONEER_PAYMENT_LINK),
    gpay: Boolean(process.env.NEXT_PUBLIC_GPAY_UPI_ID),
    paytm: Boolean(process.env.NEXT_PUBLIC_PAYTM_PAYMENT_LINK),
  };

  return NextResponse.json({
    currency: "USD",
    milestones: {
      advancePercent: 50,
      demoPercent: 30,
      finalPercent: 20,
    },
    pricingPolicy: "flexible-custom-quotation",
    configured,
    notice:
      "Payment collection is enabled only after a customized quotation is approved and the corresponding merchant gateway is verified.",
  });
}
