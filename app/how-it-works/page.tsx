import type { Metadata } from "next";
import { Clock, CreditCard, Headphones, ShieldCheck, Sparkles } from "lucide-react";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { HowItWorksTimeline } from "@/components/home/HowItWorksTimeline";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StructuredData } from "@/components/seo/StructuredData";
import { generalFaqs } from "@/data/faqs";
import { bookingMessages } from "@/lib/whatsapp";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

const processCards = [
  {
    title: "Booking process",
    text: "Share your service, location, preferred date and preferred time through WhatsApp.",
    icon: Clock,
  },
  {
    title: "Expert verification",
    text: "HomeSalon24 presents its professionals as trained, verified and salon-grade service providers.",
    icon: ShieldCheck,
  },
  {
    title: "Hygiene standards",
    text: "Appointments should use hygienic tools, clean setup and professional salon products.",
    icon: Sparkles,
  },
  {
    title: "Payment information",
    text: "Payment options are confirmed by the booking team before your appointment.",
    icon: CreditCard,
  },
  {
    title: "Customer support",
    text: "The booking team can help with location details, timing changes and service questions.",
    icon: Headphones,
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
        eyebrow="How It Works"
        title="Book premium beauty at home in a few simple steps"
        description="HomeSalon24 is designed around WhatsApp booking, flexible scheduling and professional home beauty services across the UAE."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "How It Works" },
        ]}
      >
        <WhatsAppButton message={bookingMessages.general}>Book on WhatsApp</WhatsAppButton>
      </PageHero>
      <HowItWorksTimeline expanded />
      <section className="section-y bg-brand-soft">
        <div className="container">
          <SectionHeading
            title="What to expect"
            description="The booking team confirms availability, timing and any location-specific details before your appointment."
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {processCards.map(({ title, text, icon: Icon }) => (
              <article key={title} className="rounded-card border border-brand-border bg-white p-5 shadow-soft">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand-blue">
                  <Icon size={22} aria-hidden />
                </span>
                <h2 className="mt-5 text-lg font-bold text-brand-text">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-brand-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-y bg-white" id="faq">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading title="Booking FAQ" description="Key details before you confirm." />
          <FAQAccordion items={generalFaqs} />
        </div>
      </section>
    </main>
  );
}
