import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: string[];
  reverse?: boolean;
  dark?: boolean;
};

export function Marquee({ items, reverse = false, dark = false }: MarqueeProps) {
  const list = [...items, ...items];
  return (
    <div
      className={cn("overflow-hidden py-3 text-white", dark ? "bg-brand-navy" : "bg-brand-blue")}
      aria-hidden
    >
      <div className={cn("marquee-track", reverse && "marquee-track-reverse")}>
        {list.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="px-6 text-xs font-semibold uppercase tracking-[0.22em] opacity-90"
          >
            {item} <i className="not-italic text-[#FFD97A]">✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}
