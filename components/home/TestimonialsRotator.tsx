"use client";

import { useEffect, useState } from "react";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

// Only testimonials explicitly approved by the business are shown.
const approved = testimonials.filter((item) => item.approved);

export function TestimonialsRotator() {
  const [index, setIndex] = useState(0);
  const count = approved.length;

  useEffect(() => {
    if (count < 2) return;
    const timer = setInterval(() => setIndex((current) => (current + 1) % count), 5200);
    return () => clearInterval(timer);
  }, [count]);

  if (!count) return null;

  return (
    <section className="navy-gradient overflow-hidden text-[#E7EDFB]">
      <div className="container section-y text-center">
        <p className="text-lg tracking-[6px] text-brand-gold" aria-hidden>
          ★★★★★
        </p>
        <div className="relative mx-auto min-h-[170px] max-w-3xl">
          {approved.map((item, itemIndex) => (
            <figure
              key={item.quote}
              className={cn(
                "absolute inset-0 transition-opacity duration-700",
                itemIndex === index ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              <blockquote className="heading-serif mt-5 text-balance text-2xl font-medium italic leading-snug md:text-3xl">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#8FA6DE]">
                {item.label} · {item.area}
              </figcaption>
            </figure>
          ))}
        </div>
        {count > 1 ? (
          <div className="mt-7 flex justify-center gap-2">
            {approved.map((item, itemIndex) => (
              <button
                key={item.quote}
                type="button"
                aria-label={`Show testimonial ${itemIndex + 1}`}
                onClick={() => setIndex(itemIndex)}
                className={cn(
                  "h-2 w-2 rounded-full transition",
                  itemIndex === index ? "scale-125 bg-brand-gold" : "bg-white/25",
                )}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
