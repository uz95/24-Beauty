import Link from "next/link";
import { Camera, CircleUserRound, MessageCircle, Music2, Phone } from "lucide-react";
import { footerLinks } from "@/data/navigation";
import { bookingMessages, createWhatsAppLink, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-brand-border bg-white">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.2fr_2fr_1fr]">
        <div>
          <Link href="/" className="heading-serif text-3xl font-semibold text-brand-text">
            24BEAUTY
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-7 text-brand-muted">
            UAE’s 24/7 home beauty service for salon-grade hair, makeup, nails,
            lashes, massage, facial, spa and bridal appointments.
          </p>
          <div className="mt-5 flex gap-3">
            {[
              { icon: Camera, label: "Instagram" },
              { icon: Music2, label: "TikTok" },
              { icon: CircleUserRound, label: "Facebook" },
            ].map(({ icon: Icon, label }) => (
              <span
                key={label}
                aria-label={`${label} pending`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border text-brand-muted"
              >
                <Icon size={18} aria-hidden />
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          <FooterColumn title="Company" links={footerLinks.company} />
          <FooterColumn title="Services" links={footerLinks.services} />
          <FooterColumn title="Support" links={footerLinks.support} />
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-brand-text">Contact</h2>
          <div className="mt-4 grid gap-3 text-sm text-brand-muted">
            <a href="tel:+971522031830" className="flex items-center gap-2 hover:text-brand-blue">
              <Phone size={16} aria-hidden />
              {WHATSAPP_DISPLAY}
            </a>
            <a
              href={createWhatsAppLink(bookingMessages.general)}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-brand-blue"
            >
              <MessageCircle size={16} aria-hidden />
              WhatsApp booking
            </a>
            <span>UAE-wide service</span>
            <span>Available 24/7</span>
          </div>
          <div className="mt-5 grid gap-2">
            <span className="rounded-xl border border-brand-border px-4 py-3 text-center text-xs font-bold text-brand-muted">
              App Store - Coming Soon
            </span>
            <span className="rounded-xl border border-brand-border px-4 py-3 text-center text-xs font-bold text-brand-muted">
              Google Play - Coming Soon
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-brand-border py-5">
        <div className="container flex flex-col gap-2 text-sm text-brand-muted md:flex-row md:items-center md:justify-between">
          <span>© 2026 24Beauty. All rights reserved.</span>
          <span>Designed for premium UAE home beauty booking.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: Array<{ label: string; href: string }>;
}) {
  return (
    <div>
      <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-brand-text">{title}</h2>
      <ul className="mt-4 grid gap-3 text-sm text-brand-muted">
        {links.map((link) => (
          <li key={`${title}-${link.href}`}>
            <Link href={link.href} className="hover:text-brand-blue">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
