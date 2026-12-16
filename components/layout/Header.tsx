"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/data/navigation";
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const overSky = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[90]",
        overSky ? "text-[color:var(--on-sky)]" : "bg-white text-ink shadow-[0_1px_0_var(--line)]",
      )}
    >
      <div className="container flex h-[var(--header-height)] items-center justify-between gap-6">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label="HomeSalon24 home"
          className="figures text-[1.7rem] leading-none tracking-[-0.02em]"
        >
          HomeSalon
          <span className="ml-1 inline-block rounded-full bg-polish px-2 pb-[5px] pt-[3px] text-[1.3rem] leading-none text-white">24</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {navigation.map((item) => {
            const current = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_2px] bg-[0_100%] bg-no-repeat pb-1 font-medium transition-[background-size] duration-300 hover:bg-[length:100%_2px]",
                  current && "bg-[length:100%_2px]",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-6 md:flex">
          <a href={`tel:+${WHATSAPP_NUMBER}`} className="whitespace-nowrap font-medium hover:underline hover:underline-offset-4">
            {WHATSAPP_DISPLAY}
          </a>
          <Link href="/book" className="btn btn-primary min-h-[46px] px-6">
            Book now
          </Link>
        </div>

        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="-mr-3 min-h-11 px-3 font-semibold lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <div className="menu-in fixed inset-x-0 top-[var(--header-height)] h-[calc(100dvh-var(--header-height))] overflow-y-auto bg-white pb-[calc(32px+env(safe-area-inset-bottom))] lg:hidden">
          <nav className="container pt-4" aria-label="Mobile navigation">
            {[...navigation, { label: "Contact", href: "/contact" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block border-b border-line py-4 font-display text-[2.1rem] font-[640] leading-tight tracking-[-0.018em]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="container mt-8 grid gap-3 sm:grid-cols-2">
            <Link href="/book" onClick={() => setOpen(false)} className="btn btn-primary">
              Book now
            </Link>
            <a href={`tel:+${WHATSAPP_NUMBER}`} className="btn btn-line">
              Call {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
