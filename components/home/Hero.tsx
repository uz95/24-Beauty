import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { BookingBar } from "@/components/booking/BookingBar";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { VideoModalButton } from "@/components/home/VideoModalButton";
import { bookingMessages } from "@/lib/whatsapp";

export function Hero() {
  return (
    <>
      <section className="relative min-h-[760px] overflow-hidden bg-slate-950 pt-[var(--header-height)] text-white">
        <Image
          src="/images/hero-beauty-service.jpg"
          alt="Female beauty professional providing a luxury home salon service in a UAE setting"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/34 md:bg-black/0" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/62 to-black/22 md:from-black/86 md:via-black/50 md:to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/36 via-transparent to-black/58 md:from-black/12 md:to-black/48" />
        <div className="container relative z-10 flex min-h-[680px] items-center py-20">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.24em] text-white/82">
              Luxury Beauty. Anywhere.
            </p>
            <h1 className="heading-serif text-balance text-5xl font-semibold leading-[0.98] md:text-7xl lg:text-8xl">
              Luxury Beauty,
              <br />
              Delivered Anywhere.
              <br />
              <span className="text-brand-blue">24/7.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/82 md:text-lg">
              Book verified hair, makeup, nails, lashes, massage and spa professionals across the UAE.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton message={bookingMessages.general}>Book Now</WhatsAppButton>
              <VideoModalButton />
            </div>
            <p className="mt-6 inline-flex items-center gap-2 rounded-pill border border-white/18 bg-white/10 px-4 py-2 text-sm text-white/80 backdrop-blur">
              <ShieldCheck size={17} aria-hidden />
              Professional female beauty experts at your home, hotel, office or villa.
            </p>
          </div>
        </div>
      </section>
      <BookingBar />
    </>
  );
}
