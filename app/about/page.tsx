import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Clock, Home, ShieldCheck, Sparkles, UserRoundCheck } from "lucide-react";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StructuredData } from "@/components/seo/StructuredData";
import { emirates } from "@/data/locations";
import { bookingMessages } from "@/lib/whatsapp";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

const reasons = [
  { title: "Available 24/7", icon: Clock },
  { title: "Home, hotel, office and villa appointments", icon: Home },
  { title: "Professional female experts", icon: UserRoundCheck },
  { title: "Hygienic tools and salon-grade products", icon: ShieldCheck },
  { title: "Hair, makeup, nails, lashes and more", icon: Sparkles },
  { title: "UAE service coverage", icon: CheckCircle2 },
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
        eyebrow="About Us"
        title="Redefining the UAE beauty experience at home"
        description="HomeSalon24 brings premium, on-demand beauty services to your home, hotel, office or villa, with professional support available around the clock."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
      >
        <WhatsAppButton message={bookingMessages.general}>Book Now</WhatsAppButton>
      </PageHero>
      <section className="section-y bg-white">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              title="Luxury, convenience and professional care"
              description="At HomeSalon24, the concept is built around making salon-quality services easier to access across the UAE. The brand focuses on professional hair, makeup, nails, lashes, massage, facial and bridal appointments delivered with care and convenience."
            />
            <p className="mt-5 text-base leading-8 text-brand-muted">
              The upcoming Beauty Map app is planned to make booking and expert matching easier. Until those app features are connected, WhatsApp remains the primary booking method.
            </p>
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-card shadow-card">
            <Image
              src="/images/hero-beauty-service.jpg"
              alt="HomeSalon24 home salon concept with professional beauty service"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
      <section className="section-y bg-brand-soft" id="experts">
        <div className="container">
          <SectionHeading
            eyebrow="Why customers choose HomeSalon24"
            title="Built around privacy, flexibility and expert beauty support"
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ title, icon: Icon }) => (
              <article key={title} className="rounded-card border border-brand-border bg-white p-6 shadow-soft">
                <Icon className="text-brand-blue" size={26} aria-hidden />
                <h2 className="mt-5 text-lg font-bold text-brand-text">{title}</h2>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-card bg-white p-6 shadow-soft">
            <h2 className="heading-serif text-3xl font-semibold text-brand-text">UAE service coverage</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {emirates.map((emirate) => (
                <span
                  key={emirate}
                  className="rounded-pill border border-brand-border px-4 py-2 text-sm font-bold text-brand-muted"
                >
                  {emirate}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
