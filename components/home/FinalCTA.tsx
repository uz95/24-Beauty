import Image from "next/image";
import Link from "next/link";
import { Heart, Headphones, ShieldCheck, Sparkles, WalletCards } from "lucide-react";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { bookingMessages } from "@/lib/whatsapp";

const trustPoints = [
  { label: "Verified Experts", icon: ShieldCheck },
  { label: "Licensed Professionals", icon: Sparkles },
  { label: "Secure Deposits via Ziina", icon: WalletCards },
  { label: "24/7 Support", icon: Headphones },
  { label: "Satisfaction Commitment", icon: Heart },
];

export function FinalCTA() {
  return (
    <section className="navy-gradient-deep relative overflow-hidden text-white">
      <div className="orb h-[300px] w-[300px] bg-brand-blue opacity-30" style={{ top: "-90px", right: "10%" }} aria-hidden />
      <div className="container relative grid gap-8 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-0">
        <div className="py-8">
          <h2 className="heading-serif text-balance text-5xl font-semibold leading-tight">
            Beauty Without
            <br />
            Leaving Home
          </h2>
          <p className="mt-4 max-w-lg text-base font-light leading-7 text-white/75">
            Pick a time, pay a small deposit, and we&apos;ll be at your door — home, hotel, office
            or villa, anywhere in the UAE.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/book"
              className="btn-shimmer inline-flex min-h-12 items-center justify-center rounded-pill bg-white px-8 text-sm font-bold text-brand-dark shadow-lg transition hover:-translate-y-0.5"
            >
              Book Your Appointment
            </Link>
            <WhatsAppButton message={bookingMessages.general} variant="outline-white">
              WhatsApp us
            </WhatsAppButton>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {trustPoints.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center gap-3 text-sm font-semibold text-white/80 lg:block"
              >
                <Icon size={22} className="lg:mb-2" aria-hidden />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative hidden min-h-[330px] lg:block">
          <Image
            src="/images/service-bridal-prep.jpg"
            alt="Bride receiving professional beauty preparation at home"
            fill
            sizes="42vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy2 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
}
