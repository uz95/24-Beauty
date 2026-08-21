import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { notifyOwnerBookingPaid } from "@/lib/notify";
import { createWhatsAppLink } from "@/lib/whatsapp";
import { getPaymentIntent, isZiinaConfigured } from "@/lib/ziina";

export const metadata: Metadata = createPageMetadata({
  title: "Booking Confirmed | HomeSalon24 UAE",
  description: "Your HomeSalon24 home appointment has been paid and confirmed.",
  path: "/booking/success",
});

export const dynamic = "force-dynamic";

export default async function BookingSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ pi?: string; ref?: string }>;
}) {
  const { pi, ref } = await searchParams;

  let status: "completed" | "pending" | "unknown" = "unknown";
  let summary = "";

  if (pi && isZiinaConfigured()) {
    try {
      const intent = await getPaymentIntent(pi);
      status = intent.status === "completed" ? "completed" : "pending";
      summary = intent.message ?? "";

      if (status === "completed") {
        // Automatic owner alert with the full appointment details.
        await notifyOwnerBookingPaid({
          paymentIntentId: intent.id,
          reference: ref,
          amountAed: intent.amount / 100,
          summary,
        });
      }
    } catch {
      status = "unknown";
    }
  }

  const confirmMessage = summary
    ? `Hello HomeSalon24, I just paid for my booking. ${summary}`
    : `Hello HomeSalon24, I just paid for my booking${ref ? ` (ref ${ref})` : ""}. Please confirm my appointment.`;

  return (
    <main className="bg-brand-soft pb-24 pt-[calc(var(--header-height)+56px)]">
      <div className="container">
        <div className="mx-auto max-w-xl rounded-card border border-brand-border bg-white p-8 text-center shadow-card sm:p-10">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={40} aria-hidden />
          </span>
          <h1 className="heading-serif mt-5 text-3xl font-semibold text-brand-text">
            {status === "completed" ? "Booking paid & confirmed!" : "Payment received — confirming…"}
          </h1>
          <p className="mt-3 text-sm leading-6 text-brand-muted">
            {status === "completed"
              ? "Your payment has been received and your appointment is confirmed. Our team has been notified and will message you on WhatsApp with the exact arrival time."
              : "Thanks! We're verifying your payment. If you're not contacted shortly, tap the button below and our team will confirm your booking right away."}
          </p>
          {ref ? (
            <p className="mx-auto mt-5 inline-block rounded-xl border border-dashed border-brand-blue bg-brand-soft px-5 py-2.5 text-sm font-bold text-brand-dark">
              Booking reference: {ref}
            </p>
          ) : null}
          <p className="mt-4 text-xs text-brand-muted">
            Extra charges may apply for hotels, late-night visits and transport. Free cancellation
            up to 4 hours before your appointment.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={createWhatsAppLink(confirmMessage)}
              target="_blank"
              rel="noreferrer"
              className="btn-shimmer inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-gradient-to-r from-brand-dark to-brand-blue px-7 text-sm font-bold text-white shadow-glow"
            >
              <MessageCircle size={16} aria-hidden />
              Chat on WhatsApp
            </a>
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center rounded-pill border border-brand-border px-7 text-sm font-bold text-brand-text transition hover:border-brand-blue hover:text-brand-blue"
            >
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
