import { cn } from "@/lib/utils";

// A paper-cut city drawn from a fixed seed, so server and browser agree.
// Windows sit in six groups that switch on one after another as --night rises.

const W = 1600;
const H = 300;

function random(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function tower(x: number, w: number, h: number, kind: number) {
  const top = H - h;
  const r = x + w;
  switch (kind) {
    case 1: // slanted roof
      return `M${x} ${H}V${top + 26}L${r} ${top}V${H}Z`;
    case 2: { // stepped, with a mast
      const a = Math.round(w * 0.22);
      const c = x + Math.round(w / 2);
      return `M${x} ${H}V${top + 46}H${x + a}V${top + 18}H${c - 2}V${top - 34}H${c + 2}V${top + 18}H${r - a}V${top + 46}H${r}V${H}Z`;
    }
    case 3: // sail
      return `M${x} ${H}V${top}Q${r} ${top + Math.round(h * 0.35)} ${r} ${H}Z`;
    case 4: { // dome
      const half = Math.round(w / 2);
      return `M${x} ${H}V${top + half}A${half} ${half} 0 0 1 ${x + half * 2} ${top + half}V${H}Z`;
    }
    default:
      return `M${x} ${H}V${top}H${r}V${H}Z`;
  }
}

function build() {
  const rnd = random(2024);
  let far = "";
  for (let x = -10; x < W; ) {
    const w = 34 + Math.round(rnd() * 52);
    far += tower(x, w, 96 + Math.round(rnd() * 150), [0, 1, 2, 0, 4, 2][Math.floor(rnd() * 6)]);
    x += w + Math.round(rnd() * 14);
  }
  let near = "";
  const windows: string[] = ["", "", "", "", "", ""];
  for (let x = -20; x < W; ) {
    const w = 56 + Math.round(rnd() * 64);
    const h = 40 + Math.round(rnd() * 104);
    const kind = [0, 0, 1, 2, 4, 3][Math.floor(rnd() * 6)];
    near += tower(x, w, h, kind);
    if (kind !== 3) {
      const roof = kind === 2 ? 56 : kind === 4 ? Math.round(w / 2) + 6 : kind === 1 ? 34 : 14;
      for (let y = H - h + roof; y < H - 8; y += 15)
        for (let wx = x + 10; wx < x + w - 12; wx += 13)
          if (rnd() < 0.36) windows[Math.floor(rnd() * 6)] += `M${wx} ${y}h5v7h-5z`;
    }
    x += w + Math.round(rnd() * 10);
  }
  return { far, near, windows };
}

const city = build();

export function Skyline({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      className={cn("pointer-events-none block w-full", className)}
      aria-hidden
    >
      <path d={city.far} style={{ fill: "var(--far)" }} />
      <path d={city.near} fill="#0e1b4d" />
      {city.windows.map((d, i) => (
        <path
          key={i}
          d={d}
          fill={i % 3 === 0 ? "#f7d9a0" : "#e2ac45"}
          style={{ opacity: `calc((var(--night) - ${(0.05 + i * 0.14).toFixed(2)}) * 5)` }}
        />
      ))}
    </svg>
  );
}

const stars = [
  [6, 12], [13, 31], [21, 9], [29, 22], [37, 14], [44, 34], [52, 8], [58, 25],
  [66, 13], [73, 36], [79, 7], [86, 21], [93, 11], [97, 33], [33, 41], [9, 47],
];

export function Stars() {
  return (
    <div className="pointer-events-none absolute inset-0" style={{ opacity: "calc((var(--night) - 0.6) * 2)" }} aria-hidden>
      {stars.map(([x, y], i) => (
        <span
          key={x}
          className="absolute rounded-full bg-white"
          style={{ left: `${x}%`, top: `${y}%`, width: i % 3 ? 2 : 3, height: i % 3 ? 2 : 3, opacity: i % 2 ? 0.55 : 0.9 }}
        />
      ))}
    </div>
  );
}
