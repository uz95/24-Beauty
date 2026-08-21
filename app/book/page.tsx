import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Book a Home Beauty Service | HomeSalon24 UAE",
  description:
    "Book verified female beauty professionals at your home, hotel, office or villa across the UAE. Choose your services, see the full price, and pay securely online to confirm.",
  path: "/book",
});

export default function BookPage() {
  return (
    <main className="bg-brand-soft pb-20 pt-[calc(var(--header-height)+40px)]">
      <div className="container">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-brand-blue">
            Book Online
          </p>
          <h1 className="heading-serif mt-2 text-4xl font-semibold text-brand-text">
            Reserve your appointment
          </h1>
          <p className="mt-2 text-sm text-brand-muted">
            Choose your services, pick your time, and pay securely online — your appointment is
            confirmed instantly.
          </p>
        </div>
        <Suspense fallback={null}>
          <BookingFlow />
        </Suspense>
      </div>
    </main>
  );
}
