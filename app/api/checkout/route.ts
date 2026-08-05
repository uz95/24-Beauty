import { NextRequest, NextResponse } from "next/server";
import { createPaymentIntent, depositAmountAed, isZiinaConfigured } from "@/lib/ziina";

export const runtime = "nodejs";

type CheckoutBody = {
  service?: string;
  area?: string;
  locationType?: string;
  date?: string;
  time?: string;
  name?: string;
  phone?: string;
  notes?: string;
};

export async function POST(request: NextRequest) {
  let body: CheckoutBody;
  try {
    body = (await request.json()) as CheckoutBody;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const service = body.service?.trim();
  const area = body.area?.trim();
  const name = body.name?.trim();
  const phone = body.phone?.trim();
  if (!service || !area || !name || !phone) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  if (!isZiinaConfigured()) {
    return NextResponse.json({ error: "payments_not_configured" }, { status: 503 });
  }

  const reference = `BK-${Date.now().toString(36).toUpperCase()}`;
  const depositAed = depositAmountAed();
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || request.nextUrl.origin;

  const summary = [
    `HomeSalon24 deposit ${reference}`,
    service,
    [body.date, body.time].filter(Boolean).join(" "),
    `${area}${body.locationType ? ` (${body.locationType})` : ""}`,
    `${name} ${phone}`,
  ]
    .filter(Boolean)
    .join(" | ");

  try {
    const intent = await createPaymentIntent({
      amountFils: Math.round(depositAed * 100),
      message: summary,
      successUrl: `${origin}/booking/success?pi={PAYMENT_INTENT_ID}&ref=${reference}`,
      cancelUrl: `${origin}/book?cancelled=1`,
      failureUrl: `${origin}/booking/failed?ref=${reference}`,
    });

    if (!intent.redirect_url) {
      return NextResponse.json({ error: "no_redirect_url" }, { status: 502 });
    }

    return NextResponse.json({
      redirect_url: intent.redirect_url,
      reference,
      deposit_aed: depositAed,
    });
  } catch (error) {
    console.error("Ziina checkout failed:", error);
    return NextResponse.json({ error: "ziina_error" }, { status: 502 });
  }
}
