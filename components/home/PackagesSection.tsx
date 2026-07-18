import { Bot } from "lucide-react";
import { packages } from "@/data/packages";
import { PackageCard } from "@/components/home/PackageCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { bookingMessages } from "@/lib/whatsapp";

export function PackagesSection() {
  return (
    <section className="section-y bg-brand-soft">
      <div className="container">
        <SectionHeading eyebrow="Popular Packages" title="Beauty plans for every schedule" align="center" />
        <div className="mt-10 grid items-stretch gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div className="grid gap-5 sm:grid-cols-2">
            {packages.map((item) => (
              <PackageCard key={item.id} item={item} />
            ))}
          </div>
          <div className="blue-gradient flex min-h-[420px] flex-col justify-between rounded-card p-6 text-white shadow-glow">
            <div>
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/16">
                <Bot size={30} aria-hidden />
              </span>
              <p className="mt-6 text-sm font-bold text-white/72">Not sure what to choose?</p>
              <h3 className="heading-serif mt-2 text-3xl font-semibold leading-tight">
                Our beauty assistant can help you.
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/78">
                WhatsApp the booking team and they will help match the service or package to your plans.
              </p>
            </div>
            <WhatsAppButton
              message={bookingMessages.assistant}
              variant="white"
              className="mt-8"
            >
              Chat Now
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
