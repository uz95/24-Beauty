"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/lib/schema";
import { cn } from "@/lib/utils";

export function FAQAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-brand-border overflow-hidden rounded-card border border-brand-border bg-white shadow-soft">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? -1 : index)}
            >
              <span className="font-semibold text-brand-text">{item.question}</span>
              <ChevronDown
                aria-hidden
                className={cn("shrink-0 text-brand-blue transition-transform", open && "rotate-180")}
                size={20}
              />
            </button>
            {open ? (
              <div className="px-5 pb-5 text-sm leading-7 text-brand-muted md:text-base">
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
