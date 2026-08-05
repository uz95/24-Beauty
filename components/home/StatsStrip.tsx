"use client";

import { useEffect, useRef, useState } from "react";

type Stat = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix: string;
  label: string;
};

const stats: Stat[] = [
  { value: 150, suffix: "+", label: "Verified Experts" },
  { value: 10, suffix: "K+", label: "Happy Clients" },
  { value: 4.9, decimals: 1, suffix: "★", label: "Average Rating" },
  { value: 60, suffix: " min", label: "Fastest Arrival" },
];

function Counter({ stat, active }: { stat: Stat; active: boolean }) {
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const start = performance.now();
    const duration = 1400;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay((stat.value * eased).toFixed(stat.decimals ?? 0));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, stat]);

  return (
    <span>
      {display}
      <span className="text-brand-gold">{stat.suffix}</span>
    </span>
  );
}

export function StatsStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="navy-gradient text-white">
      <div className="container grid grid-cols-2 gap-8 py-10 md:grid-cols-4">
        {stats.map((stat, index) => (
          <div key={stat.label} className="relative text-center">
            {index > 0 ? (
              <span
                className="absolute -left-4 top-1/2 hidden h-3/4 w-px -translate-y-1/2 bg-white/10 md:block"
                aria-hidden
              />
            ) : null}
            <p className="heading-serif text-4xl font-bold">
              <Counter stat={stat} active={active} />
            </p>
            <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9DB0DC]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
