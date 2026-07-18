import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Breadcrumb = {
  label: string;
  href?: string;
};

export function Breadcrumbs({ items }: { items: Breadcrumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={`${item.label}-${index}`} className="flex items-center gap-2">
            {item.href && !isLast ? (
              <Link href={item.href} className="font-medium text-brand-muted hover:text-brand-blue">
                {item.label}
              </Link>
            ) : (
              <span className="font-semibold text-brand-text">{item.label}</span>
            )}
            {!isLast ? <ChevronRight aria-hidden size={14} className="text-brand-muted" /> : null}
          </span>
        );
      })}
    </nav>
  );
}
