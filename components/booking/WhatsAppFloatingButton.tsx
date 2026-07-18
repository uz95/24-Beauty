import { MessageCircle } from "lucide-react";
import { bookingMessages, createWhatsAppLink } from "@/lib/whatsapp";

export function WhatsAppFloatingButton() {
  return (
    <a
      href={createWhatsAppLink(bookingMessages.general)}
      target="_blank"
      rel="noreferrer"
      aria-label="Book on WhatsApp"
      className="fixed bottom-6 right-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-glow transition hover:scale-105 md:flex"
    >
      <MessageCircle size={26} aria-hidden />
    </a>
  );
}
