import Image from "next/image";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  image?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  children?: React.ReactNode;
  compact?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  description,
  image = "/images/hero-beauty-service.jpg",
  breadcrumbs,
  children,
  compact = false,
}: PageHeroProps) {
  return (
    <section className={cn("relative overflow-hidden bg-brand-soft pt-28", compact ? "pb-16" : "pb-24")}>
      <div className="absolute inset-0 opacity-70">
        <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/88 to-white/35" />
      </div>
      <div className="container relative">
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}
        {eyebrow ? (
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand-blue">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="heading-serif max-w-4xl text-balance text-5xl font-semibold leading-tight text-brand-text md:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-brand-muted">{description}</p>
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}
