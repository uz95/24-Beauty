// The 24-hour sky that the home page is built around.
// Everything is keyed by minutes since midnight, Dubai time.

export const DAY = 1440;
const FLIP = 1.5; // how fast text flips between ink and white

type Key = { h: number; sky: [string, string, string]; far: string; night: number };

const keys: Key[] = [
  { h: 0, sky: ["#070f33", "#15235f", "#34418c"], far: "#1d2c6c", night: 1 },
  { h: 4.4, sky: ["#0c1640", "#26306f", "#6a5a97"], far: "#2a3372", night: 1 },
  { h: 5.4, sky: ["#8f9fd6", "#e3b7cb", "#fbd3bf"], far: "#a88fb8", night: 0.35 },
  { h: 6.5, sky: ["#a9c3ee", "#f5d3d6", "#fee8d3"], far: "#c4acc6", night: 0 },
  { h: 9, sky: ["#8ec1f0", "#cfe5f8", "#fdf3e6"], far: "#a4bddb", night: 0 },
  { h: 13, sky: ["#7cb8ee", "#c3e0f7", "#f2f8fc"], far: "#98b8d8", night: 0 },
  { h: 16.3, sky: ["#9cc3ea", "#f3dccb", "#fbd09c"], far: "#c2a9b4", night: 0 },
  { h: 17.4, sky: ["#b9b4dc", "#f6bfae", "#fba867"], far: "#b98793", night: 0.1 },
  { h: 18.1, sky: ["#4a2560", "#a32a5c", "#f08a54"], far: "#6f2a5a", night: 0.55 },
  { h: 19.2, sky: ["#171a52", "#4c2a70", "#b8477a"], far: "#37285f", night: 0.9 },
  { h: 21, sky: ["#0a1340", "#1d2767", "#4a3f8e"], far: "#232d6b", night: 1 },
  { h: 24, sky: ["#070f33", "#15235f", "#34418c"], far: "#1d2c6c", night: 1 },
];

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

function mix(a: string, b: string, t: number) {
  const x = rgb(a);
  const y = rgb(b);
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(" ")})`;
}

export function wrapMinutes(minutes: number) {
  return ((minutes % DAY) + DAY) % DAY;
}

export function skyVars(minutes: number): Record<string, string> {
  const h = wrapMinutes(minutes) / 60;
  const i = Math.max(0, keys.findIndex((key, n) => h >= key.h && h < (keys[n + 1]?.h ?? 25)));
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const t = b.h === a.h ? 0 : (h - a.h) / (b.h - a.h);

  // Sun from 5:30 to 18:15, moon for the rest. Both rise left of centre and
  // set right, so they pass behind the photograph and stay clear of the text.
  const sunUp = 5.5;
  const sunDown = 18.25;
  const isSun = h >= sunUp && h < sunDown;
  const p = isSun
    ? (h - sunUp) / (sunDown - sunUp)
    : ((h < sunUp ? h + 24 : h) - sunDown) / (24 - sunDown + sunUp);

  // 0 = ink text, 1 = white text.
  const white = h < 12 ? clamp((4.95 - h) * 60 * FLIP * 0.05) : clamp((h - 17.7) * 60 * FLIP * 0.05);

  return {
    "--sky-1": mix(a.sky[0], b.sky[0], t),
    "--sky-2": mix(a.sky[1], b.sky[1], t),
    "--sky-3": mix(a.sky[2], b.sky[2], t),
    "--far": mix(a.far, b.far, t),
    "--on-sky": mix("#0e1b4d", "#ffffff", white),
    "--night": (a.night + (b.night - a.night) * t).toFixed(3),
    "--orb-x": `${(46 + p * 50).toFixed(2)}%`,
    "--orb-y": `${(84 - Math.sin(p * Math.PI) * 70).toFixed(2)}%`,
    "--orb": isSun ? mix("#fff6dc", "#ffd9a0", clamp(Math.abs(p - 0.5) * 2.4 - 0.5)) : "#f4efe2",
    "--orb-glow": isSun ? "rgba(255, 214, 140, 0.7)" : "rgba(214, 220, 255, 0.22)",
    "--t": (wrapMinutes(minutes) / DAY).toFixed(4),
  };
}

export function applySky(node: HTMLElement, minutes: number) {
  const vars = skyVars(minutes);
  for (const name in vars) node.style.setProperty(name, vars[name]);
}

export function dubaiMinutes(date = new Date()) {
  // Dubai is UTC+4 all year.
  return (date.getUTCHours() * 60 + date.getUTCMinutes() + 240) % DAY;
}

export function formatTime(minutes: number) {
  const m = Math.floor(wrapMinutes(minutes));
  const hour = Math.floor(m / 60);
  return `${hour % 12 || 12}:${String(m % 60).padStart(2, "0")} ${hour < 12 ? "am" : "pm"}`;
}

/** The form the booking page uses, for example "7:30 PM". */
export const bookingTime = (minutes: number) => formatTime(minutes).toUpperCase();

export const bookingTimes = Array.from({ length: 48 }, (_, i) => bookingTime(i * 30));

export type Moment = {
  from: number;
  label: string;
  price: string;
  service: string;
  image: string;
  alt: string;
  position: string;
};

export const moments: Moment[] = [
  {
    from: 0,
    label: "Blow-dry at your hotel after a late landing",
    price: "From AED 180",
    service: "Hair",
    image: "/images/gallery-hotel-glam.jpg",
    alt: "Client with long glossy dark waves in a hotel suite",
    position: "50% 30%",
  },
  {
    from: 4.5 * 60,
    label: "Bridal hair and makeup before the guests wake up",
    price: "From AED 1,500",
    service: "Bridal",
    image: "/images/white-robe.jpg",
    alt: "Client in a white satin robe with soft brushed waves",
    position: "50% 20%",
  },
  {
    from: 10 * 60,
    label: "A manicure between two meetings",
    price: "From AED 120",
    service: "Nails",
    image: "/images/service-nails-manicure.jpg",
    alt: "Hands with a fresh French manicure",
    position: "50% 20%",
  },
  {
    from: 14 * 60,
    label: "An afternoon facial on your own sofa",
    price: "Price on request",
    service: "Facial",
    image: "/images/service-facial-home.png",
    alt: "Facial treatment at home beside a window over the city",
    position: "38% 50%",
  },
  {
    from: 17.5 * 60,
    label: "Full glam before dinner",
    price: "From AED 350",
    service: "Makeup",
    image: "/images/service-makeup-glam.jpg",
    alt: "Evening makeup with sculpted dark hair",
    position: "50% 20%",
  },
];

export function momentIndex(minutes: number) {
  const m = wrapMinutes(minutes);
  for (let i = moments.length - 1; i >= 0; i--) if (m >= moments[i].from) return m >= 1380 ? 0 : i;
  return 0;
}
