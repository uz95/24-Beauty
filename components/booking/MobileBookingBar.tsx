"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { bookingMessages, createWhatsAppLink } from "@/lib/whatsapp";

export function MobileBookingBar() {
  const booking = usePathname().startsWith("/book");
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white p-3 pb-[calc(12px+env(safe-area-inset-bottom))] md:hidden">
      <div className="flex gap-2.5">
        {booking ? null : (
          <Link href="/book" className="btn btn-primary flex-1">
            Book now
          </Link>
        )}
        <a
          href={createWhatsAppLink(bookingMessages.general)}
          target="_blank"
          rel="noreferrer"
          className={booking ? "btn btn-line flex-1" : "btn btn-whatsapp flex-1 px-4"}
        >
          <MessageCircle size={20} aria-hidden />
          {booking ? "Need help? Ask on WhatsApp" : "WhatsApp"}
        </a>
      </div>
    </div>
  );
}
