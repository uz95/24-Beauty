"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { cn } from "@/lib/utils";

const FRAMES = 76;
const src = (i: number) => `/images/story/${String(i).padStart(2, "0")}.webp`;

// Frame where each chapter of the footage begins.
const chapters = [
  { at: 0, title: "Bare skin", text: "Before we start, in her hotel room." },
  { at: 9, title: "Makeup", text: "Skin, eyes, brows and lips." },
  { at: 22, title: "Waves", text: "Hair curled, brushed out and pinned half up." },
  { at: 44, title: "Veil", text: "Placed and fixed by hand." },
  { at: 64, title: "Ready", text: "In the same room where she started." },
];

/** Scrolling moves one real bridal appointment from start to finish. */
export function VideoExperience() {
  const track = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const node = track.current;
    const view = canvas.current;
    const context = view?.getContext("2d");
    if (!node || !view || !context) return;

    const images: HTMLImageElement[] = [];
    let raf = 0;
    let drawn = -1;

    const draw = () => {
      raf = 0;
      const box = node.getBoundingClientRect();
      const room = box.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -box.top / room));
      if (bar.current) bar.current.style.transform = `scaleY(${p})`;
      const want = Math.round(p * (FRAMES - 1));
      let active = 0;
      chapters.forEach((item, i) => {
        if (want >= item.at) active = i;
      });
      setChapter(active);
      // Use the nearest frame that has arrived.
      for (let d = 0; d < FRAMES; d++) {
        const hit = [want - d, want + d].find((i) => images[i]?.complete && images[i].naturalWidth);
        if (hit === undefined) continue;
        if (hit !== drawn) {
          context.drawImage(images[hit], 0, 0, view.width, view.height);
          drawn = hit;
        }
        break;
      }
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        loader.disconnect();
        // Every fourth frame first, so a fast scroll already has a picture.
        const order = Array.from({ length: FRAMES }, (_, i) => i).sort((a, b) => (a % 4 ? 1 : 0) - (b % 4 ? 1 : 0));
        for (const i of order) {
          const image = new window.Image();
          image.onload = queue;
          image.src = src(i);
          images[i] = image;
        }
      },
      { rootMargin: "1200px" },
    );
    loader.observe(node);

    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    queue();
    return () => {
      loader.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  function jump(index: number) {
    const node = track.current;
    if (!node) return;
    const top = node.getBoundingClientRect().top + window.scrollY;
    const room = node.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (room * (chapters[index].at + 1)) / (FRAMES - 1), behavior: "smooth" });
  }

  return (
    <section ref={track} id="experience" className="relative h-[380vh] bg-blush">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden pb-[76px] pt-[var(--header-height)] md:pb-0">
        <div className="container grid h-full content-center items-center gap-4 md:grid-cols-[1fr_auto] md:gap-12 lg:gap-24">
          <div>
            <h2 className="text-[clamp(1.9rem,4.6vw,4rem)]">One bride, one hotel room, one appointment</h2>
            <div className="mt-4 flex gap-6 md:mt-10">
              <span className="relative hidden w-[3px] overflow-hidden rounded-full bg-ink/15 md:block" aria-hidden>
                <span ref={bar} className="absolute inset-0 origin-top bg-polish" />
              </span>
              <ol className="grid flex-1 md:gap-3">
                {chapters.map((item, index) => {
                  const on = index === chapter;
                  return (
                    <li key={item.title} className={cn("max-md:col-start-1 max-md:row-start-1", !on && "max-md:invisible")}>
                      <button type="button" onClick={() => jump(index)} className="text-left" aria-current={on ? "step" : undefined}>
                        <span
                          className={cn(
                            "block font-display text-[1.6rem] leading-tight tracking-[-0.015em] transition-[font-weight,opacity] duration-300 md:text-[2rem]",
                            on ? "font-[760] text-polish" : "font-[380] opacity-70",
                          )}
                        >
                          {item.title}
                        </span>
                      </button>
                      <div className="fold max-md:!grid-rows-[1fr]" data-open={on}>
                        <p className="text-base md:text-lg">{item.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          <div className="relative mx-auto aspect-[9/16] h-[min(54svh,560px)] overflow-hidden rounded-panel bg-ink/10 md:h-[min(80svh,760px)]">
            <canvas
              ref={canvas}
              width={540}
              height={960}
              role="img"
              aria-label="A bride's hair, makeup and veil being finished in her hotel room"
              className="h-full w-full"
            />
            <button
              type="button"
              onClick={() => {
                setPlaying(true);
                dialog.current?.showModal();
              }}
              className="btn btn-light absolute bottom-4 left-1/2 min-h-[46px] -translate-x-1/2 whitespace-nowrap px-5 text-[0.95rem]"
            >
              <Play size={16} fill="currentColor" aria-hidden />
              Watch with sound
            </button>
          </div>
        </div>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setPlaying(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        aria-label="Bridal appointment video"
        className="m-auto max-h-[92svh] overflow-visible rounded-panel bg-transparent p-0 backdrop:bg-ink/85"
      >
        {playing ? (
          <video
            src="/videos/24beauty-experience.mp4"
            controls
            autoPlay
            playsInline
            className="max-h-[92svh] rounded-panel bg-ink"
          />
        ) : null}
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Close video"
          className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-white text-ink"
        >
          <X size={20} aria-hidden />
        </button>
      </dialog>
    </section>
  );
}
