import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarCheck,
  Gift,
  Heart,
  Hotel,
  MapPin,
  PartyPopper,
  Sparkles,
  UserRoundCheck,
} from "lucide-react";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { ServiceCard } from "@/components/services/ServiceCard";
import { StructuredData } from "@/components/seo/StructuredData";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { LocationChips } from "@/components/ui/LocationChips";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeServices, serviceCatalog } from "@/data/services";
import { dubaiAreas, emirates } from "@/data/locations";
import { seoFaqs } from "@/data/faqs";
import { bookingMessages } from "@/lib/whatsapp";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";

const benefits = [
  "Professional female beauty experts",
  "Home, hotel, villa and office service",
  "Same-day appointments subject to availability",
  "Advanced bookings accepted",
  "Premium salon-quality products",
  "Hygienic tools and equipment",
  "Competitive pricing",
  "Convenient WhatsApp booking",
  "Friendly customer support",
  "Service available 24/7",
];

const occasions = [
  { title: "Weddings", icon: Heart },
  { title: "Bridal events", icon: Sparkles },
  { title: "Engagement parties", icon: Gift },
  { title: "Birthday celebrations", icon: PartyPopper },
  { title: "Corporate events", icon: CalendarCheck },
  { title: "Hotel guests", icon: Hotel },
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
        eyebrow="Home Salon UAE"
        title="Ladies Salon Near Me in UAE | Trusted Home Beauty Services"
        description="Looking for a ladies salon near you in the UAE? HomeSalon24 brings professional beauty experts directly to your home, hotel, office or villa."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Ladies Salon Near Me UAE" },
        ]}
      >
        <WhatsAppButton message={bookingMessages.seo}>Book on WhatsApp</WhatsAppButton>
      </PageHero>

      <section className="section-y bg-white">
        <div className="container grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeading
              title="Skip the traffic and enjoy salon-quality beauty at home"
              description="Home beauty services continue to grow across the UAE because they offer privacy, convenience, flexibility and appointments that fit around your schedule."
            />
            <p className="mt-5 text-base leading-8 text-brand-muted">
              Our experienced female beauty professionals provide home salon services across Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, Umm Al Quwain and Al Ain.
            </p>
            <div className="mt-8">
              <WhatsAppButton message={bookingMessages.general}>Book Your Appointment</WhatsAppButton>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {homeServices.slice(0, 4).map((service) => (
              <ServiceCard key={service.id} service={service} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-brand-soft">
        <div className="container">
          <SectionHeading
            eyebrow="Professional Home Salon Services"
            title="Beauty services for quick appointments and complete makeovers"
            description="Every appointment should be performed with professional salon products and hygienic equipment for a safe, comfortable experience."
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {serviceCatalog.slice(0, 12).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container">
          <SectionHeading eyebrow="Why Choose HomeSalon24?" title="Beauty that fits your schedule" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {benefits.map((benefit) => (
              <div key={benefit} className="rounded-card border border-brand-border bg-white p-5 shadow-soft">
                <UserRoundCheck className="text-brand-blue" size={22} aria-hidden />
                <p className="mt-4 text-sm font-bold leading-6 text-brand-text">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-brand-soft">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading title="Serving every emirate" description="Request home salon services throughout the UAE, subject to expert availability." />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {emirates.map((emirate) => (
                <Link
                  key={emirate}
                  href={`/contact?location=${encodeURIComponent(emirate)}`}
                  className="flex items-center gap-3 rounded-2xl border border-brand-border bg-white px-4 py-4 text-sm font-bold text-brand-text shadow-sm"
                >
                  <MapPin className="text-brand-blue" size={18} aria-hidden />
                  {emirate}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading title="Popular Dubai areas" description="Choose your area and start a WhatsApp booking." />
            <div className="mt-6">
              <LocationChips locations={dubaiAreas} />
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container">
          <SectionHeading eyebrow="Perfect for Every Occasion" title="Book professional beauty services for the moments that matter" align="center" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {occasions.map(({ title, icon: Icon }) => (
              <article key={title} className="rounded-card border border-brand-border bg-white p-6 text-center shadow-soft">
                <Icon className="mx-auto text-brand-blue" size={28} aria-hidden />
                <h2 className="mt-4 text-lg font-bold text-brand-text">{title}</h2>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-brand-soft">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            title="Book in minutes"
            description="Choose your service, preferred date and time, then share your location. The booking team confirms availability through WhatsApp."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              "Choose your service",
              "Share your location and preferred time",
              "Confirm availability through WhatsApp",
            ].map((step, index) => (
              <div key={step} className="rounded-card bg-white p-6 shadow-soft">
                <span className="text-sm font-black text-brand-blue">{String(index + 1).padStart(2, "0")}</span>
                <h2 className="mt-3 text-lg font-bold text-brand-text">{step}</h2>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading title="Ladies salon near me FAQ" description="Concise answers for UAE home beauty bookings." />
          <FAQAccordion items={seoFaqs} />
        </div>
      </section>

      <section className="section-y bg-brand-soft">
        <div className="container grid gap-8 lg:grid-cols-2">
          <div className="rounded-card bg-white p-6 shadow-soft">
            <h2 className="heading-serif text-3xl font-semibold text-brand-text">Related services</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {homeServices.map((service) => (
                <Link key={service.id} href={`/services#${service.id}`} className="rounded-pill border border-brand-border px-4 py-2 text-sm font-bold text-brand-muted hover:text-brand-blue">
                  {service.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="rounded-card bg-white p-6 shadow-soft">
            <h2 className="heading-serif text-3xl font-semibold text-brand-text">Related locations</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {emirates.map((emirate) => (
                <Link key={emirate} href={`/contact?location=${encodeURIComponent(emirate)}`} className="rounded-pill border border-brand-border px-4 py-2 text-sm font-bold text-brand-muted hover:text-brand-blue">
                  {emirate}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="blue-gradient text-white">
        <div className="container py-14 text-center">
          <h2 className="heading-serif text-4xl font-semibold">Ready to Book Your Home Beauty Appointment?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/78">
            Tell us your service, location, date and preferred time. Our booking team will confirm availability through WhatsApp.
          </p>
          <div className="mt-8">
            <WhatsAppButton message={bookingMessages.seo} variant="white">
              Book on WhatsApp
            </WhatsAppButton>
          </div>
        </div>
      </section>
    </main>
  );
}
