"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/lib/schema";
import { cn } from "@/lib/utils";

export function FAQAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="border-t border-line">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question} className="border-b border-line">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-polish"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? -1 : index)}
            >
              <span className="text-lg font-semibold leading-snug">{item.question}</span>
              <Plus
                aria-hidden
                className={cn("shrink-0 text-polish transition-transform duration-300", open && "rotate-45")}
                size={24}
              />
            </button>
            <div className="fold" data-open={open}>
              <div>
                <p className="max-w-[62ch] pb-6 text-mute">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
