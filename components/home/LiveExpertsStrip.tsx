import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPinned } from "lucide-react";
import { bookingMessages, createWhatsAppLink } from "@/lib/whatsapp";

const experts = [
  {
    title: "Hair Stylist",
    status: "accepted a booking",
    meta: "2 min ago",
    image: "/images/service-hair.jpg",
  },
  {
    title: "Makeup Artist",
    status: "arriving in Dubai Marina",
    meta: "3 min ago",
    image: "/images/service-makeup.jpg",
  },
  {
    title: "Nail Technician",
    status: "nearby you",
    meta: "4 min ago",
    image: "/images/service-nails.jpg",
  },
];

export function LiveExpertsStrip() {
  return (
    <section className="bg-white pt-8">
      <div className="container flex flex-col gap-4 rounded-[24px] border border-transparent md:flex-row md:items-center md:justify-between">
        <div className="inline-flex w-fit items-center gap-2 rounded-pill bg-brand-soft px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-brand-blue">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-blue opacity-40" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-brand-blue" />
          </span>
          Live activity preview
        </div>
        <div className="grid flex-1 gap-3 md:grid-cols-3">
          {experts.map((expert) => (
            <div key={expert.title} className="flex items-center gap-3">
              <Image
                src={expert.image}
                alt={`${expert.title} avatar preview`}
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-bold text-brand-text">{expert.title}</p>
                <p className="text-xs text-brand-muted">
                  {expert.status}
                  <span className="block">{expert.meta}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
        <Link
          href={createWhatsAppLink(bookingMessages.assistant)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-pill border border-brand-border px-5 py-3 text-sm font-bold text-brand-text transition hover:border-brand-blue hover:text-brand-blue"
        >
          <MapPinned size={17} aria-hidden />
          View Live Map
          <ArrowRight size={15} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
