import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { packages } from "@/data/packages";
import { cn } from "@/lib/utils";

export function PackageCard({ item }: { item: (typeof packages)[number] }) {
  const Icon = item.icon;
  return (
    <article
      className={cn(
        "flex h-full min-h-[420px] flex-col rounded-card bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-card",
        item.featured ? "fav-border" : "border border-brand-border",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-blue">
          <Icon size={20} aria-hidden />
        </span>
        {item.featured ? (
          <span className="rounded-pill bg-gradient-to-r from-brand-dark to-brand-blue px-3 py-1 text-xs font-bold text-white shadow-glow">
            Most Popular
          </span>
        ) : null}
      </div>
      <h3 className="heading-serif mt-5 text-xl font-semibold text-brand-text">{item.name}</h3>
      <p className="mt-2 text-sm font-light text-brand-muted">{item.description}</p>
      <p className="heading-serif mt-5 text-2xl font-bold text-brand-text">{item.price}</p>
      <ul className="mt-5 grid flex-1 content-start gap-2 text-sm text-brand-muted">
        {item.benefits.slice(0, 3).map((benefit) => (
          <li key={benefit} className="flex gap-2 font-light">
            <ArrowRight size={15} className="mt-1 shrink-0 text-brand-blue" aria-hidden />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>
      <Link
        href={`/book?package=${encodeURIComponent(item.name)}`}
        className={cn(
          "mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-pill text-sm font-bold transition",
          item.featured
            ? "btn-shimmer bg-gradient-to-r from-brand-dark to-brand-blue text-white shadow-glow hover:-translate-y-0.5"
            : "border border-brand-border bg-white text-brand-text hover:border-brand-blue hover:text-brand-blue",
        )}
      >
        Reserve this package
      </Link>
      <p className="mt-3 text-center text-[11px] text-brand-muted">
        Pay online · confirmed instantly · Secured by Ziina
      </p>
    </article>
  );
}
