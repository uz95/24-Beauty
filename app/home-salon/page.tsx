import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FinalCTA } from "@/components/home/FinalCTA";
import { StructuredData } from "@/components/seo/StructuredData";
import { PageHero } from "@/components/ui/PageHero";
import { cities } from "@/data/cities";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = createPageMetadata({
  title: "Home Salon in Every UAE City | Dubai, Abu Dhabi, Sharjah & More",
  description:
    "Find HomeSalon24 in your city: Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, Umm Al Quwain and Al Ain. Areas we visit, prices and how early to book.",
  path: "/home-salon",
});

export default function CitiesPage() {
  return (
    <main>
      <StructuredData
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Cities", url: `${siteConfig.url}/home-salon` },
        ])}
      />
      <PageHero
        hour={7.5}
        title="Find us in your city"
        description="The areas we visit, what it costs and how early to book, city by city."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cities" }]}
      />
      <section className="section-y">
        <ul className="container grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {cities.map((city) => (
            <li key={city.slug}>
              <Link href={`/home-salon/${city.slug}`} className="group block">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-photo bg-powder">
                  <Image
                    src={city.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 290px, (min-width: 640px) 45vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: city.position ?? "50% 35%" }}
                  />
                </span>
                <h2 className="mt-4 text-[1.9rem] transition-colors group-hover:text-polish">{city.name}</h2>
                <p className="mt-2 text-mute">{city.lead}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <FinalCTA />
    </main>
  );
}
