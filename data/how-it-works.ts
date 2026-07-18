import {
  CalendarCheck,
  CreditCard,
  MapPinned,
  Route,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

export const steps = [
  {
    title: "Book",
    description: "Choose your service and time.",
    icon: CalendarCheck,
  },
  {
    title: "Matched",
    description: "We match you with the best expert.",
    icon: ShieldCheck,
  },
  {
    title: "On the Way",
    description: "Your expert travels to your location.",
    icon: Route,
  },
  {
    title: "Live Tracking",
    description: "Track your expert in real time. Coming soon.",
    icon: MapPinned,
  },
  {
    title: "Beauty Session",
    description: "Enjoy your luxury beauty experience.",
    icon: Sparkles,
  },
  {
    title: "Secure Payment",
    description: "Pay through an approved method confirmed by the booking team.",
    icon: CreditCard,
  },
  {
    title: "Review",
    description: "Rate your experience and expert.",
    icon: Star,
  },
];
