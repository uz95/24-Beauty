import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles as SparklesIcon } from "lucide-react";
import type { Service } from "@/data/services";

export function ServiceCard({ service, compact = false }: { service: Service; compact?: boolean }) {
  const Icon = service.icon;

  if (compact) {
    return (
      <article id={service.id} className="group">
        <Link
          href={`/book?service=${encodeURIComponent(service.name)}`}
          aria-label={`Book ${service.name}`}
          className="relative block aspect-[4/5] overflow-hidden rounded-card shadow-soft ring-1 ring-black/5 transition duration-300 hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(11,77,255,0.22)]"
        >
          <Image
            src={service.image}
            alt={service.alt}
            fill
            sizes="(min-width: 1024px) 280px, (min-width: 768px) 25vw, 45vw"
            className="object-cover transition duration-700 group-hover:scale-[1.08]"
          />
          <span
            className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/20 to-transparent transition duration-300 group-hover:from-brand-navy/90"
            aria-hidden
          />

          <span className="absolute left-3.5 top-3.5 inline-flex items-center rounded-pill border border-white/25 bg-white/15 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md">
            {service.price}
          </span>
          <span className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-blue shadow-sm transition duration-300 group-hover:bg-brand-blue group-hover:text-white">
            <Icon size={17} aria-hidden />
          </span>

          <span className="absolute inset-x-4 bottom-4">
            <span className="heading-serif block text-2xl font-semibold leading-tight text-white drop-shadow-sm">
              {service.name}
            </span>
            <span className="mt-1.5 block h-px w-8 bg-brand-gold transition-all duration-300 group-hover:w-14" aria-hidden />
            <span className="mt-2 flex items-center gap-1.5 text-[13px] font-semibold text-white/85 transition duration-300 group-hover:gap-3 group-hover:text-white">
              Book now
              <ArrowRight size={14} aria-hidden />
            </span>
          </span>
        </Link>
      </article>
    );
  }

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
        <div className="relative h-60 overflow-hidden">
          <Image
            src={service.image}
            alt={service.alt}
            fill
            sizes="(min-width: 1024px) 360px, 92vw"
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
      </Link>
    </article>
  );
}
