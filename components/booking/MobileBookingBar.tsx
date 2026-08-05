import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { bookingMessages, createWhatsAppLink } from "@/lib/whatsapp";

export function MobileBookingBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-brand-border bg-white/95 p-3 pb-[calc(12px+env(safe-area-inset-bottom))] shadow-[0_-14px_40px_rgba(15,45,105,0.12)] backdrop-blur md:hidden">
      <div className="flex gap-2.5">
        <Link
          href="/book"
          className="btn-shimmer inline-flex min-h-12 flex-1 items-center justify-center rounded-pill bg-gradient-to-r from-brand-dark to-brand-blue text-sm font-bold text-white shadow-glow"
        >
          Book &amp; pay deposit
        </Link>
        <a
          href={createWhatsAppLink(bookingMessages.general)}
          target="_blank"
          rel="noreferrer"
          aria-label="Book on WhatsApp"
          className="inline-flex min-h-12 w-12 items-center justify-center rounded-pill border border-brand-border bg-white text-brand-blue"
        >
          <MessageCircle size={20} aria-hidden />
        </a>
      </div>
    </div>
  );
}
