import Image from "next/image";
import { ArrowRight, Brush, Sparkles } from "lucide-react";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bookingMessages } from "@/lib/whatsapp";

const serviceGroups = [
  {
    title: "Facial at home Dubai",
    description:
      "Book a home facial service for deep cleansing, hydrating, anti-aging and glow-focused skin care at home Dubai appointments.",
    image: "/images/service-facial-home.png",
    alt: "Facial skincare products prepared for a home facial service",
    icon: Sparkles,
    cta: "Book Facial",
    bookingName: "Facial at home Dubai",
    terms: [
      "Facial at home Dubai",
      "Facial near me",
      "Home facial service",
      "Deep cleansing facial",
      "Hydrating facial",
      "Anti-aging facial",
      "Skin care at home Dubai",
    ],
  },
  {
    title: "Waxing & threading at home",
    description:
      "Choose ladies waxing near me, full body waxing at home, eyebrow threading and threading at home Dubai services by appointment.",
    image: "/images/service-spa.webp",
    alt: "Clean beauty setup for waxing and threading at home",
    icon: Brush,
    cta: "Book Waxing",
    bookingName: "Waxing and threading at home",
    terms: [
      "Waxing at home",
      "Home waxing Dubai",
      "Ladies waxing near me",
      "Full body waxing at home",
      "Eyebrow threading",
      "Threading at home Dubai",
    ],
  },
];

export function KeywordServiceSections() {
  return (
    <section className="section-y bg-brand-soft">
      <div className="container">
        <SectionHeading
          eyebrow="More Home Salon Services"
          title="Facials, skincare, waxing and threading at your location"
          description="HomeSalon24 covers the high-demand beauty categories clients search for when they need salon-grade care at home, hotel, office or villa."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {serviceGroups.map(({ title, description, image, alt, icon: Icon, terms, cta, bookingName }) => (
            <article
              key={title}
              className="overflow-hidden rounded-card border border-brand-border bg-white shadow-soft"
            >
              <div className="relative aspect-[16/9] min-h-64">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, 92vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              </div>
              <div className="p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-soft text-brand-blue">
                  <Icon size={20} aria-hidden />
                </span>
                <h3 className="heading-serif mt-4 text-3xl font-semibold leading-tight text-brand-text">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-brand-muted">{description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {terms.map((term) => (
                    <span
                      key={term}
                      className="inline-flex items-center gap-1 rounded-pill border border-brand-border bg-white px-3 py-2 text-xs font-bold text-brand-muted"
                    >
                      <ArrowRight size={13} className="text-brand-blue" aria-hidden />
                      {term}
                    </span>
                  ))}
                </div>
                <WhatsAppButton message={bookingMessages.service(bookingName)} className="mt-6">
                  {cta}
                </WhatsAppButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
