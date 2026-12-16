import type { Metadata } from "next";
import { FinalCTA } from "@/components/home/FinalCTA";
import { PackagesSection } from "@/components/home/PackagesSection";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StructuredData } from "@/components/seo/StructuredData";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
import { packages } from "@/data/packages";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

const packageFaqs = [
  {
    question: "How do I choose the right package?",
    answer:
      "Send your preferred services, location and schedule on WhatsApp. The HomeSalon24 booking team will recommend the most suitable package.",
  },
  {
    question: "Are package prices final?",
    answer:
      "Package prices are shown as starting prices. Final details, inclusions and availability should be confirmed with the booking team before payment.",
  },
  {
    question: "Can I book a package for a hotel or villa?",
    answer:
      "Yes. You can request package appointments for homes, hotels, offices and villas across the UAE, subject to expert availability.",
  },
  {
    question: "Is the Bridal Package available for events?",
    answer:
      "Yes. Bridal and event beauty services can be requested for weddings, engagements and private occasions.",
  },
];

export const metadata: Metadata = createPageMetadata({
  title: "Beauty Packages UAE | Bridal, VIP and Monthly Membership | HomeSalon24",
  description:
    "Compare HomeSalon24 home beauty packages, including monthly membership, bridal, VIP and Gold packages with WhatsApp booking across the UAE.",
  path: "/packages",
});

export default function PackagesPage() {
  return (
    <main>
      <StructuredData
        data={[
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Packages", url: `${siteConfig.url}/packages` },
          ]),
          faqSchema(packageFaqs),
        ]}
      />
      <PageHero
        hour={6.4}
        title="Packages for brides and regulars"
        description="Monthly care, a full bridal morning, or VIP coordination. Prices are starting prices, and we confirm what's included with you."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Packages" }]}
      />
      <PackagesSection heading={false} />
      <section className="section-y bg-powder">
        <div className="container">
          <SectionHeading title="Side by side" />
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b-2 border-ink">
                  <th className="py-4 pr-6">Package</th>
                  <th className="py-4 pr-6">Good for</th>
                  <th className="py-4">Starting price</th>
                </tr>
              </thead>
              <tbody>
                {packages.map((item) => (
                  <tr key={item.id} className="border-b border-ink/15 align-baseline">
                    <th scope="row" className="py-5 pr-6 font-display text-[1.6rem] font-[640] leading-tight">
                      {item.name}
                    </th>
                    <td className="max-w-[42ch] py-5 pr-6 text-mute">{item.description}</td>
                    <td className="whitespace-nowrap py-5 font-semibold">{item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section-y" id="faq">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading title="Package questions" />
          <FAQAccordion items={packageFaqs} />
        </div>
      </section>
      <FinalCTA />
    </main>
  );
}
