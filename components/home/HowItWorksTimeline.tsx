"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { steps as detailedSteps } from "@/data/how-it-works";

const steps = [
  {
    title: "Choose",
    text: "Pick your services and see the estimated total. Any hour, any day.",
  },
  {
    title: "Send on WhatsApp",
    text: "Your booking is written for you. Press send and we confirm the time. Cancel free up to 4 hours before.",
  },
  {
    title: "Open the door",
    text: "Your stylist arrives with a clean kit and salon products. You don't prepare a thing.",
  },
];

// A road across the page. The car follows it as you scroll.
const road = "M0 92 C130 92 150 30 290 30 S470 120 620 120 S820 24 960 44 S1130 78 1240 78";

export function HowItWorksTimeline({ expanded = false }: { expanded?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "end 0.6"] });
  const eased = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const progress = reduced ? 1 : eased;
  const distance = useTransform(eased, (v) => `${(reduced ? 1 : v) * 100}%`);
  const list = expanded ? detailedSteps : steps;

  return (
    <section className="section-y overflow-hidden bg-powder">
      <div className="container" ref={ref}>
        <h2 className="h-section max-w-[16ch]">
          {expanded ? "From booking to goodbye" : "Booked in a minute, then we drive to you"}
        </h2>

        <div className="relative mt-10 hidden md:block" aria-hidden>
          <svg viewBox="0 0 1240 150" className="block w-full overflow-visible">
            <path d={road} fill="none" stroke="var(--blush)" strokeWidth="14" strokeLinecap="round" />
            <motion.path
              d={road}
              fill="none"
              stroke="var(--polish)"
              strokeWidth="4"
              strokeLinecap="round"
              style={{ pathLength: progress }}
            />
            <motion.g style={{ offsetPath: `path("${road}")`, offsetDistance: distance, offsetRotate: "auto" }}>
              <g transform="translate(-30 -34)">
                <path
                  d="M4 26v-8q0-4 4-5l7-1 7-9q2-2 5-2h14q3 0 5 3l6 9 5 2q3 1 3 5v6q0 3-3 3H7q-3 0-3-3z"
                  fill="var(--ink)"
                />
                <path d="M19 12l5-7q1-1 3-1h5v8zM35 4h6q2 0 3 2l4 6H35z" fill="#fff" />
                <circle cx="17" cy="29" r="6" fill="var(--ink)" stroke="#fff" strokeWidth="2.5" />
                <circle cx="47" cy="29" r="6" fill="var(--ink)" stroke="#fff" strokeWidth="2.5" />
              </g>
            </motion.g>
          </svg>
        </div>

        <ol
          className={
            expanded
              ? "mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
              : "mt-10 grid gap-10 md:mt-6 md:grid-cols-3 md:gap-12"
          }
        >
          {list.map((step, index) => (
            <li key={step.title}>
              <h3 className="text-[2rem]">
                <span className="figures mr-3 text-polish">{index + 1}</span>
                {step.title}
              </h3>
              <p className="mt-3 max-w-[36ch] text-mute">{"text" in step ? step.text : step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
