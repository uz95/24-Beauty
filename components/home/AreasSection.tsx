import Link from "next/link";
import { cities } from "@/data/cities";
import { dubaiAreas } from "@/data/locations";

/** Cities open their own page. Dubai areas go straight to booking. */
export function AreasSection() {
  return (
    <section className="section-y bg-ink text-white">
      <div className="container">
        <h2 className="h-section">Where are you?</h2>
        <ul className="mt-8 flex flex-wrap gap-x-[0.7em] gap-y-1 font-display text-[clamp(1.9rem,4.2vw,3.6rem)] font-[480] leading-[1.2] tracking-[-0.015em]">
          {cities.map((city) => (
            <li key={city.slug}>
              <Link
                href={`/home-salon/${city.slug}`}
                className="transition-[color,font-weight] duration-300 hover:font-[640] hover:text-brass focus-visible:text-brass"
              >
                {city.name}
              </Link>
            </li>
          ))}
        </ul>
        <h3 className="mt-14 text-[1.5rem]">In Dubai, book straight into your area</h3>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5 text-lg">
          {dubaiAreas.map((area) => (
            <li key={area}>
              <Link
                href={`/book?area=${encodeURIComponent(area)}`}
                className="text-white/75 transition-colors hover:text-brass focus-visible:text-brass"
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
