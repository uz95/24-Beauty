import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({ title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <h2 className="text-[clamp(2.2rem,4.4vw,3.7rem)]">{title}</h2>
      {description ? <p className="mt-4 max-w-[56ch] text-lg text-mute">{description}</p> : null}
    </div>
  );
}
