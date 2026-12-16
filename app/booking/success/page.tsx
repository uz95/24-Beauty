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
    <main className="min-h-[90vh] bg-powder pb-24 pt-[calc(var(--header-height)+56px)]">
      <div className="container">
        <div className="mx-auto max-w-xl rounded-panel bg-white p-8 text-center sm:p-10">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={40} aria-hidden />
          </span>
          <h1 className="mt-5 text-[2.6rem]">
            {status === "completed" ? "Paid and confirmed" : "Checking your payment"}
          </h1>
          <p className="mt-3 text-lg text-mute">
            {status === "completed"
              ? "Your payment has been received and your appointment is confirmed. Our team has been notified and will message you on WhatsApp with the exact arrival time."
              : "Thanks! We're verifying your payment. If you're not contacted shortly, tap the button below and our team will confirm your booking right away."}
          </p>
          {ref ? (
            <p className="mx-auto mt-5 inline-block rounded-xl bg-powder px-5 py-2.5 text-base font-bold text-polish-dark">
              Booking reference: {ref}
            </p>
          ) : null}
          <p className="mt-4 text-base text-mute">
            Extra charges may apply for hotels, late-night visits and transport. Free cancellation
            up to 4 hours before your appointment.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={createWhatsAppLink(confirmMessage)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <MessageCircle size={16} aria-hidden />
              Chat on WhatsApp
            </a>
            <Link
              href="/"
              className="btn btn-line"
            >
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
