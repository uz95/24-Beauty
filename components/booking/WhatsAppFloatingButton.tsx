"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { bookingMessages, createWhatsAppLink } from "@/lib/whatsapp";

export function WhatsAppFloatingButton() {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const update = () => setPast(window.scrollY > window.innerHeight * 0.7);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <a
      href={createWhatsAppLink(bookingMessages.general)}
      target="_blank"
      rel="noreferrer"
      aria-label="Message us on WhatsApp"
      data-past={past}
      className="fixed bottom-6 right-6 z-50 hidden h-14 w-14 scale-0 place-items-center rounded-full bg-[#128C4B] text-white transition-transform duration-300 focus-visible:scale-100 data-[past=true]:scale-100 md:grid"
    >
      <MessageCircle size={26} aria-hidden />
    </a>
  );
}
