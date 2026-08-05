import Image from "next/image";
import { CheckCircle2, MessageCircle, Navigation, ShieldCheck } from "lucide-react";

const features = [
  { label: "Live tracking", icon: Navigation, soon: true },
  { label: "Real-time chat", icon: MessageCircle, soon: true },
  { label: "Secure payments", icon: ShieldCheck, soon: true },
  { label: "Verified experts", icon: CheckCircle2, soon: false },
];

export function AppPromo() {
  return (
    <section className="bg-white pb-16">
      <div className="container grid gap-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-card border border-brand-border bg-brand-soft p-6 shadow-soft md:p-8">
          <div className="grid gap-8 md:grid-cols-[0.95fr_1fr] md:items-center">
            <div className="relative min-h-[320px]">
              <div className="absolute left-6 top-3 h-[300px] w-[150px] rotate-[-7deg] rounded-[32px] border-[8px] border-slate-950 bg-white shadow-card">
                <div className="relative h-full overflow-hidden rounded-[23px] bg-white">
                  <Image
                    src="/images/hair-color.jpg"
                    alt="HomeSalon24 map app preview placeholder"
                    fill
                    sizes="150px"
                    className="object-cover opacity-70"
                  />
                  <div className="absolute inset-x-3 top-4 rounded-2xl bg-white/92 p-3 text-xs font-bold text-brand-text shadow-soft">
                    Dubai Marina
                  </div>
                  <div className="absolute bottom-4 left-3 right-3 rounded-2xl bg-brand-blue p-3 text-xs font-bold text-white">
                    Expert nearby
                  </div>
                </div>
              </div>
              <div className="absolute left-32 top-20 h-[260px] w-[132px] rotate-[8deg] rounded-[30px] border-[8px] border-slate-950 bg-white shadow-card">
                <div className="relative h-full overflow-hidden rounded-[21px]">
                  <Image
                    src="/images/service-makeup.jpg"
                    alt="HomeSalon24 expert profile app preview placeholder"
                    fill
                    sizes="132px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <div>
              <p className="text-sm font-bold text-brand-blue">HomeSalon24 Map</p>
              <h2 className="heading-serif mt-3 text-4xl font-semibold leading-tight text-brand-text">
                Real People. Real Time.
                <br />
                Real Beauty.
              </h2>
              <div className="mt-5 grid gap-3">
                {features.map(({ label, icon: Icon, soon }) => (
                  <div key={label} className="flex items-center gap-3 text-sm font-semibold text-brand-muted">
                    <Icon size={18} className="text-brand-blue" aria-hidden />
                    <span>{label}</span>
                    {soon ? (
                      <span className="rounded-pill bg-white px-2 py-1 text-[11px] font-bold text-brand-blue">
                        Coming Soon
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-xl bg-slate-950 px-4 py-3 text-xs font-bold text-white">
                  App Store - Coming Soon
                </span>
                <span className="rounded-xl bg-slate-950 px-4 py-3 text-xs font-bold text-white">
                  Google Play - Coming Soon
                </span>
              </div>
            </div>
          </div>
        </div>
        <TestimonialsSection />
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <div className="rounded-card border border-brand-border bg-white p-6 shadow-soft md:p-8">
      <div className="flex items-center justify-between gap-4">
        <h2 className="heading-serif text-3xl font-semibold text-brand-text">What Our Clients Say</h2>
        <span className="rounded-pill bg-brand-soft px-4 py-2 text-xs font-bold text-brand-blue">
          Review placeholder
        </span>
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-[0.9fr_1fr]">
        <div className="relative min-h-[260px] overflow-hidden rounded-[20px]">
          <Image
            src="/images/service-makeup.jpg"
            alt="Video testimonial placeholder showing a beauty client"
            fill
            sizes="(min-width: 1024px) 260px, 90vw"
            className="object-cover"
          />
          <div className="absolute inset-0 grid place-items-center bg-black/18">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand-blue shadow-card">
              ▶
            </span>
          </div>
        </div>
        <div>
          <div className="text-brand-gold" aria-label="Five star visual placeholder">
            ★★★★★
          </div>
          <p className="mt-4 text-sm leading-7 text-brand-muted">
            Approved customer testimonial pending. Add a verified review from an
            approved source before publishing this section.
          </p>
          <p className="mt-5 font-bold text-brand-text">Verified client</p>
          <p className="text-sm text-brand-muted">Dubai Marina</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="relative h-24 overflow-hidden rounded-2xl">
              <Image src="/images/manicure.jpg" alt="Lifestyle nail service preview" fill sizes="130px" className="object-cover" />
            </div>
            <div className="relative h-24 overflow-hidden rounded-2xl">
              <Image src="/images/service-bridal.jpg" alt="Lifestyle bridal beauty preview" fill sizes="130px" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
