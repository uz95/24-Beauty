import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles as SparklesIcon } from "lucide-react";
import type { Service } from "@/data/services";
import { bookingMessages, createWhatsAppLink } from "@/lib/whatsapp";

export function ServiceCard({ service, compact = false }: { service: Service; compact?: boolean }) {
  const Icon = service.icon;
  return (
    <article
      id={service.id}
      className="group overflow-hidden rounded-card border border-brand-border bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-card"
    >
      <Link
        href={createWhatsAppLink(bookingMessages.service(service.name))}
        target="_blank"
        rel="noreferrer"
        aria-label={`Book ${service.name} on WhatsApp`}
        className="block"
      >
        <div className={compact ? "relative h-40" : "relative h-60"}>
          {compact ? (
            <Image
              src={service.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 280px, (min-width: 768px) 25vw, 45vw"
              className="scale-110 object-cover opacity-35 blur-md"
              aria-hidden
            />
          ) : null}
          <Image
            src={service.image}
            alt={service.alt}
            fill
            sizes={compact ? "(min-width: 1024px) 280px, (min-width: 768px) 25vw, 45vw" : "(min-width: 1024px) 360px, 92vw"}
            className={
              compact
                ? "object-contain transition duration-500 group-hover:scale-[1.02]"
                : "object-cover transition duration-500 group-hover:scale-105"
            }
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/74 via-black/12 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 sm:bottom-4 sm:left-4 sm:right-4">
            <h3 className="heading-serif min-w-0 text-xl font-semibold text-white sm:text-2xl">{service.name}</h3>
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-brand-blue sm:h-10 sm:w-10">
              <Icon size={19} aria-hidden />
            </span>
          </div>
        </div>
        {!compact ? (
          <div className="p-5">
            <p className="text-sm leading-6 text-brand-muted">{service.description}</p>
            {service.benefits?.length ? (
              <div className="mt-4">
                <p className="text-sm font-bold text-brand-text">Benefits:</p>
                <ul className="mt-2 space-y-1.5 text-sm leading-5 text-brand-muted">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-2">
                      <SparklesIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {service.priceNote ? (
              <p className="mt-4 text-xs italic leading-5 text-brand-muted">{service.priceNote}</p>
            ) : null}
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="text-sm font-bold text-brand-text">{service.price}</span>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-blue">
                Book
                <ArrowUpRight size={15} aria-hidden />
              </span>
            </div>
          </div>
        ) : null}
      </Link>
    </article>
  );
}
