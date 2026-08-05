"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const clips = [
  {
    src: "/videos/result-glam.mp4",
    poster: "/videos/posters/result-glam.jpg",
    title: "Hollywood Glam",
    tag: "Hair & Makeup",
  },
  {
    src: "/videos/result-styling.mp4",
    poster: "/videos/posters/result-styling.jpg",
    title: "In-Home Styling",
    tag: "Hair",
  },
  {
    src: "/videos/result-extensions.mp4",
    poster: "/videos/posters/result-extensions.jpg",
    title: "Extensions",
    tag: "Hair",
  },
  {
    src: "/videos/result-nails.mp4",
    poster: "/videos/posters/result-nails.jpg",
    title: "Fresh Set",
    tag: "Nails",
  },
];

function ClipCard({
  clip,
  soundOn,
  onToggleSound,
  delay,
}: {
  clip: (typeof clips)[number];
  soundOn: boolean;
  onToggleSound: () => void;
  delay: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.3 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !soundOn;
    if (soundOn) video.play().catch(() => {});
  }, [soundOn]);

  return (
    <Reveal delay={delay}>
      <button
        type="button"
        onClick={onToggleSound}
        aria-label={`${clip.title} — tap to ${soundOn ? "mute" : "unmute"}`}
        className="group relative block aspect-[9/16] w-full overflow-hidden rounded-card bg-black text-left shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-[0_26px_60px_rgba(11,77,255,0.25)]"
      >
        <video
          ref={videoRef}
          src={clip.src}
          poster={clip.poster}
          playsInline
          muted
          loop
          preload="metadata"
          className="h-full w-full object-cover"
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy/60 via-transparent to-transparent" aria-hidden />
        <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-brand-navy/65 text-white backdrop-blur">
          {soundOn ? <Volume2 size={14} aria-hidden /> : <VolumeX size={14} aria-hidden />}
        </span>
        <span className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 text-white">
          <b className="text-sm font-bold drop-shadow">{clip.title}</b>
          <i className="rounded-pill bg-white/20 px-2.5 py-1 text-[10px] font-semibold not-italic backdrop-blur">
            {clip.tag}
          </i>
        </span>
      </button>
    </Reveal>
  );
}

export function ResultsGallery() {
  const [soundIndex, setSoundIndex] = useState<number | null>(null);

  return (
    <section className="section-y border-y border-brand-border bg-brand-soft">
      <div className="container">
        <SectionHeading
          eyebrow="Real Results"
          title="Straight from our appointments"
          description="A few recent looks from our chair, filmed by the team. Tap any clip for sound."
          align="center"
        />
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {clips.map((clip, index) => (
            <ClipCard
              key={clip.src}
              clip={clip}
              delay={index * 0.06}
              soundOn={soundIndex === index}
              onToggleSound={() => setSoundIndex(soundIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
