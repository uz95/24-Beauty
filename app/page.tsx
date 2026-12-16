import type { Metadata } from "next";
import { AreasSection } from "@/components/home/AreasSection";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Hero } from "@/components/home/Hero";
import { HowItWorksTimeline } from "@/components/home/HowItWorksTimeline";
import { PackagesSection } from "@/components/home/PackagesSection";
import { ResultsGallery } from "@/components/home/ResultsGallery";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TestimonialsRotator } from "@/components/home/TestimonialsRotator";
import { VideoExperience } from "@/components/home/VideoExperience";
import { StructuredData } from "@/components/seo/StructuredData";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = createPageMetadata({
  title: "HomeSalon24 | Luxury Home Beauty Services Across the UAE",
  description:
    "Book verified female hair, makeup, nails, lashes, facials, skincare, waxing, threading, massage, spa and bridal professionals at your home, hotel, office or villa across the UAE.",
});

export default function HomePage() {
  return (
    <main>
      <StructuredData data={breadcrumbSchema([{ name: "Home", url: siteConfig.url }])} />
      <Hero />
      <ServicesSection />
      <VideoExperience />
      <ResultsGallery />
      <HowItWorksTimeline />
      <PackagesSection />
      <TestimonialsRotator />
      <AreasSection />
      <FinalCTA />
    </main>
  );
}
