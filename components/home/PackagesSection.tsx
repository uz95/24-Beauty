"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { packages } from "@/data/packages";
import { bookingMessages } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/** Four photographs. The one you choose opens and shows what is inside. */
export function PackagesSection({ heading = true }: { heading?: boolean }) {
  const [active, setActive] = useState(1);

  return (
    <section className="section-y bg-white">
      <div className="container">
        {heading ? (
          <div className="mb-10 max-w-[60ch]">
            <h2 className="h-section">Packages</h2>
            <p className="mt-4 text-lg text-mute">
              For brides, and for anyone who books more than once a month.
            </p>
          </div>
        ) : null}

        <div className="flex flex-col gap-3 lg:h-[600px] lg:flex-row">
          {packages.map((item, index) => {
            const on = index === active;
            return (
              <article
                key={item.id}
                onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setActive(index)}
                className={cn(
                  "relative isolate min-h-[118px] overflow-hidden rounded-panel bg-ink text-white transition-[flex-grow] duration-700 ease-wipe lg:min-h-0 lg:basis-0",
                  on ? "lg:grow-[3]" : "lg:grow",
                )}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="-z-20 object-cover "
                  style={{ objectPosition: item.position }}
                />
                <div
                  className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-transparent"
                  aria-hidden
                />
                <div className="flex h-full flex-col justify-end p-5 sm:p-7">
                  <button type="button" onClick={() => setActive(index)} aria-expanded={on} className="text-left after:absolute after:inset-0">
                    <span className={cn("block font-display font-[640] tracking-[-0.015em]", on ? "text-[2rem] leading-[1.05] lg:text-[2.6rem]" : "text-[1.7rem] leading-[1.05]")}>
                      {item.name}
                    </span>
                    <span className="mt-2 block font-semibold">{item.price}</span>
                  </button>
                  <div className="fold relative" data-open={on}>
                    <div>
                      <div className="pt-4 lg:w-[440px]">
                        <p>{item.description}</p>
                        <ul className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2">
                          {item.benefits.map((benefit) => (
                            <li key={benefit} className="border-t border-white/25 py-2 text-base leading-snug">
                              {benefit}
                            </li>
                          ))}
                        </ul>
                        <Link href={`/book?package=${encodeURIComponent(item.name)}`} className="btn btn-primary mt-5">
                          Book this package
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <p className="text-lg">Not sure which one fits?</p>
          <WhatsAppButton message={bookingMessages.assistant} variant="secondary">
            Ask on WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
