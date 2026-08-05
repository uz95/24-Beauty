import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, XCircle } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { bookingMessages, createWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = createPageMetadata({
  title: "Payment Not Completed | HomeSalon24 UAE",
  description: "Your HomeSalon24 booking deposit could not be processed.",
  path: "/booking/failed",
});

export default function BookingFailedPage() {
  return (
    <main className="bg-brand-soft pb-24 pt-[calc(var(--header-height)+56px)]">
      <div className="container">
        <div className="mx-auto max-w-xl rounded-card border border-brand-border bg-white p-8 text-center shadow-card sm:p-10">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-red-500">
            <XCircle size={40} aria-hidden />
          </span>
          <h1 className="heading-serif mt-5 text-3xl font-semibold text-brand-text">
            Payment didn&apos;t go through
          </h1>
          <p className="mt-3 text-sm leading-6 text-brand-muted">
            Don&apos;t worry — nothing was charged and your details weren&apos;t lost. You can try
            again, or book directly on WhatsApp and our team will help.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/book"
              className="btn-shimmer inline-flex min-h-12 items-center justify-center rounded-pill bg-gradient-to-r from-brand-dark to-brand-blue px-7 text-sm font-bold text-white shadow-glow"
            >
              Try again
            </Link>
            <a
              href={createWhatsAppLink(bookingMessages.general)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-pill border border-brand-border px-7 text-sm font-bold text-brand-text transition hover:border-brand-blue hover:text-brand-blue"
            >
              <MessageCircle size={16} aria-hidden />
              Book via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
