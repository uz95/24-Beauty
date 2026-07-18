import Image from "next/image";
import { Heart, Headphones, ShieldCheck, Sparkles, WalletCards } from "lucide-react";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { bookingMessages } from "@/lib/whatsapp";

const trustPoints = [
  { label: "Verified Experts", icon: ShieldCheck },
  { label: "Licensed Professionals", icon: Sparkles },
  { label: "Secure Payments", icon: WalletCards },
  { label: "24/7 Support", icon: Headphones },
  { label: "Satisfaction Commitment", icon: Heart },
];

export function FinalCTA() {
  return (
    <section className="blue-gradient overflow-hidden text-white">
      <div className="container grid gap-8 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-0">
        <div className="py-8">
          <h2 className="heading-serif text-balance text-5xl font-semibold leading-tight">
            Beauty Without
            <br />
            Leaving Home
          </h2>
          <p className="mt-4 max-w-lg text-base leading-7 text-white/78">
            Book now and experience premium beauty services wherever you are in the UAE.
          </p>
          <WhatsAppButton
            message={bookingMessages.general}
            variant="white"
            className="mt-7"
          >
            Book Your Appointment
          </WhatsAppButton>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {trustPoints.map(({ label, icon: Icon }) => (
              <div key={label} className="flex items-center gap-3 text-sm font-semibold text-white/82 lg:block">
                <Icon size={22} className="lg:mb-2" aria-hidden />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative hidden min-h-[330px] lg:block">
          <Image
            src="/images/service-bridal.jpg"
            alt="Professional beauty client after a home appointment"
            fill
            sizes="42vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-blue via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
}
