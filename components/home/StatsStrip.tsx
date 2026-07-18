import { CalendarCheck, Clock, Globe2, Sparkles, Users } from "lucide-react";

const stats = [
  { value: "Since 2021", label: "Serving Clients", icon: CalendarCheck },
  { value: "150+", label: "Beauty Experts", icon: Users },
  { value: "25", label: "Nationalities", icon: Sparkles },
  { value: "24/7", label: "Availability", icon: Clock },
  { value: "7", label: "UAE Emirates", icon: Globe2 },
];

export function StatsStrip() {
  return (
    <section className="bg-white py-8">
      <div className="container rounded-[24px] border border-brand-border bg-brand-soft px-5 py-7 shadow-soft">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {stats.map(({ value, label, icon: Icon }) => (
            <div key={label} className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-brand-blue">
                <Icon size={22} aria-hidden />
              </span>
              <div>
                <p className="text-2xl font-black leading-tight text-brand-blue">{value}</p>
                <p className="text-sm font-semibold text-brand-muted">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
