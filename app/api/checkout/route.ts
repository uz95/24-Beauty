import { NextRequest, NextResponse } from "next/server";
import {
  MAX_PERSONS,
  MAX_SERVICES_PER_BOOKING,
  findBookingService,
} from "@/data/booking-services";
import { createPaymentIntent, isZiinaConfigured } from "@/lib/ziina";

export const runtime = "nodejs";

type CheckoutBody = {
  serviceIds?: string[];
  persons?: number;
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

  const area = body.area?.trim();
  const name = body.name?.trim();
  const phone = body.phone?.trim();
  const serviceIds = Array.isArray(body.serviceIds) ? body.serviceIds : [];
  const persons = Number(body.persons);

  if (!area || !name || !phone) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }
  if (
    serviceIds.length === 0 ||
    serviceIds.length > MAX_SERVICES_PER_BOOKING ||
    new Set(serviceIds).size !== serviceIds.length
  ) {
    return NextResponse.json({ error: "invalid_services" }, { status: 400 });
  }
  if (!Number.isInteger(persons) || persons < 1 || persons > MAX_PERSONS) {
    return NextResponse.json({ error: "invalid_persons" }, { status: 400 });
  }

  // Prices are always resolved server-side from the catalog — never from the client.
  const services = serviceIds.map((id) => findBookingService(id));
  if (services.some((service) => !service || service.priceAed == null)) {
    return NextResponse.json({ error: "invalid_services" }, { status: 400 });
  }
  const resolved = services as NonNullable<(typeof services)[number]>[];
  const totalAed = resolved.reduce((sum, service) => sum + (service.priceAed ?? 0), 0) * persons;
  if (totalAed < 2) {
    return NextResponse.json({ error: "invalid_amount" }, { status: 400 });
  }

  if (!isZiinaConfigured()) {
    return NextResponse.json({ error: "payments_not_configured" }, { status: 503 });
  }

  const reference = `BK-${Date.now().toString(36).toUpperCase()}`;
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || request.nextUrl.origin;

  const summary = [
    `HomeSalon24 booking ${reference}`,
    resolved.map((service) => service.name).join(" + "),
    `${persons} person${persons > 1 ? "s" : ""}`,
    [body.date, body.time].filter(Boolean).join(" "),
    `${area}${body.locationType ? ` (${body.locationType})` : ""}`,
    `${name} ${phone}`,
    body.notes?.trim() ? `Notes: ${body.notes.trim()}` : "",
  ]
    .filter(Boolean)
    .join(" | ");

  try {
    const intent = await createPaymentIntent({
      amountFils: Math.round(totalAed * 100),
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
      total_aed: totalAed,
    });
  } catch (error) {
    console.error("Ziina checkout failed:", error);
    return NextResponse.json({ error: "ziina_error" }, { status: 502 });
  }
}
