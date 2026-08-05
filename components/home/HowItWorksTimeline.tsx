import { CalendarCheck, CreditCard, HomeIcon } from "lucide-react";
import { steps as detailedSteps } from "@/data/how-it-works";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    icon: CalendarCheck,
    title: "Tell us what and when",
    text: "Choose your treatment, your area and a time that works. Late night before an event? That's fine, we work around the clock.",
  },
  {
    icon: CreditCard,
    title: "Lock in your slot",
    text: "A small AED 100 deposit reserves your appointment. It comes straight off your final bill, and cancelling up to 4 hours before costs nothing.",
    badges: ["VISA", "Mastercard", " Pay", "Ziina"],
  },
  {
    icon: HomeIcon,
    title: "We handle the rest",
    text: "Your stylist arrives with a fresh, sanitised kit and salon products. You don't need to prepare a thing.",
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
        <SectionHeading eyebrow="How It Works" title="Booking takes about a minute" align="center" />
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
