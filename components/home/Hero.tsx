"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Skyline, Stars } from "@/components/sky/Skyline";
import {
  DAY,
  applySky,
  bookingTime,
  dubaiMinutes,
  formatTime,
  momentIndex,
  moments,
  skyVars,
  wrapMinutes,
} from "@/lib/day";

const START = 360; // the server renders 6 am, then the day runs forward to now
const marks = [0, 6, 12, 18, 24];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const current = useRef(START);
  const frame = useRef(0);
  const shown = useRef(momentIndex(START));

  const [picked, setPicked] = useState<number | null>(null);
  const [look, setLook] = useState({ on: momentIndex(START), prev: -1 });
  const [slider, setSlider] = useState(START);

  const paint = useCallback((minutes: number, exact: boolean) => {
    if (root.current) {
      // Set on the root so the transparent header follows the same sky.
      applySky(document.documentElement, minutes);
    }
    const m = wrapMinutes(minutes);
    if (clock.current) clock.current.textContent = formatTime(exact ? m : Math.round(m / 15) * 15);
    const index = momentIndex(m);
    if (index !== shown.current) {
      const prev = shown.current;
      shown.current = index;
      setLook({ on: index, prev });
    }
  }, []);

  const travel = useCallback(
    (to: number, duration: number) => {
      cancelAnimationFrame(frame.current);
      const from = current.current;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || duration === 0) {
        current.current = to;
        paint(to, true);
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, Math.max(0, (now - start) / duration));
        const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        current.current = from + (to - from) * (duration < 500 ? 1 - Math.pow(1 - p, 3) : eased);
        paint(current.current, p === 1);
        if (p < 1) frame.current = requestAnimationFrame(tick);
        else current.current = wrapMinutes(to);
      };
      frame.current = requestAnimationFrame(tick);
    },
    [paint],
  );

  const goToNow = useCallback(
    (duration: number) => {
      const now = dubaiMinutes();
      setPicked(null);
      setSlider(now);
      let to = now;
      while (to < current.current) to += DAY;
      travel(to, duration);
    },
    [travel],
  );

  useEffect(() => {
    const timer = setTimeout(() => goToNow(2600), 350);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame.current);
    };
  }, [goToNow]);

  useEffect(() => {
    if (picked !== null) return;
    const timer = setInterval(() => {
      const now = dubaiMinutes();
      setSlider(now);
      travel(now < current.current - 60 ? now + DAY : now, 400);
    }, 30000);
    return () => clearInterval(timer);
  }, [picked, travel]);

  function pick(value: number) {
    const minutes = Math.min(Math.round(value / 30) * 30, 1410);
    setPicked(minutes);
    setSlider(minutes);
    current.current = wrapMinutes(current.current);
    travel(minutes, 320);
  }

  const moment = moments[look.on];
  const bookHref =
    picked === null
      ? "/book"
      : `/book?service=${moment.service}&time=${encodeURIComponent(bookingTime(picked))}`;

  return (
    <section
      ref={root}
      className="sky relative isolate flex min-h-[calc(100svh-76px)] flex-col overflow-hidden md:min-h-[max(100svh,620px)]"
    >
      <Stars />
      <div className="orb -z-10" aria-hidden />
      <div className="absolute inset-x-0 bottom-[118px] -z-10 md:bottom-[132px]">
        <Skyline className="h-[150px] md:h-[clamp(104px,21vh,240px)]" />
      </div>

      <div className="container grid flex-1 grid-cols-[1fr_150px] grid-rows-[auto_1fr] gap-x-5 pb-8 pt-[calc(var(--header-height)+20px)] sm:grid-cols-[1fr_220px] lg:grid-cols-[1fr_minmax(300px,30vw)] lg:gap-x-16 lg:pt-[calc(var(--header-height)+4vh)]">
        <div className="col-span-2 lg:col-span-1">
          <h1 className="text-[clamp(2.4rem,min(6vw,9vh),5.4rem)] font-[560]">
            <span className="sr-only">Home salon and beauty services across the UAE, at any hour. </span>
            <span aria-hidden className="block">
              The salon at
              <br />
              your door at
              <span
                ref={clock}
                className="figures mt-1 block whitespace-nowrap text-[clamp(4.6rem,min(14.5vw,21vh),12rem)] font-[640] leading-[0.86] tracking-[-0.035em]"
              >
                {formatTime(START)}
              </span>
            </span>
          </h1>
        </div>

        <div className="mt-6 lg:mt-[clamp(16px,4.5vh,44px)]">
          <p className="max-w-[34ch] text-base leading-snug sm:text-xl" aria-live="polite">
            {moment.label}. <span className="whitespace-nowrap font-bold">{moment.price}.</span>
          </p>
          <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Link href={bookHref} className="btn btn-primary whitespace-nowrap">
              {picked === null ? "Book now" : `Book for ${formatTime(picked)}`}
            </Link>
            <Link href="#menu" className="link hidden sm:inline">
              See the menu
            </Link>
          </div>
        </div>

        <div className="relative mt-6 aspect-[3/4] w-full self-start overflow-hidden rounded-photo bg-ink/20 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:aspect-auto lg:h-[min(66vh,620px)] lg:self-end">
          {moments.map((item, index) => (
            <div
              key={item.image}
              className="look"
              data-state={index === look.on ? "on" : index === look.prev ? "prev" : "off"}
            >
              <Image
                src={item.image}
                alt={index === look.on ? item.alt : ""}
                fill
                priority={index === momentIndex(START)}
                loading={index === momentIndex(START) ? undefined : "eager"}
                sizes="(min-width: 1024px) 34vw, 220px"
                className="object-cover"
                style={{ objectPosition: item.position }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="relative bg-ink text-white">
        <div className="container flex h-[118px] flex-col justify-center md:h-[132px]">
          <div className="mb-2 flex items-baseline justify-between gap-4 text-sm sm:text-base">
            <label htmlFor="hour" className="font-semibold">
              Drag to your hour
            </label>
            {picked === null ? (
              <span className="text-white/75">Showing Dubai time now</span>
            ) : (
              <button type="button" onClick={() => goToNow(900)} className="link hover:!text-brass">
                Back to now
              </button>
            )}
          </div>
          <div className="relative h-11">
            <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-white/25" aria-hidden />
            <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between" aria-hidden>
              {Array.from({ length: 25 }, (_, i) => (
                <span key={i} className="w-px bg-white/45" style={{ height: i % 6 ? 8 : 18 }} />
              ))}
            </div>
            <span
              className="pointer-events-none absolute top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-polish"
              style={{ left: "calc(var(--t) * 100%)" }}
              aria-hidden
            />
            <input
              id="hour"
              type="range"
              min={0}
              max={1410}
              step={1}
              value={Math.min(slider, 1410)}
              aria-valuetext={formatTime(slider)}
              onChange={(event) => pick(Number(event.target.value))}
              onKeyDown={(event) => {
                const move = { ArrowRight: 30, ArrowUp: 30, ArrowLeft: -30, ArrowDown: -30 }[event.key];
                if (!move) return;
                event.preventDefault();
                pick(Math.min(1410, Math.max(0, Math.round(slider / 30) * 30 + move)));
              }}
              className="hour-range absolute inset-0 h-full w-full cursor-grab opacity-0 active:cursor-grabbing"
            />
          </div>
          <div className="relative h-6 text-sm text-white/75" aria-hidden>
            {marks.map((h) => (
              <span
                key={h}
                className={h === 0 ? "absolute left-0" : h === 24 ? "absolute right-0" : "absolute -translate-x-1/2"}
                style={h % 24 ? { left: `${(h / 24) * 100}%` } : undefined}
              >
                {h === 12 ? "Noon" : h % 24 === 0 ? "Midnight" : h < 12 ? `${h} am` : `${h - 12} pm`}
              </span>
            ))}
          </div>
        </div>
      </div>
      <style>{`:root{${Object.entries(skyVars(START)).map(([k, v]) => `${k}:${v}`).join(";")}}
        .sky:has(.hour-range:focus-visible) .border-white{outline:3px solid var(--brass);outline-offset:3px}`}</style>
    </section>
  );
}
