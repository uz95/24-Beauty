import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeServices } from "@/data/services";
import { ServiceCard } from "@/components/services/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ServicesSection() {
  return (
    <section className="section-y bg-white">
      <div className="container">
        <SectionHeading eyebrow="Our Services" title="Professional Beauty At Your Doorstep" />
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {homeServices.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.03}>
              <ServiceCard service={service} compact />
            </Reveal>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-pill border border-brand-border px-5 py-3 text-sm font-bold text-brand-text transition hover:border-brand-blue hover:text-brand-blue"
          >
            View All Services
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
