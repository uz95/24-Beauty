"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Clock3, Play, SprayCan, UserCheck, Volume2, VolumeX } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const features = [
  {
    icon: UserCheck,
    title: "Licensed & vetted professionals",
    text: "Every expert is verified, trained and background-checked.",
  },
  {
    icon: SprayCan,
    title: "Salon-grade sanitised kit",
    text: "Fresh, sealed tools and premium products for every visit.",
  },
  {
    icon: Clock3,
    title: "Any hour, any emirate",
    text: "Open all night — late bookings before flights, weddings and events are normal for us.",
  },
];

export function VideoExperience() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          video.muted = true;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function startWithSound() {
    const video = videoRef.current;
    if (!video) return;
    setStarted(true);
    setMuted(false);
    video.muted = false;
    video.play().catch(() => {});
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  return (
    <section id="experience" className="navy-gradient-deep relative overflow-hidden text-white">
      <div className="orb h-[420px] w-[420px] bg-brand-blue opacity-35" style={{ top: "-120px", left: "-80px" }} aria-hidden />
      <div className="container section-y relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[#9DB8FF]">
            <span className="inline-block h-px w-9 bg-brand-gold" aria-hidden />
            See It For Yourself
          </p>
          <h2 className="heading-serif mt-4 text-4xl font-semibold leading-tight md:text-5xl">
            The full salon experience —{" "}
            <em className="italic text-[#9DB8FF]">without leaving home.</em>
          </h2>
          <p className="mt-5 max-w-md text-sm font-light leading-7 text-white/75">
            This is what an appointment actually looks like. Your stylist arrives with everything
            needed, sets up in minutes, and you get salon results without stepping outside.
          </p>
          <div className="mt-7 grid gap-4">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10">
                  <Icon size={18} aria-hidden />
                </span>
                <span>
                  <b className="block text-sm font-bold">{title}</b>
                  <span className="text-xs font-light leading-5 text-white/60">{text}</span>
                </span>
              </div>
            ))}
          </div>
          <Link
            href="/book"
            className="btn-shimmer mt-8 inline-flex min-h-12 items-center justify-center rounded-pill bg-gradient-to-r from-brand-dark to-brand-blue px-8 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5"
          >
            Book your experience
          </Link>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="anim-floaty relative mx-auto w-[290px] rounded-[38px] bg-gradient-to-br from-[#2A3555] to-[#0B1230] p-2.5 shadow-[0_40px_90px_rgba(0,0,0,0.5)] ring-1 ring-white/15">
            <span className="absolute left-1/2 top-2.5 z-10 h-5 w-28 -translate-x-1/2 rounded-b-2xl bg-[#0B1230]" aria-hidden />
            <video
              ref={videoRef}
              src="/videos/24beauty-experience.mp4"
              playsInline
              muted
              loop
              preload="metadata"
              className="aspect-[9/16] w-full rounded-[30px] bg-black object-cover"
            />
            {!started ? (
              <button
                type="button"
                onClick={startWithSound}
                aria-label="Play with sound"
                className="absolute inset-0 z-10 flex items-center justify-center"
              >
                <span className="pulse-ring relative flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-brand-blue shadow-2xl">
                  <Play size={22} aria-hidden />
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? "Unmute video" : "Mute video"}
                className="absolute bottom-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-brand-navy/75 text-white backdrop-blur"
              >
                {muted ? <VolumeX size={16} aria-hidden /> : <Volume2 size={16} aria-hidden />}
              </button>
            )}
          </div>
          <p className="mt-4 text-center text-xs text-white/55">
            Filmed at a real HomeSalon24 home appointment.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
