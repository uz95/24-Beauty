"use client";

import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";

export function VideoModalButton() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex min-h-12 items-center justify-center gap-3 rounded-pill border border-white/30 bg-white/12 px-5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
      >
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand-blue">
          <Play size={16} fill="currentColor" aria-hidden />
        </span>
        Watch 30 Second Experience
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="HomeSalon24 experience video"
          className="fixed inset-0 z-[90] grid place-items-center bg-slate-950/88 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div className="relative w-full max-w-sm overflow-hidden rounded-card bg-slate-950 shadow-card">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close video"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-brand-text shadow-soft transition hover:bg-white"
            >
              <X size={20} aria-hidden />
            </button>
            <video
              src="/videos/24beauty-experience.mp4"
              poster="/images/hero-beauty-service.jpg"
              controls
              autoPlay
              playsInline
              preload="metadata"
              aria-label="HomeSalon24 home salon experience"
              className="aspect-[9/16] max-h-[86vh] w-full bg-slate-950 object-contain"
            >
              Your browser does not support the video element.
            </video>
          </div>
        </div>
      ) : null}
    </>
  );
}
