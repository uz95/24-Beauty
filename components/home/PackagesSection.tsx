import { Bot } from "lucide-react";
import { packages } from "@/data/packages";
import { PackageCard } from "@/components/home/PackageCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { bookingMessages } from "@/lib/whatsapp";

export function PackagesSection() {
  return (
    <section className="section-y border-y border-brand-border bg-brand-soft">
      <div className="container">
        <SectionHeading
          eyebrow="Packages"
          title="For regulars, brides and busy weeks"
          description="If you book often or have a big day coming up, these bundles usually work out better than booking one-off."
          align="center"
        />
        <div className="mt-10 grid items-stretch gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div className="grid gap-5 sm:grid-cols-2">
            {packages.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.06}>
                <PackageCard item={item} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="navy-gradient-deep flex h-full min-h-[420px] flex-col justify-between rounded-card p-6 text-white shadow-glow">
              <div>
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/15">
                  <Bot size={30} aria-hidden />
                </span>
                <p className="mt-6 text-sm font-bold text-white/70">Not sure what to choose?</p>
                <h3 className="heading-serif mt-2 text-3xl font-semibold leading-tight">
                  Our beauty assistant can help you.
                </h3>
                <p className="mt-3 text-sm font-light leading-6 text-white/75">
                  WhatsApp the booking team and they will help match the service or package to your
                  plans.
                </p>
              </div>
              <WhatsAppButton message={bookingMessages.assistant} variant="white" className="mt-8">
                Chat Now
              </WhatsAppButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
