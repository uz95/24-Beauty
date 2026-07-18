import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { StructuredData } from "@/components/seo/StructuredData";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy | 24Beauty",
  description:
    "Read the 24Beauty privacy policy for home beauty service enquiries, WhatsApp booking, contact details and customer support.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <main>
      <StructuredData
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Privacy Policy", url: `${siteConfig.url}/privacy-policy` },
        ])}
      />
      <PageHero
        compact
        eyebrow="Privacy"
        title="Privacy Policy"
        description="This page explains how 24Beauty booking enquiries and customer information should be handled. Review with legal counsel before publishing."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />
      <section className="section-y bg-white">
        <div className="container max-w-4xl space-y-8 text-brand-muted">
          {[
            {
              title: "Information we collect",
              text: "When you contact 24Beauty, you may provide your name, phone number, location, selected service, preferred date and time, and appointment notes.",
            },
            {
              title: "How information is used",
              text: "Information is used to respond to booking enquiries, coordinate appointments, confirm availability, provide customer support and improve service planning.",
            },
            {
              title: "WhatsApp communication",
              text: "WhatsApp is the primary booking channel. Messages sent through WhatsApp are subject to WhatsApp’s own privacy practices.",
            },
            {
              title: "Data sharing",
              text: "Appointment details may be shared with relevant beauty professionals only as needed to coordinate and deliver the requested service.",
            },
            {
              title: "Retention and updates",
              text: "Customer enquiry details should be retained only for legitimate business purposes and updated or removed on reasonable request, subject to applicable law.",
            },
            {
              title: "Contact",
              text: "For privacy questions, contact 24Beauty through WhatsApp or by phone at +971 52 203 1830.",
            },
          ].map((section) => (
            <article key={section.title}>
              <h2 className="heading-serif text-3xl font-semibold text-brand-text">{section.title}</h2>
              <p className="mt-3 leading-8">{section.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
