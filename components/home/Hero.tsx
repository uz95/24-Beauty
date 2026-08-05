import Image from "next/image";
import Link from "next/link";
import { Play, ShieldCheck, Star, Zap } from "lucide-react";
import { BookingBar } from "@/components/booking/BookingBar";

const SPARKS = [
  { top: "18%", left: "52%", delay: "0s" },
  { top: "34%", left: "70%", delay: "0.9s" },
  { top: "62%", left: "58%", delay: "1.7s" },
  { top: "26%", left: "86%", delay: "2.4s" },
  { top: "70%", left: "82%", delay: "1.2s" },
];

export function Hero() {
  return (
    <>
      <section className="relative min-h-[700px] overflow-hidden bg-brand-navy pt-[var(--header-height)] text-white">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/hero-beauty-service.jpg"
            alt="Female beauty professional providing a luxury home salon service in a UAE setting"
            fill
            priority
            sizes="100vw"
            className="anim-kenburns object-cover object-[70%_30%] opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040A22]/95 via-brand-navy/80 to-brand-navy/10" />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/40 via-transparent to-brand-navy/60" />
        </div>

        <div className="orb h-[340px] w-[340px] bg-brand-blue" style={{ top: "-80px", right: "6%" }} aria-hidden />
        <div
          className="orb h-[260px] w-[260px] bg-[#5B8CFF]"
          style={{ bottom: "-60px", right: "28%", animationDelay: "3s" }}
          aria-hidden
        />
        {SPARKS.map((s) => (
          <span
            key={`${s.top}-${s.left}`}
            className="spark"
            style={{ top: s.top, left: s.left, animationDelay: s.delay }}
            aria-hidden
          />
        ))}

        <div className="anim-floaty absolute right-14 top-28 z-10 hidden items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-5 py-3.5 backdrop-blur-md lg:flex">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gold text-white">
            <Star size={18} aria-hidden />
          </span>
          <span className="leading-tight">
            <b className="block text-sm font-bold">4.9 / 5 rating</b>
            <span className="text-xs text-white/70">10,000+ happy clients</span>
          </span>
        </div>
        <div
          className="anim-floaty absolute bottom-44 right-44 z-10 hidden items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-5 py-3.5 backdrop-blur-md lg:flex"
          style={{ animationDelay: "1.6s" }}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue text-white">
            <Zap size={18} aria-hidden />
          </span>
          <span className="leading-tight">
            <b className="block text-sm font-bold">60-min arrival</b>
            <span className="text-xs text-white/70">Fastest in the UAE</span>
          </span>
        </div>

        <div className="container relative z-10 flex min-h-[620px] items-center py-20">
          <div className="max-w-2xl">
            <p className="anim-fadeup mb-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[#9DB8FF]">
              <span className="inline-block h-px w-9 bg-brand-gold" aria-hidden />
              The UAE&apos;s 24/7 Home Salon
            </p>
            <h1 className="heading-serif anim-fadeup anim-delay-1 text-balance text-5xl font-semibold leading-[1.04] md:text-6xl lg:text-7xl">
              Salon-level beauty,
              <br />
              <em className="text-shimmer not-italic">at your door.</em>
            </h1>
            <p className="anim-fadeup anim-delay-2 mt-6 max-w-xl text-base font-light leading-8 text-white/80 md:text-lg">
              Hair, makeup, nails, lashes, massage and spa, done properly at your place. Our
              licensed female professionals cover all seven emirates, whatever the hour.
            </p>
            <div className="anim-fadeup anim-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/book"
                className="btn-shimmer inline-flex min-h-12 items-center justify-center rounded-pill bg-gradient-to-r from-brand-dark to-brand-blue px-8 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5"
              >
                Book &amp; reserve your slot
              </Link>
              <a
                href="#experience"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-pill border border-white/50 px-7 text-sm font-bold text-white backdrop-blur transition hover:bg-white/15"
              >
                <Play size={15} aria-hidden />
                Watch the experience
              </a>
            </div>
            <div className="anim-fadeup anim-delay-4 mt-7 flex flex-wrap gap-2.5">
              {[
                "Licensed female professionals",
                "Sanitised salon-grade kits",
                "Secure deposit — card · Apple Pay · Ziina",
              ].map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-2 rounded-pill border border-white/15 bg-white/10 px-4 py-2 text-xs text-white/85 backdrop-blur"
                >
                  <ShieldCheck size={14} aria-hidden />
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <BookingBar />
    </>
  );
}
