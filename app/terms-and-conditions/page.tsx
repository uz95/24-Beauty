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
        hour={13}
        title="Terms and Conditions"
        description="The terms that apply when you book a home beauty appointment."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms and Conditions" },
        ]}
      />
      <section className="section-y">
        <div className="container grid gap-12">
          {[
            {
              title: "Bookings",
              text: "Appointments can be booked online, on WhatsApp or by phone. An online booking is confirmed when payment is complete. Other bookings are confirmed when the HomeSalon24 team confirms service, location, timing and availability.",
            },
            {
              title: "Availability",
              text: "Bookings are open 24/7. Same-day, late-night and emergency appointments remain subject to expert availability and location access.",
            },
            {
              title: "Pricing",
              text: "Prices shown on the website are starting prices where available. Final pricing, package details and any additional charges are confirmed before the appointment.",
            },
            {
              title: "Customer responsibilities",
              text: "Please provide accurate location details, contact information, access instructions and any relevant service requirements before the appointment.",
            },
            {
              title: "Cancellations",
              text: "Cancellation is free up to 4 hours before your appointment. To cancel or change the time, contact the booking team on WhatsApp or by phone.",
            },
            {
              title: "Payments",
              text: "Online bookings are paid in full at the time of booking through Ziina, by card, Apple Pay or Google Pay. For bookings made on WhatsApp, the booking team confirms the payment method with you.",
            },
          ].map((section) => (
            <article key={section.title} className="grid gap-3 md:grid-cols-[1fr_1.6fr] md:gap-12" id={section.title === "Cancellations" ? "cancellations" : undefined}>
              <h2 className="text-[1.9rem]">{section.title}</h2>
              <p className="max-w-[64ch] text-lg text-mute">{section.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
