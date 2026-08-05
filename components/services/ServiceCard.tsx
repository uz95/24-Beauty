import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles as SparklesIcon } from "lucide-react";
import type { Service } from "@/data/services";

export function ServiceCard({ service, compact = false }: { service: Service; compact?: boolean }) {
  const Icon = service.icon;
  return (
    <article
      id={service.id}
      className="group overflow-hidden rounded-card border border-brand-border bg-white shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-card"
    >
      <Link
        href={`/book?service=${encodeURIComponent(service.name)}`}
        aria-label={`Book ${service.name}`}
        className="block"
      >
        <div className={compact ? "relative h-44 overflow-hidden" : "relative h-60 overflow-hidden"}>
          <Image
            src={service.image}
            alt={service.alt}
            fill
            sizes={
              compact
                ? "(min-width: 1024px) 280px, (min-width: 768px) 25vw, 45vw"
                : "(min-width: 1024px) 360px, 92vw"
            }
            className="object-cover transition duration-500 group-hover:scale-[1.07]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/75 via-brand-navy/10 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 sm:bottom-4 sm:left-4 sm:right-4">
            <h3 className="heading-serif min-w-0 text-xl font-semibold text-white sm:text-2xl">
              {service.name}
            </h3>
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-brand-blue sm:h-10 sm:w-10">
              <Icon size={19} aria-hidden />
            </span>
          </div>
        </div>
        {!compact ? (
          <div className="p-5">
            <p className="text-sm font-light leading-6 text-brand-muted">{service.description}</p>
            {service.benefits?.length ? (
              <div className="mt-4">
                <p className="text-sm font-bold text-brand-text">Benefits:</p>
                <ul className="mt-2 space-y-1.5 text-sm leading-5 text-brand-muted">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-2 font-light">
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
              <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-blue transition group-hover:gap-2">
                Book
                <ArrowUpRight size={15} aria-hidden />
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 px-4 py-3">
            <span className="text-xs font-semibold text-brand-muted">
              {service.price.startsWith("From") ? (
                <>
                  From <b className="text-brand-blue">{service.price.replace("From ", "")}</b>
                </>
              ) : (
                <b className="text-brand-blue">{service.price}</b>
              )}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-blue transition group-hover:gap-2">
              Book now
              <ArrowUpRight size={13} aria-hidden />
            </span>
          </div>
        )}
      </Link>
    </article>
  );
}
