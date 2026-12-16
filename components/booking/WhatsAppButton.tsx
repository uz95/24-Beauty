import { MessageCircle } from "lucide-react";
import { createWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type WhatsAppButtonProps = {
  message: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "white";
};

const styles = { primary: "btn-primary", secondary: "btn-line", white: "btn-light" };

export function WhatsAppButton({ message, children, className, variant = "primary" }: WhatsAppButtonProps) {
  return (
    <a
      href={createWhatsAppLink(message)}
      target="_blank"
      rel="noreferrer"
      className={cn("btn", styles[variant], className)}
    >
      <MessageCircle size={19} aria-hidden />
      {children}
    </a>
  );
}
