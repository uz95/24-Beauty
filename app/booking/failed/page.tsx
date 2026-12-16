import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, XCircle } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { bookingMessages, createWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = createPageMetadata({
  title: "Payment Not Completed | HomeSalon24 UAE",
  description: "Your HomeSalon24 booking payment could not be processed.",
  path: "/booking/failed",
});

export default function BookingFailedPage() {
  return (
    <main className="min-h-[90vh] bg-powder pb-24 pt-[calc(var(--header-height)+56px)]">
      <div className="container">
        <div className="mx-auto max-w-xl rounded-panel bg-white p-8 text-center sm:p-10">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-red-500">
            <XCircle size={40} aria-hidden />
          </span>
          <h1 className="mt-5 text-[2.6rem]">
            Payment didn&apos;t go through
          </h1>
          <p className="mt-3 text-lg text-mute">
            Nothing was charged. You can try
            again, or book directly on WhatsApp and our team will help.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/book"
              className="btn btn-primary"
            >
              Try again
            </Link>
            <a
              href={createWhatsAppLink(bookingMessages.general)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-line"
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
