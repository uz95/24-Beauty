"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { navigation } from "@/data/navigation";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const transparentRoute = pathname === "/";

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const headerSolid = scrolled || open || !transparentRoute;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[90] transition-all duration-300",
        headerSolid
          ? "border-b border-brand-border bg-white/94 shadow-sm backdrop-blur"
          : "bg-transparent text-white",
      )}
    >
      <div className="container flex h-[var(--header-height)] items-center justify-between gap-4">
        <Link href="/" className="group inline-flex flex-col leading-none" aria-label="HomeSalon24 home">
          <span
            className={cn(
              "heading-serif text-2xl font-semibold tracking-wide",
              headerSolid ? "text-brand-text" : "text-white",
            )}
          >
            HOME<span className="text-brand-blue">SALON</span>24
          </span>
          <span
            className={cn(
              "mt-1 text-[9px] font-bold uppercase tracking-[0.45em]",
              headerSolid ? "text-brand-muted" : "text-white/72",
            )}
          >
            Home Service
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative pb-1 text-sm font-semibold transition after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-brand-blue after:transition-all hover:after:w-full",
                headerSolid ? "text-brand-text hover:text-brand-blue" : "text-white/90 hover:text-white",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="tel:+971522031830"
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-pill px-4 text-sm font-bold shadow-sm transition",
              headerSolid
                ? "border border-brand-border bg-white text-brand-text hover:border-brand-blue hover:text-brand-blue"
                : "bg-white text-brand-text hover:text-brand-blue",
            )}
          >
            <Phone size={16} aria-hidden />
            {WHATSAPP_DISPLAY}
          </a>
          <Link
            href="/book"
            className="btn-shimmer inline-flex min-h-11 items-center rounded-pill bg-gradient-to-r from-brand-dark to-brand-blue px-5 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5"
          >
            Book Now
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className={cn(
            "inline-flex h-11 w-11 items-center justify-center rounded-full md:hidden",
            headerSolid ? "bg-brand-soft text-brand-text" : "bg-white/14 text-white backdrop-blur",
          )}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open ? (
        <div className="fixed inset-x-0 top-[var(--header-height)] z-[80] h-[calc(100dvh-var(--header-height))] overflow-y-auto bg-white px-5 py-8 pb-[calc(32px+env(safe-area-inset-bottom))] shadow-[0_24px_70px_rgba(15,23,42,0.16)] md:hidden">
          <nav className="mx-auto grid w-full max-w-md gap-3" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl border border-brand-border px-4 py-4 text-lg font-semibold text-brand-text"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mx-auto mt-8 grid w-full max-w-md gap-3">
            <a
              href="tel:+971522031830"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-pill border border-brand-border text-sm font-bold text-brand-text"
            >
              <Phone size={17} aria-hidden />
              {WHATSAPP_DISPLAY}
            </a>
            <Link
              href="/book"
              onClick={() => setOpen(false)}
              className="btn-shimmer inline-flex min-h-12 items-center justify-center rounded-pill bg-gradient-to-r from-brand-dark to-brand-blue text-sm font-bold text-white shadow-glow"
            >
              Book Now
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
