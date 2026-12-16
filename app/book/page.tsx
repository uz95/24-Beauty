import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Book a Home Beauty Service | HomeSalon24 UAE",
  description:
    "Book verified female beauty professionals at your home, hotel, office or villa across the UAE. Choose your services, see the prices, and send your booking on WhatsApp.",
  path: "/book",
});

export default function BookPage() {
  return (
    <main className="min-h-[90vh] bg-powder pb-20 pt-[calc(var(--header-height)+40px)]">
      <div className="container">
        <div className="mx-auto mb-10 max-w-3xl">
          <h1 className="text-[clamp(2.4rem,5.4vw,4.2rem)]">Book your visit</h1>
          <p className="mt-3 text-lg text-mute">
            Choose your services and time, then send the booking to us on WhatsApp.
          </p>
        </div>
        <Suspense fallback={null}>
          <BookingFlow />
        </Suspense>
      </div>
    </main>
  );
}
