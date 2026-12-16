"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { homeServices } from "@/data/services";
import { cn } from "@/lib/utils";

/** The salon price list. Pointing at a line opens that photograph beside it. */
export function ServicesSection() {
  const [look, setLook] = useState({ on: 0, prev: -1 });
  const show = (index: number) =>
    setLook((current) => (current.on === index ? current : { on: index, prev: current.on }));

  return (
    <section id="menu" className="section-y bg-white">
      <div className="container grid gap-12 lg:grid-cols-[1fr_minmax(320px,34%)] lg:gap-20">
        <div>
          <h2 className="h-section">The menu</h2>
          <p className="mt-4 max-w-[52ch] text-lg text-mute">
            Your stylist brings the kit and the products to your home, hotel, office or villa.
          </p>
          <ul className="mt-10 border-t border-line">
            {homeServices.map((service, index) => {
              const on = look.on === index;
              return (
                <li key={service.id} className="border-b border-line">
                  <Link
                    href={`/book?service=${encodeURIComponent(service.name)}`}
                    onMouseEnter={() => show(index)}
                    onFocus={() => show(index)}
                    className="group grid grid-cols-[72px_1fr] items-center gap-x-5 py-4 sm:grid-cols-[88px_1fr_auto] lg:grid-cols-[minmax(190px,auto)_1fr_auto] lg:py-[18px]"
                  >
                    <span className="relative row-span-2 h-[88px] overflow-hidden rounded-photo sm:row-span-1 lg:hidden">
                      <Image src={service.image} alt="" fill sizes="96px" className="object-cover" />
                    </span>
                    <span
                      className={cn(
                        "font-display text-[2rem] leading-none tracking-[-0.018em] transition-[font-weight,color] duration-300 lg:text-[2.9rem]",
                        on ? "font-[640] lg:font-[780] lg:text-polish" : "font-[640] lg:font-[420]",
                      )}
                    >
                      {service.name}
                    </span>
                    <span className="col-start-2 text-base leading-snug text-mute sm:hidden lg:col-start-auto lg:block lg:max-w-[38ch]">
                      {service.description}
                    </span>
                    <span className="col-start-2 mt-1 font-semibold sm:col-start-auto sm:mt-0 sm:text-right">
                      {service.price}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/services" className="link mt-8 inline-block">
            Full service list with prices
          </Link>
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-[calc(var(--header-height)+28px)] h-[min(74vh,680px)] overflow-hidden rounded-photo bg-powder">
            {homeServices.map((service, index) => (
              <div
                key={service.id}
                className="look"
                data-state={index === look.on ? "on" : index === look.prev ? "prev" : "off"}
              >
                <Image
                  src={service.image}
                  alt={index === look.on ? service.alt : ""}
                  fill
                  sizes="34vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
