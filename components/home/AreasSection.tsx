import Link from "next/link";
import { dubaiAreas, emirates } from "@/data/locations";

/** Every area as running text. Each name starts a booking there. */
export function AreasSection() {
  const others = emirates.filter((name) => name !== "Dubai");
  return (
    <section className="section-y bg-ink text-white">
      <div className="container">
        <h2 className="h-section">Where are you?</h2>
        <p className="mt-4 text-lg text-white/75">Choose your area to start a booking there.</p>
        <ul className="mt-10 flex flex-wrap gap-x-[0.7em] gap-y-1 font-display text-[clamp(1.6rem,3.5vw,3rem)] font-[420] leading-[1.22] tracking-[-0.015em]">
          {[...dubaiAreas, ...others].map((area) => (
            <li key={area}>
              <Link
                href={`/book?area=${encodeURIComponent(area)}`}
                className="text-white/70 transition-[color,font-weight] duration-300 hover:font-[560] hover:text-brass focus-visible:text-brass"
              >
                {area}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
