import { steps } from "@/data/how-it-works";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HowItWorksTimeline({ expanded = false }: { expanded?: boolean }) {
  return (
    <section className="section-y bg-white">
      <div className="container">
        <SectionHeading
          eyebrow="How It Works"
          title={expanded ? "A clear, concierge-style home beauty process" : "Beauty in 7 Simple Steps"}
          description={
            expanded
              ? "From WhatsApp booking to expert matching and appointment support, every step is designed for convenience and clarity."
              : undefined
          }
        />
        <div className="relative mt-12">
          <div className="absolute left-6 top-0 h-full w-px bg-brand-border md:left-0 md:top-10 md:h-px md:w-full" />
          <div className="relative grid gap-7 md:grid-cols-7 md:gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const comingSoon = step.description.toLowerCase().includes("coming soon");
              return (
                <article key={step.title} className="relative flex gap-4 md:block md:text-center">
                  <div className="relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand-border bg-white text-brand-blue shadow-soft md:mx-auto">
                    <Icon size={21} aria-hidden />
                  </div>
                  <div className="pt-1 md:pt-5">
                    <p className="text-sm font-black text-brand-blue">{String(index + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1 font-bold text-brand-text">{step.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-brand-muted">{step.description.replace(" Coming soon.", "")}</p>
                    {comingSoon ? (
                      <span className="mt-2 inline-flex rounded-pill bg-brand-soft px-3 py-1 text-xs font-bold text-brand-blue">
                        Coming soon
                      </span>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
