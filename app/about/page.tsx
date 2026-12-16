import type { Metadata } from "next";
import Image from "next/image";
import { AreasSection } from "@/components/home/AreasSection";
import { FinalCTA } from "@/components/home/FinalCTA";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StructuredData } from "@/components/seo/StructuredData";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

const promises = [
  { title: "Any hour", text: "Bookings run day and night, including before early flights and after late events." },
  { title: "Your address", text: "We come to homes, hotels, offices and villas across the UAE." },
  { title: "One booking", text: "Combine hair, makeup, nails and more in a single visit." },
  { title: "Clean kit", text: "Tools are sanitised and products are salon grade." },
];

export const metadata: Metadata = createPageMetadata({
  title: "About HomeSalon24 | 24/7 Home Beauty Services UAE",
  description:
    "Learn about HomeSalon24, a UAE home beauty service offering hair, makeup, nails, lashes and more at homes, hotels, offices and villas.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main>
      <StructuredData
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "About Us", url: `${siteConfig.url}/about` },
        ])}
      />
      <PageHero
        hour={18.6}
        title="The salon that comes to you"
        description="HomeSalon24 brings hair, makeup, nails, lashes, massage and facials to your door, at any hour."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />
      <section className="section-y">
        <div className="container grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-20">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-photo bg-powder">
            <Image
              src="/images/hero-beauty-service.jpg"
              alt="Two stylists working on a client's hair and nails beside a window over Dubai at sunset"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <div>
            <SectionHeading title="No traffic, no waiting area" />
            <p className="mt-5 max-w-[56ch] text-lg text-mute">
              Good salon work shouldn&apos;t depend on opening hours or parking. So we built the
              salon around your day: you pick the time and the place, and a professional arrives
              with everything the service needs.
            </p>
            <p className="mt-4 max-w-[56ch] text-lg text-mute">
              It suits a bride with a full house, a guest in a hotel room, and anyone who would
              rather have their nails done on their own sofa.
            </p>
          </div>
        </div>
      </section>
      <section className="section-y bg-blush" id="experts">
        <div className="container">
          <SectionHeading title="What you can count on" />
          <dl className="mt-12 grid gap-x-16 gap-y-12 sm:grid-cols-2">
            {promises.map((item) => (
              <div key={item.title}>
                <dt className="font-display text-[2.2rem] font-[640] leading-none tracking-[-0.018em]">{item.title}</dt>
                <dd className="mt-3 max-w-[44ch] text-lg">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <AreasSection />
      <FinalCTA />
    </main>
  );
}
