import { Skyline, Stars } from "@/components/sky/Skyline";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { skyVars } from "@/lib/day";

type PageHeroProps = {
  title: string;
  description: string;
  /** Hour of the day (0 to 24) that colours this page's sky. */
  hour?: number;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  children?: React.ReactNode;
};

/** Each page opens under its own hour of the same sky. */
export function PageHero({ title, description, hour = 9, breadcrumbs, children }: PageHeroProps) {
  return (
    <section
      className="sky relative isolate overflow-hidden pt-[calc(var(--header-height)+36px)]"
      style={skyVars(hour * 60) as React.CSSProperties}
    >
      <Stars />
      <div className="orb -z-10" aria-hidden />
      <div className="container">
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}
        <h1 className="max-w-[17ch] text-[clamp(2.6rem,6.4vw,5.6rem)]">{title}</h1>
        <p className="mt-5 max-w-[54ch] text-lg md:text-xl">{description}</p>
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
      <Skyline className="-mb-px mt-6 h-[clamp(96px,13vw,180px)]" />
    </section>
  );
}
