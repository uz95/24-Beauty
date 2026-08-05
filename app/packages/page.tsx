import type { Metadata } from "next";
import { Check } from "lucide-react";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { PackageCard } from "@/components/home/PackageCard";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StructuredData } from "@/components/seo/StructuredData";
import { packages } from "@/data/packages";
import { bookingMessages } from "@/lib/whatsapp";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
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
        eyebrow="Packages"
        title="Beauty packages built for busy UAE lifestyles"
        description="Choose monthly beauty care, bridal event support or VIP home salon coordination. Final package inclusions are confirmed through WhatsApp."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Packages" },
        ]}
      >
        <WhatsAppButton message={bookingMessages.assistant}>Chat Now</WhatsAppButton>
      </PageHero>
      <section className="section-y bg-brand-soft">
        <div className="container">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {packages.map((item) => (
              <PackageCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="container">
          <SectionHeading
            title="Package comparison"
            description="Use this as a planning guide. The booking team will confirm exact inclusions, available experts and timing."
          />
          <div className="mt-8 overflow-x-auto rounded-card border border-brand-border bg-white shadow-soft">
            <table className="min-w-[760px] w-full text-left text-sm">
              <thead className="bg-brand-soft text-brand-text">
                <tr>
                  <th className="p-4">Package</th>
                  <th className="p-4">Starting price</th>
                  <th className="p-4">Best for</th>
                  <th className="p-4">Priority booking</th>
                  <th className="p-4">WhatsApp booking</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {packages.map((item) => (
                  <tr key={item.id}>
                    <td className="p-4 font-bold text-brand-text">{item.name}</td>
                    <td className="p-4 text-brand-muted">{item.price}</td>
                    <td className="p-4 text-brand-muted">{item.description}</td>
                    <td className="p-4">
                      <Check className="text-brand-blue" size={19} aria-label="Included" />
                    </td>
                    <td className="p-4">
                      <WhatsAppButton message={bookingMessages.package(item.name)} className="px-4 py-2">
                        Choose
                      </WhatsAppButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section-y bg-brand-soft" id="faq">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading title="Package FAQ" description="Short answers before you book." />
          <FAQAccordion items={packageFaqs} />
        </div>
      </section>
    </main>
  );
}
