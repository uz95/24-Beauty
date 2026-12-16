import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/data/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={`/book?service=${encodeURIComponent(service.name)}`} className="group block">
      <span className="relative block aspect-[4/5] overflow-hidden rounded-photo bg-powder">
        <Image
          src={service.image}
          alt={service.alt}
          fill
          sizes="(min-width: 1024px) 290px, 45vw"
          className="object-cover"
        />
      </span>
      <span className="mt-3 block font-display text-[1.7rem] font-[640] leading-tight tracking-[-0.015em] transition-colors group-hover:text-polish">
        {service.name}
      </span>
      <span className="block text-mute">{service.price}</span>
    </Link>
  );
}
