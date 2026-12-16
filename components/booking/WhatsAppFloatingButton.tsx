"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { bookingMessages, createWhatsAppLink } from "@/lib/whatsapp";

export function WhatsAppFloatingButton() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 120);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // At the top of the home page it sits above the hour slider.
  const lifted = pathname === "/" && !scrolled;

  // The booking page has its own send button.
  if (pathname === "/book") return null;

  return (
    <a
      href={createWhatsAppLink(bookingMessages.general)}
      target="_blank"
      rel="noreferrer"
      data-lifted={lifted}
      className="btn btn-whatsapp fixed bottom-6 right-6 z-50 shadow-[0_6px_24px_rgba(14,27,77,0.28)] data-[lifted=true]:-translate-y-[126px] max-md:hidden"
    >
      <MessageCircle size={22} aria-hidden />
      WhatsApp
    </a>
  );
}
