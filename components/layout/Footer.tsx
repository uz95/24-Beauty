import Link from "next/link";
import { Camera, CircleUserRound, MessageCircle, Music2, Phone } from "lucide-react";
import { footerLinks } from "@/data/navigation";
import { bookingMessages, createWhatsAppLink, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const payMethods = ["VISA", "MC", " Pay", "GPay", "Ziina"];

export function Footer() {
  return (
    <footer className="bg-[#040A22] text-[#93A1C4]">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.2fr_2fr_1fr]">
        <div>
          <Link href="/" className="heading-serif text-3xl font-semibold text-white">
            HOME<span className="text-brand-blue">SALON</span>24
          </Link>
          <p className="mt-4 max-w-xs text-sm font-light leading-7">
            UAE&rsquo;s 24/7 home beauty service for salon-grade hair, makeup, nails, lashes,
            massage, facial, spa and bridal appointments.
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
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#93A1C4] transition hover:border-brand-blue hover:text-white"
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
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-white">Book Anytime</h2>
          <div className="mt-4 grid gap-3 text-sm font-light">
            <a href="tel:+971522031830" className="flex items-center gap-2 transition hover:text-white">
              <Phone size={16} aria-hidden />
              {WHATSAPP_DISPLAY}
            </a>
            <a
              href={createWhatsAppLink(bookingMessages.general)}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 transition hover:text-white"
            >
              <MessageCircle size={16} aria-hidden />
              WhatsApp booking 24/7
            </a>
            <Link href="/book" className="transition hover:text-white">
              Book online with a secure deposit
            </Link>
            <span>Dubai · Abu Dhabi · Sharjah · UAE-wide</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {payMethods.map((method) => (
              <span
                key={method}
                className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#B9C6E8]"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="container flex flex-col gap-2 text-sm md:flex-row md:items-center md:justify-between">
          <span>© 2026 HomeSalon24. All rights reserved.</span>
          <span className="flex gap-4">
            <Link href="/privacy-policy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="transition hover:text-white">
              Terms &amp; Conditions
            </Link>
          </span>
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
      <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-white">{title}</h2>
      <ul className="mt-4 grid gap-3 text-sm font-light">
        {links.map((link) => (
          <li key={`${title}-${link.href}`}>
            <Link href={link.href} className="transition hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
