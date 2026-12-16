import type { Metadata } from "next";
import { FinalCTA } from "@/components/home/FinalCTA";
import { ServiceMenu, categoryAnchor, serviceCategories } from "@/components/services/ServiceMenu";
import { PageHero } from "@/components/ui/PageHero";
import { StructuredData } from "@/components/seo/StructuredData";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
import { serviceCatalog } from "@/data/services";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = createPageMetadata({
  title: "Home Beauty Services in UAE | Facials, Waxing, Hair, Nails | HomeSalon24",
  description:
    "Explore HomeSalon24 home salon services across the UAE, including facial at home Dubai, home waxing Dubai, threading, hair styling, makeup, nails, lashes, massage, spa and bridal beauty.",
  path: "/services",
});

export default function ServicesPage() {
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
        hour={12.5}
        title="Every service, with prices"
        description="Hair, makeup, nails, lashes, facials, waxing, massage, spa and bridal, at your home, hotel, office or villa."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />
      <nav
        aria-label="Service categories"
        className="sticky top-[var(--header-height)] z-40 border-b border-line bg-white"
      >
        <ul className="no-scrollbar container flex gap-7 overflow-x-auto py-4">
          {serviceCategories.map((category) => (
            <li key={category}>
              <a href={`#${categoryAnchor(category)}`} className="whitespace-nowrap font-semibold transition-colors hover:text-polish">
                {category}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="section-y container">
        <ServiceMenu />
      </div>
      <FinalCTA />
    </main>
  );
}
