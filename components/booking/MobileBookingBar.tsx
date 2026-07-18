import { bookingMessages } from "@/lib/whatsapp";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";

export function MobileBookingBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-brand-border bg-white/94 p-3 pb-[calc(12px+env(safe-area-inset-bottom))] shadow-[0_-14px_40px_rgba(15,45,105,0.12)] backdrop-blur md:hidden">
      <WhatsAppButton
        message={bookingMessages.general}
        className="w-full"
      >
        Book on WhatsApp
      </WhatsAppButton>
    </div>
  );
}
