import { CalendarCheck, CreditCard, HomeIcon } from "lucide-react";
import { steps as detailedSteps } from "@/data/how-it-works";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    icon: CalendarCheck,
    title: "Choose your service",
    text: "Pick a treatment, your area and a time that suits you — we're available around the clock, every day.",
  },
  {
    icon: CreditCard,
    title: "Reserve with a deposit",
    text: "Confirm your slot with a small AED 100 deposit — paid securely online. The rest is settled after your service.",
    badges: ["VISA", "Mastercard", " Pay", "Ziina"],
  },
  {
    icon: HomeIcon,
    title: "Relax — we come to you",
    text: "A licensed professional arrives with a full sanitised kit at your home, hotel, office or villa.",
  },
];

export function HowItWorksTimeline({ expanded = false }: { expanded?: boolean }) {
  if (expanded) {
    return (
      <section className="section-y bg-white">
        <div className="container">
          <SectionHeading eyebrow="How It Works" title="Every step of your appointment" align="center" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {detailedSteps.map(({ icon: Icon, title, description }, index) => (
              <Reveal key={title} delay={index * 0.05}>
                <div className="h-full rounded-card border border-brand-border bg-white p-6 text-center shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-card">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D6E2FF] bg-brand-soft text-brand-blue">
                    <Icon size={20} aria-hidden />
                  </span>
                  <p className="heading-serif mt-3 text-lg font-semibold text-brand-text">
                    <span className="mr-1.5 text-brand-gold">{index + 1}.</span>
                    {title}
                  </p>
                  <p className="mt-2 text-sm font-light leading-6 text-brand-muted">{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-y bg-white">
      <div className="container">
        <SectionHeading eyebrow="How It Works" title="Booked in three simple steps" align="center" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text, badges }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <div className="h-full rounded-card border border-brand-border bg-white p-8 text-center shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-card">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#D6E2FF] bg-brand-soft text-brand-blue">
                  <Icon size={22} aria-hidden />
                </span>
                <p className="heading-serif mt-4 text-xl font-semibold text-brand-text">
                  <span className="mr-2 text-brand-gold">{index + 1}.</span>
                  {title}
                </p>
                <p className="mt-2.5 text-sm font-light leading-6 text-brand-muted">{text}</p>
                {badges ? (
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {badges.map((badge) => (
                      <span
                        key={badge}
                        className="rounded-md border border-brand-border bg-brand-soft px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#44507A]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
