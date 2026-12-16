import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { AreasSection } from "@/components/home/AreasSection";
import { FinalCTA } from "@/components/home/FinalCTA";
import { HowItWorksTimeline } from "@/components/home/HowItWorksTimeline";
import { ServiceCard } from "@/components/services/ServiceCard";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StructuredData } from "@/components/seo/StructuredData";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
import { seoFaqs } from "@/data/faqs";
import { homeServices } from "@/data/services";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { bookingMessages } from "@/lib/whatsapp";

const occasions = [
  "Weddings",
  "Bridal events",
  "Engagement parties",
  "Birthday celebrations",
  "Corporate events",
  "Hotel stays",
];

export const metadata: Metadata = createPageMetadata({
  title: "Ladies Salon Near Me in UAE | Trusted Home Beauty Services",
  description:
    "Book trusted ladies salon and home beauty services anywhere in the UAE. Professional female hair, makeup, nail, lash, facial, massage and bridal experts available at your home, hotel, office or villa.",
  path: "/ladies-salon-near-me-uae",
});

export default function LadiesSalonNearMePage() {
  return (
    <main>
      <StructuredData
        data={[
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            {
              name: "Ladies Salon Near Me in UAE",
              url: `${siteConfig.url}/ladies-salon-near-me-uae`,
            },
          ]),
          faqSchema(seoFaqs),
          serviceSchema(
            "Ladies salon and home beauty services in the UAE",
            "Professional home salon services including hair, makeup, nails, lashes, facial, massage, spa and bridal beauty.",
          ),
        ]}
      />
      <PageHero
        hour={9}
        title="A ladies salon near you, anywhere in the UAE"
        description="Looking for a ladies salon nearby? HomeSalon24 comes to your home, hotel, office or villa instead."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Ladies salon near me" }]}
      >
        <WhatsAppButton message={bookingMessages.seo}>Book on WhatsApp</WhatsAppButton>
      </PageHero>

      <section className="section-y">
        <div className="container">
          <SectionHeading
            title="Skip the traffic, keep the salon"
            description="Home beauty appointments give you privacy and a time that fits your day, across Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, Umm Al Quwain and Al Ain."
          />
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {homeServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <Link href="/services" className="link mt-10 inline-block">
            Full service list with prices
          </Link>
        </div>
      </section>

      <section className="section-y bg-blush">
        <div className="container grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading
            title="For the day itself, or any Tuesday"
            description="Same-day visits depend on who is free near you. For events, book ahead."
          />
          <ul className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-[420] leading-[1.25] tracking-[-0.015em]">
            {occasions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <HowItWorksTimeline />
      <AreasSection />

      <section className="section-y" id="faq">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading title="Ladies salon questions" />
          <FAQAccordion items={seoFaqs} />
        </div>
      </section>
      <FinalCTA />
    </main>
  );
}
