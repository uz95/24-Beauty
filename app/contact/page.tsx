import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/booking/ContactForm";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { LocationChips } from "@/components/ui/LocationChips";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StructuredData } from "@/components/seo/StructuredData";
import { generalFaqs } from "@/data/faqs";
import { dubaiAreas, emirates } from "@/data/locations";
import { bookingMessages, createWhatsAppLink, WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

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
        eyebrow="Contact"
        title="Book home beauty services through WhatsApp"
        description="Tell us your preferred service, location, date and time. The booking team will confirm availability and next steps."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <WhatsAppButton message={bookingMessages.general}>WhatsApp booking</WhatsAppButton>
          <a
            href="tel:+971522031830"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-pill border border-brand-border bg-white px-5 py-3 text-sm font-bold text-brand-text shadow-sm"
          >
            <Phone size={18} aria-hidden />
            Call {WHATSAPP_DISPLAY}
          </a>
        </div>
      </PageHero>
      <section className="section-y bg-white">
        <div className="container grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading title="Contact information" description="Available 24/7 for booking enquiries." />
            <div className="mt-7 grid gap-4">
              <a
                href="tel:+971522031830"
                className="flex items-center gap-4 rounded-card border border-brand-border bg-white p-5 shadow-soft"
              >
                <Phone className="text-brand-blue" size={24} aria-hidden />
                <span>
                  <span className="block font-bold text-brand-text">{WHATSAPP_DISPLAY}</span>
                  <span className="text-sm text-brand-muted">Click to call</span>
                </span>
              </a>
              <a
                href={createWhatsAppLink(bookingMessages.general)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-card border border-brand-border bg-white p-5 shadow-soft"
              >
                <MessageCircle className="text-brand-blue" size={24} aria-hidden />
                <span>
                  <span className="block font-bold text-brand-text">WhatsApp booking</span>
                  <span className="text-sm text-brand-muted">Primary booking method</span>
                </span>
              </a>
              <div className="flex items-center gap-4 rounded-card border border-brand-border bg-white p-5 shadow-soft">
                <Clock className="text-brand-blue" size={24} aria-hidden />
                <span>
                  <span className="block font-bold text-brand-text">Available 24/7</span>
                  <span className="text-sm text-brand-muted">Appointments subject to availability</span>
                </span>
              </div>
              <div className="flex items-center gap-4 rounded-card border border-brand-border bg-white p-5 shadow-soft">
                <MapPin className="text-brand-blue" size={24} aria-hidden />
                <span>
                  <span className="block font-bold text-brand-text">UAE-wide service</span>
                  <span className="text-sm text-brand-muted">Home, hotel, office and villa appointments</span>
                </span>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
      <section className="section-y bg-brand-soft">
        <div className="container">
          <SectionHeading title="Service area selector" description="Choose a popular location and start a WhatsApp booking." />
          <div className="mt-6">
            <LocationChips locations={[...dubaiAreas.slice(0, 12), ...emirates]} />
          </div>
        </div>
      </section>
      <section className="section-y bg-white" id="faq">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading title="FAQ preview" description="Answers to common booking questions." />
          <FAQAccordion items={generalFaqs} />
        </div>
      </section>
    </main>
  );
}
