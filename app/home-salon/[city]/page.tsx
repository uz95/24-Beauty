import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { FinalCTA } from "@/components/home/FinalCTA";
import { StructuredData } from "@/components/seo/StructuredData";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { LocationChips } from "@/components/ui/LocationChips";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { areaLabel, cities, getCity } from "@/data/cities";
import { homeServices } from "@/data/services";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
import { breadcrumbSchema, cityServiceSchema, faqSchema } from "@/lib/schema";
import { bookingMessages } from "@/lib/whatsapp";

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = getCity((await params).city);
  if (!city) return {};
  return createPageMetadata({
    title: city.title,
    description: city.description,
    path: `/home-salon/${city.slug}`,
    image: city.image,
  });
}

export default async function CityPage({ params }: Props) {
  const city = getCity((await params).city);
  if (!city) notFound();
  const url = `${siteConfig.url}/home-salon/${city.slug}`;
  const book = (service: string) =>
    `/book?service=${encodeURIComponent(service)}&area=${encodeURIComponent(city.name)}`;

  return (
    <main>
      <StructuredData
        data={[
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Cities", url: `${siteConfig.url}/home-salon` },
            { name: city.name, url },
          ]),
          cityServiceSchema({ city: city.name, areas: city.areas, description: city.description, url }),
          faqSchema(city.faqs),
        ]}
      />
      <PageHero
        hour={city.hour}
        title={`Home salon in ${city.name}`}
        description={city.lead}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Cities", href: "/home-salon" },
          { label: city.name },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Link href={`/book?area=${encodeURIComponent(city.name)}`} className="btn btn-primary">
            Book in {city.name}
          </Link>
          <WhatsAppButton message={bookingMessages.location(city.name)} variant="white">
            Ask on WhatsApp
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section-y">
        <div className="container grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-20">
          <div>
            <h2 className="text-[clamp(2.2rem,4.4vw,3.7rem)]">{city.heading}</h2>
            {city.body.map((paragraph) => (
              <p key={paragraph} className="mt-5 max-w-[60ch] text-lg text-mute">
                {paragraph}
              </p>
            ))}
          </div>
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-photo bg-powder lg:aspect-[4/5]">
            <Image
              src={city.image}
              alt={city.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
              style={{ objectPosition: city.position ?? "50% 35%" }}
            />
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-blush">
        <div className="container">
          <SectionHeading title={`When to book in ${city.name}`} />
          <ul className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {city.moments.map((moment) => (
              <li key={moment.title} className="flex flex-col items-start">
                <h3 className="text-[1.8rem]">{moment.title}</h3>
                <p className="mt-3 max-w-[40ch]">{moment.text}</p>
                <Link href={book(moment.service)} className="link mt-4">
                  Book {moment.service.toLowerCase()}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading title={`Prices in ${city.name}`} description="Starting prices. We confirm the final price and any transport charge before your visit." />
            <Link href="/services" className="link mt-6 inline-block">
              Full service list
            </Link>
          </div>
          <ul className="border-t border-line">
            {homeServices.map((service) => (
              <li key={service.id} className="border-b border-line">
                <Link href={book(service.name)} className="group flex items-baseline justify-between gap-6 py-4">
                  <span className="font-display text-[1.65rem] font-[640] leading-tight transition-colors group-hover:text-polish">
                    {service.name}
                  </span>
                  <span className="font-semibold">{service.price}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y bg-powder">
        <div className="container">
          <SectionHeading title={city.areasHeading} description="Choose yours to start a booking. If it isn't listed, ask us on WhatsApp." />
          <div className="mt-8">
            <LocationChips locations={city.areas} value={(area) => areaLabel(city, area)} />
          </div>
        </div>
      </section>

      <section className="section-y" id="faq">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading title={`Questions about ${city.name} visits`} />
          <FAQAccordion items={city.faqs} />
        </div>
        <div className="container mt-16 flex flex-wrap items-baseline gap-x-6 gap-y-3">
          <h2 className="text-[1.6rem]">Nearby</h2>
          {city.nearby.map((slug) => {
            const other = getCity(slug);
            return other ? (
              <Link key={slug} href={`/home-salon/${slug}`} className="link">
                Home salon in {other.name}
              </Link>
            ) : null;
          })}
        </div>
      </section>
      <FinalCTA />
    </main>
  );
}
