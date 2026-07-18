import Link from "next/link";
import { MapPin } from "lucide-react";
import { bookingMessages, createWhatsAppLink } from "@/lib/whatsapp";

export function LocationChips({ locations }: { locations: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {locations.map((location) => (
        <Link
          key={location}
          href={createWhatsAppLink(bookingMessages.location(location))}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-pill border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-brand-text shadow-sm transition hover:border-brand-blue hover:text-brand-blue"
        >
          <MapPin size={15} aria-hidden />
          {location}
        </Link>
      ))}
    </div>
  );
}
