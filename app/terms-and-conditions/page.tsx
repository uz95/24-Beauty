import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { StructuredData } from "@/components/seo/StructuredData";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = createPageMetadata({
  title: "Terms and Conditions | HomeSalon24",
  description:
    "Read the HomeSalon24 terms and conditions for home beauty service booking, availability, pricing, cancellation and customer responsibilities.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <main>
      <StructuredData
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Terms and Conditions", url: `${siteConfig.url}/terms-and-conditions` },
        ])}
      />
      <PageHero
        compact
        eyebrow="Terms"
        title="Terms and Conditions"
        description="These terms are a practical starting point for home beauty bookings and should be reviewed by legal counsel before publishing."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms and Conditions" },
        ]}
      />
      <section className="section-y bg-white">
        <div className="container max-w-4xl space-y-8 text-brand-muted">
          {[
            {
              title: "Bookings",
              text: "Appointments are requested through WhatsApp or phone. A booking is confirmed only when the HomeSalon24 team confirms service, location, timing and availability.",
            },
            {
              title: "Availability",
              text: "HomeSalon24 promotes 24/7 service access. Same-day, late-night and emergency appointments remain subject to expert availability and location access.",
            },
            {
              title: "Pricing",
              text: "Prices shown on the website are starting prices where available. Final pricing, package details and any additional charges should be confirmed before the appointment.",
            },
            {
              title: "Customer responsibilities",
              text: "Customers should provide accurate location details, contact information, access instructions and any relevant service requirements before the appointment.",
            },
            {
              title: "Cancellations",
              text: "Cancellation and rescheduling terms should be confirmed by the booking team at the time of booking.",
            },
            {
              title: "Payments",
              text: "Payment methods and timing are confirmed by the booking team. App payment functionality should be treated as coming soon unless connected.",
            },
          ].map((section) => (
            <article key={section.title} id={section.title === "Cancellations" ? "cancellations" : undefined}>
              <h2 className="heading-serif text-3xl font-semibold text-brand-text">{section.title}</h2>
              <p className="mt-3 leading-8">{section.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
