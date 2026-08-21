// Booking catalog — categories and per-category priced service lists.
// Prices sourced from the approved 24beauty.ae/price-list. Items with
// priceAed: null have no confirmed price yet and are quoted on WhatsApp.

export type BookingCategory = {
  id: string;
  name: string;
  image: string;
  description: string;
};

export type BookingServiceItem = {
  id: string;
  name: string;
  description: string;
  /** Price in AED. null = no confirmed price — quote via WhatsApp only. */
  priceAed: number | null;
  /** true when the listed price is a starting ("from") price. */
  from?: boolean;
  note?: string;
};

export const bookingCategories: BookingCategory[] = [
  {
    id: "hair",
    name: "Hair",
    image: "/images/service-hair-styling.jpg",
    description: "Blow-dry, cuts, colouring, treatments & extensions",
  },
  {
    id: "makeup",
    name: "Makeup",
    image: "/images/service-makeup-glam.jpg",
    description: "Soft glam, full glam, Arabic glam & event looks",
  },
  {
    id: "nails",
    name: "Nails",
    image: "/images/service-nails-manicure.jpg",
    description: "Manicure, pedicure, extensions & nail art",
  },
  {
    id: "lashes",
    name: "Lashes",
    image: "/images/service-lashes-closeup.jpg",
    description: "Extensions, lash lift & tint",
  },
  {
    id: "facial",
    name: "Facial",
    image: "/images/service-facial-home.png",
    description: "Hydrating, glow, anti-aging & more",
  },
  {
    id: "waxing",
    name: "Waxing",
    image: "/images/waxing-legs.jpg",
    description: "Face, bikini, half & full body waxing",
  },
  {
    id: "massage",
    name: "Massage",
    image: "/images/service-massage-home.jpg",
    description: "Swedish, deep tissue, aromatherapy & more",
  },
  {
    id: "spa",
    name: "Spa",
    image: "/images/service-spa-treatment.jpg",
    description: "Spa rituals, hand & foot care",
  },
  {
    id: "bridal",
    name: "Bridal",
    image: "/images/service-bridal-prep.jpg",
    description: "Bridal hair, makeup & event beauty",
  },
  {
    id: "packages",
    name: "Packages",
    image: "/images/gallery-hotel-glam.jpg",
    description: "Monthly memberships, bridal & VIP packages",
  },
];

