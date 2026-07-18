import { CheckCircle2, Home, ShieldCheck, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const safetyItems = [
  {
    title: "Fresh & Sanitized Tools",
    description: "Tools are cleaned and prepared according to the service requirements.",
    icon: ShieldCheck,
  },
  {
    title: "Single-Use Items",
    description: "Disposable items are used where applicable.",
    icon: CheckCircle2,
  },
  {
    title: "Professional Setup",
    description: "Beauty experts arrive prepared for the booked service.",
    icon: Sparkles,
  },
  {
    title: "Home & Hotel Ready",
    description: "Professional service setup at your location.",
    icon: Home,
  },
];

export function HygieneSafetySection() {
  return (
    <section className="section-y bg-white">
      <div className="container">
        <SectionHeading
          eyebrow="Appointment Standards"
          title="Hygiene & Safety at Every Appointment"
          description="Every booking is prepared around the selected service, location and required setup."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {safetyItems.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="rounded-card border border-brand-border bg-white p-6 shadow-soft"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand-blue">
                <Icon size={22} aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-bold text-brand-text">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-brand-muted">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
