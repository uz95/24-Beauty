"use client";

import { useEffect, useRef, useState, type PropsWithChildren } from "react";

/** Opens a photograph like a blind when it comes into view. */
export function Reveal({ children, className }: PropsWithChildren<{ className?: string; delay?: number }>) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setOn(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      <div className="wipe h-full" data-on={on}>
        {children}
      </div>
    </div>
  );
}