export const bookingServices: Record<string, BookingServiceItem[]> = {
  hair: [
    { id: "blow-dry-short-medium", name: "Blow-dry — short to medium", description: "Professional wash & blow-dry for short to medium hair.", priceAed: 180 },
    { id: "blow-dry-long-straight", name: "Blow-dry — medium to long (straight)", description: "Sleek straight blow-dry finish for longer hair.", priceAed: 210 },
    { id: "blow-dry-long-wavy", name: "Blow-dry — medium to long (wavy)", description: "Soft waves or curls blow-dry for longer hair.", priceAed: 250 },
    { id: "blow-dry-extensions", name: "Blow-dry with extensions", description: "Blow-dry and styling for hair with extensions.", priceAed: 250, from: true },
    { id: "updos-occasion-styling", name: "Updos & special occasion styling", description: "Elegant updos and event-ready styling.", priceAed: 350, from: true },
    { id: "womens-haircut-blowdry", name: "Women's haircut & blow-dry", description: "Precision haircut finished with a full blow-dry.", priceAed: 490, from: true },
    { id: "mens-haircut", name: "Men's haircut, styling & beard", description: "Men's cut with styling and beard grooming.", priceAed: 450 },
    { id: "kids-haircut", name: "Kids' haircut", description: "Gentle haircuts for kids at home.", priceAed: 160, from: true },
    { id: "bangs-trim", name: "Bangs trim", description: "Quick tidy-up trim for bangs.", priceAed: 55 },
    { id: "root-touch-up", name: "Root touch-up", description: "Colour refresh for grown-out roots.", priceAed: 250, from: true },
    { id: "full-hair-color", name: "Full hair colour", description: "All-over professional colour.", priceAed: 500, from: true },
    { id: "balayage-ombre", name: "Balayage & ombre", description: "Hand-painted balayage or ombre colour melt.", priceAed: 450, from: true },
    { id: "highlights-lowlights", name: "Highlights & lowlights", description: "Dimensional foils tailored to your base colour.", priceAed: 650, from: true },
    { id: "babylights", name: "Babylights", description: "Ultra-fine, natural-looking highlights.", priceAed: 650, from: true },
    { id: "color-correction", name: "Colour correction", description: "Fixing uneven, banded or unwanted colour.", priceAed: 500, from: true },
    { id: "gloss-toner", name: "Gloss & toner treatment", description: "Shine-boosting gloss or toner refresh.", priceAed: 180, from: true },
    { id: "keratin-treatment", name: "Keratin treatment", description: "Smoothing keratin treatment for frizz-free hair.", priceAed: 650, from: true },
    { id: "protein-treatment", name: "Protein treatment", description: "Strengthening treatment for damaged hair.", priceAed: 800, from: true },
    { id: "olaplex-treatment", name: "Olaplex treatment", description: "Bond-repair treatment for chemically treated hair.", priceAed: 350, from: true },
    { id: "scalp-treatment", name: "Scalp treatment", description: "Targeted care for a healthy scalp.", priceAed: 350, from: true },
    { id: "deep-conditioning-mask", name: "Deep conditioning mask", description: "Intense hydration and repair mask.", priceAed: 250, from: true },
    { id: "hair-lamination", name: "Hair lamination treatment", description: "Mirror-shine lamination that seals and smooths.", priceAed: 1200 },
    { id: "caviar-hair-treatment", name: "Caviar hair treatment", description: "Luxury nourishing caviar treatment.", priceAed: 450 },
    { id: "hair-spa", name: "Hair spa", description: "Relaxing hair spa ritual.", priceAed: 350, from: true },
    { id: "gold-hair-mask", name: "Gold hair mask", description: "Premium gold mask for ultimate shine.", priceAed: 1900 },
    { id: "tape-in-extensions", name: "Tape-in extensions", description: "Seamless tape-in extension application.", priceAed: 650, from: true },
    { id: "clip-in-extensions", name: "Clip-in extensions", description: "Instant length and volume with clip-ins.", priceAed: 750, from: true },
    { id: "extensions-removal-reapply", name: "Extensions removal & reapplication", description: "Safe removal and fresh reapplication.", priceAed: 450, from: true },
    { id: "keratin-bond-extensions", name: "Keratin bond extensions", description: "Bonded extensions, priced per strand.", priceAed: null, note: "Priced per strand — quote on WhatsApp" },
    { id: "micro-ring-extensions", name: "Micro ring extensions", description: "Micro ring extensions, priced per strand.", priceAed: null, note: "Priced per strand — quote on WhatsApp" },
  ],
  makeup: [
    { id: "soft-glam-makeup", name: "Soft glam makeup", description: "Natural, radiant soft glam look.", priceAed: 350, from: true },
    { id: "full-glam-makeup", name: "Full glam makeup", description: "Bold full-coverage glam with lashes.", priceAed: 350, from: true },
    { id: "arabic-glam-makeup", name: "Arabic & Middle Eastern glam", description: "Signature Arabic glam with defined eyes.", priceAed: 350, from: true },
    { id: "red-carpet-makeup", name: "Red carpet makeup", description: "Camera-ready event makeup.", priceAed: 350, from: true },
    { id: "european-classic-makeup", name: "European classic makeup", description: "Timeless, polished classic look.", priceAed: 350, from: true },
    { id: "bridal-makeup", name: "Bridal makeup", description: "Long-lasting bridal makeup for your big day.", priceAed: 1500, from: true },
    { id: "hd-airbrush-makeup", name: "HD & airbrush makeup", description: "Flawless HD or airbrush finish.", priceAed: null },
    { id: "engagement-makeup", name: "Engagement & pre-wedding makeup", description: "Event makeup for engagements and pre-wedding shoots.", priceAed: null },
  ],
  nails: [
    { id: "classic-mani-pedi", name: "Classic manicure & pedicure", description: "Classic shaping, cuticle care and polish.", priceAed: 260, from: true },
    { id: "gel-mani-pedi", name: "Gel manicure & pedicure", description: "Long-lasting gel colour, hands and feet.", priceAed: 450 },
    { id: "french-mani-pedi", name: "French manicure & pedicure", description: "Clean French finish, hands and feet.", priceAed: 299, from: true },
    { id: "russian-mani-pedi", name: "Russian manicure & pedicure", description: "Detailed dry Russian technique.", priceAed: 399, from: true },
    { id: "express-mani-pedi", name: "Express manicure & pedicure", description: "Quick refresh when you're short on time.", priceAed: 399, from: true },
    { id: "men-mani-pedi", name: "Men's manicure & pedicure", description: "Grooming and care for men.", priceAed: 350 },
    { id: "acrylic-gel-extensions", name: "Acrylic / gel extensions", description: "Natural, ombre or French extension sets.", priceAed: 399, from: true },
    { id: "hard-gel-extensions", name: "Hard gel extensions", description: "Sculpted hard gel shaping.", priceAed: 250, from: true },
    { id: "polygel-extensions", name: "PolyGel extensions", description: "Lightweight, flexible PolyGel sets.", priceAed: 399, from: true },
    { id: "refill-maintenance", name: "Refill & maintenance", description: "Refill and upkeep for existing extensions.", priceAed: 290, from: true },
    { id: "nail-repair-strengthening", name: "Nail repair & strengthening", description: "Repair and strengthening treatment.", priceAed: 290, from: true },
    { id: "removal-hands", name: "Removal — hands", description: "Safe removal of gel or extensions, hands.", priceAed: 50 },
    { id: "removal-feet", name: "Removal — feet", description: "Safe removal of gel or extensions, feet.", priceAed: 50 },
    { id: "hand-painted-nail-art", name: "Hand-painted nail art", description: "Minimalist to statement hand-painted designs.", priceAed: 65, from: true },
    { id: "swarovski-crystals", name: "Swarovski crystal application", description: "Crystal embellishments per design.", priceAed: 80, from: true },
    { id: "seasonal-custom-designs", name: "Seasonal & custom-themed designs", description: "Custom themed design add-on.", priceAed: 85 },
    { id: "gold-caviar-hand-spa", name: "Gold & caviar hand spa", description: "Luxury hand spa ritual.", priceAed: 480, from: true },
    { id: "gold-pedicure-24k", name: "24K gold pedicure", description: "Indulgent 24K gold pedicure.", priceAed: 950, from: true },
    { id: "paraffin-wax-therapy", name: "Hydrating paraffin wax therapy", description: "Deep hydration paraffin treatment.", priceAed: 480, from: true },
    { id: "japanese-nail-treatment", name: "Japanese nail treatment", description: "Natural-shine Japanese nail care.", priceAed: 480, from: true },
  ],
  lashes: [
    { id: "classic-lashes", name: "Classic lashes", description: "One extension per natural lash — everyday look.", priceAed: 300, from: true },
    { id: "hybrid-lashes", name: "Hybrid lashes", description: "Mix of classic and volume for texture.", priceAed: 380, from: true },
    { id: "volume-lashes", name: "Volume lashes", description: "Fuller fans for a dramatic look.", priceAed: 400, from: true },
    { id: "mega-volume-lashes", name: "Mega volume lashes", description: "Maximum density and drama.", priceAed: 450, from: true },
    { id: "lash-lift", name: "Lash lift", description: "Curl and lift your natural lashes.", priceAed: 250, from: true },
    { id: "lash-tint", name: "Lash tint", description: "Darker, defined natural lashes.", priceAed: 250, from: true },
    { id: "lash-lift-tint-combo", name: "Lash lift & tint combo", description: "Lift and tint in one appointment.", priceAed: 475 },
  ],
  facial: [
    { id: "basic-facial", name: "Basic facial", description: "Cleanse, exfoliate and refresh.", priceAed: 350 },
    { id: "deep-cleanse-mask", name: "Deep cleanse, exfoliation & mask", description: "Deeper cleanse with a treatment mask.", priceAed: 450 },
    { id: "hydrating-facial", name: "Hydrating facial", description: "Intense hydration for dry or dull skin.", priceAed: 450 },
    { id: "deep-cleansing-facial", name: "Deep cleansing facial", description: "Pore-focused deep cleansing treatment.", priceAed: 450 },
    { id: "glow-facial", name: "Glow facial", description: "Instant radiance boost.", priceAed: 550 },
    { id: "brightening-facial", name: "Brightening facial", description: "Even tone and brighten skin.", priceAed: 550 },
    { id: "anti-aging-facial", name: "Anti-aging facial", description: "Firming, refreshed appearance.", priceAed: 550 },
    { id: "oxygen-facial", name: "Oxygen facial", description: "Oxygen infusion for plump, fresh skin.", priceAed: 550 },
    { id: "acne-treatment-facial", name: "Acne treatment facial", description: "Targeted care for breakout-prone skin.", priceAed: 650 },
    { id: "gold-facial", name: "Gold facial", description: "Luxury gold radiance facial.", priceAed: 950 },
    { id: "mens-facial", name: "Men's facial", description: "Skincare treatment tailored for men.", priceAed: 450 },
  ],
  waxing: [
    { id: "face-waxing", name: "Face waxing", description: "Gentle full-face waxing.", priceAed: 180 },
    { id: "bikini-waxing", name: "Bikini waxing", description: "Comfortable, hygienic bikini waxing.", priceAed: 280 },
    { id: "half-body-waxing", name: "Half body waxing", description: "Arms and legs or selected areas.", priceAed: 350 },
    { id: "full-body-waxing", name: "Full body waxing", description: "Complete head-to-toe waxing.", priceAed: 550 },
    { id: "eyebrow-shaping", name: "Eyebrow shaping", description: "Clean, balanced brow shaping.", priceAed: null },
    { id: "eyebrow-threading", name: "Eyebrow threading", description: "Precise threading for defined brows.", priceAed: null },
    { id: "face-threading", name: "Face threading", description: "Smooth full-face threading.", priceAed: null },
  ],
  massage: [
    { id: "swedish-massage", name: "Swedish massage", description: "Classic relaxing full-body massage.", priceAed: 399, from: true },
    { id: "deep-tissue-massage", name: "Deep tissue massage", description: "Firm pressure for tension relief.", priceAed: 399, from: true },
    { id: "aromatherapy-massage", name: "Aromatherapy massage", description: "Relaxation with essential oils.", priceAed: 399, from: true },
    { id: "hot-stone-massage", name: "Hot stone massage", description: "Warm stones to melt away tension.", priceAed: 399, from: true },
    { id: "thai-massage", name: "Thai massage", description: "Stretch-based traditional Thai massage.", priceAed: 399, from: true },
    { id: "reflexology", name: "Reflexology", description: "Pressure-point foot therapy.", priceAed: 399, from: true },
  ],
  spa: [
    { id: "spa-ritual", name: "Relaxing spa ritual", description: "Salon-grade spa ritual at home.", priceAed: null },
    { id: "hand-foot-spa", name: "Hand & foot spa", description: "Softening hand and foot care.", priceAed: null },
    { id: "body-care-treatment", name: "Body care treatment", description: "Nourishing body treatment.", priceAed: null },
  ],
  bridal: [
    { id: "bridal-hair-styling", name: "Bridal hair styling", description: "Elegant bridal hair for your wedding day.", priceAed: 1500, from: true },
    { id: "bridal-makeup-full", name: "Bridal makeup", description: "Long-lasting bridal makeup.", priceAed: 1500, from: true },
    { id: "vip-bridal-package", name: "VIP bridal package", description: "Complete bridal beauty experience.", priceAed: null },
    { id: "wedding-party-makeup", name: "Wedding party makeup", description: "Makeup for bridesmaids and family.", priceAed: null },
  ],
  packages: [
    { id: "gold-package", name: "Gold Package", description: "Monthly plan for regular salon-grade care at home. Covers the first month.", priceAed: 1199, from: true },
    { id: "monthly-beauty-membership", name: "Monthly Beauty Membership", description: "Flexible monthly beauty care for recurring home appointments. Covers the first month.", priceAed: 1599, from: true },
    { id: "vip-package", name: "VIP Package", description: "Premium private beauty support with priority coordination. Covers the first month.", priceAed: 1999, from: true },
    { id: "bridal-package", name: "Bridal Package", description: "Bridal hair and makeup planning, event-ready styling, optional nails and lashes.", priceAed: 2950, from: true },
  ],
};

export const MAX_SERVICES_PER_BOOKING = 3;
export const MAX_PERSONS = 3;

export function getCategory(id: string) {
  return bookingCategories.find((category) => category.id === id);
}

export function getCategoryServices(categoryId: string): BookingServiceItem[] {
  return bookingServices[categoryId] ?? [];
}

export function findBookingService(id: string) {
  for (const [categoryId, items] of Object.entries(bookingServices)) {
    const match = items.find((item) => item.id === id);
    if (match) return { ...match, categoryId };
  }
  return null;
}

export function formatServicePrice(item: BookingServiceItem) {
  if (item.priceAed == null) return "Quote on WhatsApp";
  const amount = `AED ${item.priceAed.toLocaleString("en-US")}`;
  return item.from ? `From ${amount}` : amount;
}

export function formatAed(amount: number) {
  return `AED ${amount.toLocaleString("en-US")}`;
}
