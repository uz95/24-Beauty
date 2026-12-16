"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { Skyline, Stars } from "@/components/sky/Skyline";
import { applySky, dubaiMinutes, formatTime } from "@/lib/day";
import { bookingMessages } from "@/lib/whatsapp";

/** The page ends where it began: the real sky over Dubai right now. */
export function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = dubaiMinutes();
      if (ref.current) applySky(ref.current, now);
      setTime(formatTime(now));
    };
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section ref={ref} className="sky relative isolate overflow-hidden pt-[clamp(72px,9vw,130px)]">
      <Stars />
      <div className="orb -z-10" aria-hidden />
      <div className="container">
        <h2 className="max-w-[13ch] text-[clamp(2.8rem,7vw,6.2rem)]">
          {time ? `It's ${time} in Dubai. We're open.` : "We're open, day and night."}
        </h2>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/book" className="btn btn-primary">
            Book now
          </Link>
          <WhatsAppButton message={bookingMessages.general} variant="white">
            Ask on WhatsApp
          </WhatsAppButton>
        </div>
      </div>
      <Skyline className="-mb-px mt-10 h-[clamp(150px,22vw,300px)]" />
    </section>
  );
}
