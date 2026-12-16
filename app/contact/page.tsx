import type { Metadata } from "next";
import { ContactForm } from "@/components/booking/ContactForm";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { LocationChips } from "@/components/ui/LocationChips";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StructuredData } from "@/components/seo/StructuredData";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
import { generalFaqs } from "@/data/faqs";
import { dubaiAreas, emirates } from "@/data/locations";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { bookingMessages, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/lib/whatsapp";

export const metadata: Metadata = createPageMetadata({
  title: "Contact HomeSalon24 | WhatsApp Home Beauty Booking UAE",
  description:
    "Contact HomeSalon24 by WhatsApp or phone to book home salon services across the UAE. Available 24/7 subject to expert availability.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main>
      <StructuredData
        data={[
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Contact", url: `${siteConfig.url}/contact` },
          ]),
          faqSchema(generalFaqs),
        ]}
      />
      <PageHero
        hour={21.5}
        title="Message us at any hour"
        description="Tell us the service, the place and the time. We confirm availability on WhatsApp."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      >
        <div className="flex flex-wrap gap-3">
          <WhatsAppButton message={bookingMessages.general}>Open WhatsApp</WhatsAppButton>
          <a href={`tel:+${WHATSAPP_NUMBER}`} className="btn btn-light">
            Call {WHATSAPP_DISPLAY}
          </a>
        </div>
      </PageHero>
      <section className="section-y">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            title="Send an enquiry"
            description="Fill this in and WhatsApp opens with your message ready to send."
          />
          <ContactForm />
        </div>
      </section>
      <section className="section-y bg-powder">
        <div className="container">
          <SectionHeading title="Book by area" description="Choose your area to start a booking there." />
          <div className="mt-8">
            <LocationChips locations={[...dubaiAreas.slice(0, 12), ...emirates]} />
          </div>
        </div>
      </section>
      <section className="section-y" id="faq">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading title="Common questions" />
          <FAQAccordion items={generalFaqs} />
        </div>
      </section>
    </main>
  );
}
