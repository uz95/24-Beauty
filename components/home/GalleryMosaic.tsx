import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const photos = [
  {
    src: "/images/service-bridal.jpg",
    alt: "Classic hollywood waves styled for an evening event",
    label: "Hollywood waves",
    tall: true,
  },
  {
    src: "/images/gallery-nails.jpg",
    alt: "Neutral manicure finished at a home appointment",
    label: "Manicure",
    tall: false,
  },
  {
    src: "/images/gallery-hotel-glam.jpg",
    alt: "Sleek blowout finished in a hotel suite",
    label: "Hotel blowout",
    tall: true,
  },
  {
    src: "/images/gallery-spa-stones.jpg",
    alt: "Hot stone treatment during a home spa session",
    label: "Home spa",
    tall: false,
  },
  {
    src: "/images/bridal-makeup.jpg",
    alt: "Bridal makeup completed on the wedding morning",
    label: "Bridal glam",
    tall: true,
  },
  {
    src: "/images/gallery-waves.jpg",
    alt: "Natural soft waves after a styling session",
    label: "Soft waves",
    tall: false,
  },
  {
    src: "/images/gallery-updo.jpg",
    alt: "Voluminous half-up style for a special occasion",
    label: "Occasion hair",
    tall: true,
  },
  {
    src: "/images/keratin-treatment.jpg",
    alt: "Glossy finish after a smoothing treatment",
    label: "Keratin gloss",
    tall: false,
  },
];

export function GalleryMosaic() {
  return (
    <section className="section-y bg-white">
      <div className="container">
        <SectionHeading
          eyebrow="Our Work"
          title="A look through recent appointments"
          description="Hair, nails, bridal mornings and quiet home spa evenings — a few favourites from the last few months."
          align="center"
        />
        <div className="mt-10 columns-2 gap-4 md:columns-4 [&>*]:mb-4">
          {photos.map((photo, index) => (
            <Reveal key={photo.src} delay={(index % 4) * 0.06}>
              <figure
                className={cn(
                  "group relative overflow-hidden rounded-card border border-brand-border shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-card",
                  photo.tall ? "aspect-[3/4]" : "aspect-square",
                )}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.06]"
                />
                <span
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy/55 via-transparent to-transparent opacity-80 transition group-hover:opacity-100"
                  aria-hidden
                />
                <figcaption className="absolute bottom-3 left-3.5 text-sm font-semibold text-white drop-shadow">
                  {photo.label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center">
          <Link
            href="/book"
            className="inline-flex items-center gap-2 rounded-pill border border-brand-border px-6 py-3 text-sm font-bold text-brand-text transition hover:border-brand-blue hover:text-brand-blue"
          >
            Book something similar
          </Link>
        </p>
      </div>
    </section>
  );
}
