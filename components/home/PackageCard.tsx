import { ArrowRight } from "lucide-react";
import { packages } from "@/data/packages";
import { bookingMessages } from "@/lib/whatsapp";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { cn } from "@/lib/utils";

export function PackageCard({ item }: { item: (typeof packages)[number] }) {
  const Icon = item.icon;
  return (
    <article
      className={cn(
        "flex h-full min-h-[420px] flex-col rounded-card border bg-white p-5 shadow-soft",
        item.featured ? "border-brand-blue ring-4 ring-blue-50" : "border-brand-border",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-blue">
          <Icon size={20} aria-hidden />
        </span>
        {item.featured ? (
          <span className="rounded-pill bg-brand-blue px-3 py-1 text-xs font-bold text-white">
            Most Popular
          </span>
        ) : null}
      </div>
      <h3 className="mt-5 text-lg font-bold text-brand-text">{item.name}</h3>
      <p className="mt-2 text-sm text-brand-muted">{item.description}</p>
      <p className="mt-5 text-2xl font-black text-brand-text">{item.price}</p>
      <ul className="mt-5 grid flex-1 content-start gap-2 text-sm text-brand-muted">
        {item.benefits.slice(0, 3).map((benefit) => (
          <li key={benefit} className="flex gap-2">
            <ArrowRight size={15} className="mt-1 shrink-0 text-brand-blue" aria-hidden />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>
      <WhatsAppButton
        message={bookingMessages.package(item.name)}
        className="mt-6 w-full"
      >
        Book Package
      </WhatsAppButton>
    </article>
  );
}
