import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { createWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type WhatsAppButtonProps = {
  message: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "white" | "outline-white";
};

export function WhatsAppButton({
  message,
  children,
  className,
  variant = "primary",
}: WhatsAppButtonProps) {
  return (
    <Link
      href={createWhatsAppLink(message)}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-pill px-5 py-3 text-sm font-bold transition",
        variant === "primary" && "bg-brand-blue text-white shadow-glow hover:bg-brand-dark",
        variant === "secondary" &&
          "border border-brand-border bg-white text-brand-text shadow-sm hover:border-brand-blue hover:text-brand-blue",
        variant === "white" && "bg-white text-brand-blue shadow-soft hover:bg-brand-soft",
        variant === "outline-white" &&
          "border border-white/50 bg-transparent text-white backdrop-blur hover:bg-white/15",
        className,
      )}
    >
      <MessageCircle size={18} aria-hidden />
      {children}
    </Link>
  );
}
