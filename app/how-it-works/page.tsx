import type { Metadata } from "next";
import Link from "next/link";
import { FinalCTA } from "@/components/home/FinalCTA";
import { HowItWorksTimeline } from "@/components/home/HowItWorksTimeline";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StructuredData } from "@/components/seo/StructuredData";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
import { generalFaqs } from "@/data/faqs";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

const expectations = [
  {
    title: "Before we arrive",
    text: "We confirm the service, the address and your arrival time on WhatsApp. At a hotel, tell us the room number and how to reach it.",
  },
  {
    title: "The setup",
    text: "Your stylist brings the kit and salon products for your booking. A chair, a power socket and decent light are enough.",
  },
  {
    title: "If plans change",
    text: "Message us on WhatsApp. Cancelling is free up to 4 hours before your appointment.",
  },
];

export const metadata: Metadata = createPageMetadata({
  title: "How HomeSalon24 Works | Book Home Beauty Services by WhatsApp",
  description:
    "Learn how to book HomeSalon24 home salon services in the UAE, from WhatsApp booking and expert matching to hygiene standards, payments and customer support.",
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  return (
    <main>
      <StructuredData
        data={[
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "How It Works", url: `${siteConfig.url}/how-it-works` },
          ]),
          faqSchema(generalFaqs),
        ]}
      />
      <PageHero
        hour={16.6}
        title="How a visit works"
        description="You choose, send it on WhatsApp and open the door. Here is each step."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "How it works" }]}
      >
        <Link href="/book" className="btn btn-primary">
          Book now
        </Link>
      </PageHero>
      <HowItWorksTimeline expanded />
      <section className="section-y">
        <div className="container">
          <SectionHeading title="What to expect" />
          <dl className="mt-10 border-t border-line">
            {expectations.map((item) => (
              <div key={item.title} className="grid gap-2 border-b border-line py-7 md:grid-cols-[1fr_1.4fr] md:gap-10">
                <dt className="font-display text-[1.9rem] font-[640] leading-tight">{item.title}</dt>
                <dd className="max-w-[58ch] text-lg text-mute">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section-y bg-powder" id="faq">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading title="Booking questions" />
          <FAQAccordion items={generalFaqs} />
        </div>
      </section>
      <FinalCTA />
    </main>
  );
}
