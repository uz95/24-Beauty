import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { cities } from "@/data/cities";
import { footerLinks } from "@/data/navigation";
import { bookingMessages, createWhatsAppLink, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container grid gap-12 pb-14 pt-16 lg:grid-cols-[1.1fr_2fr]">
        <div>
          <a
            href={`tel:+${WHATSAPP_NUMBER}`}
            className="figures block text-[clamp(2rem,3.4vw,2.9rem)] leading-none tracking-[-0.02em] transition-colors hover:text-brass"
          >
            {WHATSAPP_DISPLAY}
          </a>
          <p className="mt-4 max-w-[36ch] text-white/75">
            Call or message at any hour. Home salon visits across Dubai, Abu Dhabi, Sharjah and the rest of the UAE.
          </p>
          <a
            href={createWhatsAppLink(bookingMessages.general)}
            target="_blank"
            rel="noreferrer"
            className="btn btn-whatsapp mt-6"
          >
            <MessageCircle size={20} aria-hidden />
            Book on WhatsApp
          </a>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 sm:gap-8">
          <FooterColumn title="Services" links={footerLinks.services} />
          <FooterColumn
            title="Cities"
            links={cities.map((city) => ({ label: city.name, href: `/home-salon/${city.slug}` }))}
          />
          <FooterColumn title="Company" links={footerLinks.company} />
          <FooterColumn title="Support" links={footerLinks.support} />
        </div>
      </div>
      <div className="container flex flex-col gap-2 border-t border-white/20 py-6 text-[0.95rem] text-white/75 md:flex-row md:justify-between">
        <span>© 2026 HomeSalon24</span>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: Array<{ label: string; href: string }> }) {
  return (
    <div>
      <h2 className="text-[1.35rem]">{title}</h2>
      <ul className="mt-4 grid gap-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-white/75 transition-colors hover:text-brass">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
