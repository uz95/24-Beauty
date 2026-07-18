import { Crown, Gem, HeartHandshake, Sparkles } from "lucide-react";

export const packages = [
  {
    id: "monthly-beauty-membership",
    name: "Monthly Beauty Membership",
    price: "From AED 1,599/month",
    description: "Flexible monthly beauty care for recurring home appointments.",
    icon: Sparkles,
    featured: false,
    benefits: [
      "Priority WhatsApp booking",
      "Recurring home appointments",
      "Hair, nails, lashes and makeup options",
      "Best for weekly beauty maintenance",
    ],
  },
  {
    id: "bridal-package",
    name: "Bridal Package",
    price: "From AED 2,950",
    description: "A polished beauty experience for weddings and bridal events.",
    icon: HeartHandshake,
    featured: true,
    benefits: [
      "Bridal hair and makeup planning",
      "Event-ready styling",
      "Optional nails and lashes",
      "Suitable for weddings and engagements",
    ],
  },
  {
    id: "vip-package",
    name: "VIP Package",
    price: "From AED 1,999/month",
    description: "Premium private beauty support with priority coordination.",
    icon: Crown,
    featured: false,
    benefits: [
      "Priority coordination",
      "Multi-service booking support",
      "Home, hotel, office or villa visits",
      "Ideal for busy UAE lifestyles",
    ],
  },
  {
    id: "gold-package",
    name: "Gold Package",
    price: "From AED 1,199/month",
    description: "A compact package for regular salon-grade care at home.",
    icon: Gem,
    featured: false,
    benefits: [
      "Monthly beauty planning",
      "Selected hair and nail options",
      "WhatsApp booking support",
      "Designed for everyday beauty maintenance",
    ],
  },
];
