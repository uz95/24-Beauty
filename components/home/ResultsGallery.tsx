"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";

type Item =
  | { kind: "clip"; src: string; poster: string; title: string; sound: boolean }
  | { kind: "photo"; src: string; alt: string; title: string; ratio: string };

const items: Item[] = [
  { kind: "clip", src: "/videos/result-glam.mp4", poster: "/videos/posters/result-glam.jpg", title: "Hollywood waves and full glam", sound: true },
  { kind: "photo", src: "/images/gel-nails.jpg", alt: "Deep red marbled gel nails", title: "Marbled gel", ratio: "4 / 5" },
  { kind: "clip", src: "/videos/result-styling.mp4", poster: "/videos/posters/result-styling.jpg", title: "Curled and brushed out at home", sound: true },
  { kind: "photo", src: "/images/service-hair.jpg", alt: "Long ash blonde waves", title: "Ash blonde", ratio: "5 / 7" },
  { kind: "clip", src: "/videos/result-extensions.mp4", poster: "/videos/posters/result-extensions.jpg", title: "Extensions", sound: true },
  { kind: "photo", src: "/images/gallery-updo.jpg", alt: "Half-up blonde waves with a pink bow", title: "Half up, with a bow", ratio: "4 / 5" },
  { kind: "clip", src: "/videos/result-nails.mp4", poster: "/videos/posters/result-nails.jpg", title: "French set", sound: false },
  { kind: "photo", src: "/images/service-bridal.jpg", alt: "Side-swept dark bridal waves", title: "Side-swept bridal waves", ratio: "4 / 5" },
];

/** A strip of recent looks: drag it, swipe it, or use the arrows. */
export function ResultsGallery() {
  const strip = useRef<HTMLUListElement>(null);
  const [loud, setLoud] = useState<string | null>(null);
  const drag = useRef({ x: 0, left: 0, on: false, moved: false });

  const move = (direction: number) =>
    strip.current?.scrollBy({ left: direction * strip.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <section className="section-y overflow-hidden bg-white">
      <div className="container flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="h-section">Recent work</h2>
          <p className="mt-4 text-lg text-mute">Filmed by the team. Tap a clip to hear it.</p>
        </div>
        <div className="hidden gap-3 md:flex">
          {[-1, 1].map((direction) => (
            <button
              key={direction}
              type="button"
              onClick={() => move(direction)}
              aria-label={direction < 0 ? "Previous looks" : "More looks"}
              className="grid h-[52px] w-[52px] place-items-center rounded-full border-[1.5px] border-ink transition-colors hover:bg-ink hover:text-white"
            >
              {direction < 0 ? <ChevronLeft size={22} aria-hidden /> : <ChevronRight size={22} aria-hidden />}
            </button>
          ))}
        </div>
      </div>

      <ul
        ref={strip}
        className="no-scrollbar mt-10 flex cursor-grab items-end gap-4 overflow-x-auto px-[max(20px,calc((100vw-1240px)/2))] active:cursor-grabbing md:gap-6"
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse" || !strip.current) return;
          drag.current = { x: event.clientX, left: strip.current.scrollLeft, on: true, moved: false };
        }}
        onPointerMove={(event) => {
          if (!drag.current.on || !strip.current) return;
          const by = event.clientX - drag.current.x;
          if (Math.abs(by) > 6) drag.current.moved = true;
          strip.current.scrollLeft = drag.current.left - by;
        }}
        onClickCapture={(event) => {
          // Letting go after a drag should not switch the sound on.
          if (drag.current.moved) event.stopPropagation();
          drag.current.moved = false;
        }}
        onPointerUp={() => (drag.current.on = false)}
        onPointerLeave={() => (drag.current.on = false)}
      >
        {items.map((item) => (
          <li key={item.src} className="shrink-0 select-none">
            {item.kind === "clip" ? (
              <Clip item={item} loud={loud === item.src} onToggle={() => setLoud(loud === item.src ? null : item.src)} />
            ) : (
              <div
                className="relative h-[300px] overflow-hidden rounded-photo md:h-[400px]"
                style={{ aspectRatio: item.ratio }}
              >
                <Image src={item.src} alt={item.alt} fill draggable={false} sizes="330px" className="object-cover" />
              </div>
            )}
            <p className="mt-3 max-w-[26ch] text-base font-medium leading-snug">{item.title}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Clip({
  item,
  loud,
  onToggle,
}: {
  item: Extract<Item, { kind: "clip" }>;
  loud: boolean;
  onToggle: () => void;
}) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !still) node.play().catch(() => {});
        else node.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    node.muted = !loud;
    if (loud) node.play().catch(() => {});
  }, [loud]);

  const media = (
    <video
      ref={video}
      src={item.src}
      poster={item.poster}
      playsInline
      muted
      loop
      preload="none"
      className="h-full w-full object-cover"
    />
  );
  const frame = "relative block aspect-[9/16] h-[400px] overflow-hidden rounded-photo bg-ink md:h-[540px]";

  if (!item.sound) return <div className={frame}>{media}</div>;
  return (
    <button type="button" onClick={onToggle} aria-label={`${item.title}: ${loud ? "mute" : "play sound"}`} className={frame}>
      {media}
      <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white text-ink">
        {loud ? <Volume2 size={18} aria-hidden /> : <VolumeX size={18} aria-hidden />}
      </span>
    </button>
  );
}
