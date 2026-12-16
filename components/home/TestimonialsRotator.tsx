"use client";

import { useState } from "react";
import { testimonials } from "@/data/testimonials";

// Only testimonials explicitly approved by the business are shown.
const approved = testimonials.filter((item) => item.approved);

export function TestimonialsRotator() {
  const [index, setIndex] = useState(0);
  const item = approved[index];
  if (!item) return null;

  return (
    <section className="section-y bg-blush">
      <figure className="container" aria-live="polite">
        <blockquote key={index} className="step-in max-w-[24ch] font-display text-[clamp(2rem,4.6vw,4rem)] font-[560] leading-[1.08]">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
        <figcaption className="mt-6 text-lg">
          {item.label}, {item.area}
        </figcaption>
        {approved.length > 1 ? (
          <button type="button" onClick={() => setIndex((index + 1) % approved.length)} className="btn btn-line mt-8">
            Next review
          </button>
        ) : null}
      </figure>
    </section>
  );
}
