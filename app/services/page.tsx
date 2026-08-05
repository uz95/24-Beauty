import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StructuredData } from "@/components/seo/StructuredData";
import { serviceCatalog } from "@/data/services";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = createPageMetadata({
  title: "Home Beauty Services in UAE | Facials, Waxing, Hair, Nails | HomeSalon24",
  description:
    "Explore HomeSalon24 home salon services across the UAE, including facial at home Dubai, home waxing Dubai, threading, hair styling, makeup, nails, lashes, massage, spa and bridal beauty.",
  path: "/services",
});

export default function ServicesPage() {
  const categories = Array.from(new Set(serviceCatalog.map((service) => service.category)));

  return (
    <main>
      <StructuredData
        data={[
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Services", url: `${siteConfig.url}/services` },
          ]),
          ...serviceCatalog.map((service) =>
            serviceSchema(service.name, service.description),
          ),
        ]}
      />
      <PageHero
        eyebrow="Services"
        title="Premium home salon services across the UAE"
        description="Choose from salon-grade hair, makeup, nails, lashes, facials, massage, spa and bridal appointments delivered to homes, hotels, offices and villas."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />
      <section className="section-y bg-white">
        <div className="container">
          <SectionHeading
            title="Complete service menu"
            description="Prices are shown only where confirmed from the approved source material. The booking team will confirm final pricing and availability on WhatsApp."
          />
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((category) => (
              <a
                key={category}
                href={`#${category.toLowerCase()}`}
                className="rounded-pill border border-brand-border px-4 py-2 text-sm font-bold text-brand-muted transition hover:border-brand-blue hover:text-brand-blue"
              >
                {category}
              </a>
            ))}
          </div>
          <div className="mt-10">
            <ServiceGrid services={serviceCatalog} />
          </div>
        </div>
      </section>
    </main>
  );
}
