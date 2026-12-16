import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { serviceCatalog } from "@/data/services";
import { slugify } from "@/lib/utils";

const photos: Record<string, { src: string; alt: string; position?: string }> = {
  Hair: { src: "/images/service-hair-styling.jpg", alt: "Long copper waves after colour and styling" },
  Bridal: { src: "/images/bridal-veil.jpg", alt: "Bride with her veil being fixed in place" },
  Makeup: { src: "/images/service-makeup-glam.jpg", alt: "Evening makeup with sculpted dark hair" },
  Nails: { src: "/images/gel-nails.jpg", alt: "Deep red marbled gel nails" },
  Lashes: { src: "/images/service-lashes-closeup.jpg", alt: "Close view of volume lash extensions" },
  "Waxing & Threading": { src: "/images/waxing-legs.jpg", alt: "Smooth legs during a body care appointment" },
  Facial: { src: "/images/service-facial-home.png", alt: "Facial treatment at home beside a city window", position: "38% 50%" },
  Massage: { src: "/images/facial-massage.jpg", alt: "Client resting during a massage" },
  Spa: { src: "/images/gallery-spa-stones.jpg", alt: "Hot stones placed along the back" },
};

export const serviceCategories = Array.from(new Set(serviceCatalog.map((item) => item.category)));
export const categoryAnchor = (category: string) =>
  category.startsWith("Waxing") ? "waxing" : slugify(category);

/** The full list, one photograph per category, every line bookable. */
export function ServiceMenu() {
  return (
    <div className="grid gap-[clamp(72px,9vw,128px)]">
      {serviceCategories.map((category) => {
        const photo = photos[category];
        return (
          <section
            key={category}
            id={categoryAnchor(category)}
            className="grid scroll-mt-40 gap-8 lg:grid-cols-[minmax(280px,32%)_1fr] lg:gap-16"
          >
            <div>
              <div className="lg:sticky lg:top-[calc(var(--header-height)+92px)]">
                <Reveal className="relative aspect-[16/10] overflow-hidden rounded-photo bg-powder lg:aspect-[4/5]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 32vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: photo.position ?? "50% 25%" }}
                  />
                </Reveal>
              </div>
            </div>
            <div>
              <h2 className="text-[clamp(2.4rem,4.8vw,4.2rem)]">{category}</h2>
              <ul className="mt-6 border-t border-line">
                {serviceCatalog
                  .filter((item) => item.category === category)
                  .map((item) => (
                    <li key={item.id} className="border-b border-line">
                      <Link
                        href={`/book?service=${encodeURIComponent(item.name)}`}
                        className="group grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[1fr_auto]"
                      >
                        <h3 className="text-[1.65rem] transition-colors group-hover:text-polish">{item.name}</h3>
                        <p className="order-3 font-semibold sm:order-none sm:row-span-2 sm:pt-1 sm:text-right">
                          {item.price}
                          <span className="ml-4 text-polish underline underline-offset-4 sm:ml-0 sm:block">Book</span>
                        </p>
                        <div className="max-w-[58ch] text-mute">
                          <p>{item.description}</p>
                          {item.benefits ? (
                            <ul className="mt-3 grid list-disc gap-x-8 gap-y-1 pl-5 marker:text-polish sm:grid-cols-2">
                              {item.benefits.map((benefit) => (
                                <li key={benefit}>{benefit}</li>
                              ))}
                            </ul>
                          ) : null}
                          {item.priceNote ? <p className="mt-3">{item.priceNote}</p> : null}
                        </div>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </section>
        );
      })}
    </div>
  );
}
