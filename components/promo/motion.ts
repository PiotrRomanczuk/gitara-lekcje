// Promo 30 s — wspólne tokeny i krzywe ruchu. Każda klatka jest czystą funkcją T (sekundy filmu).
// Przeniesione z Claude Design → gitara-promo.jsx.

export const C = {
  paper: "#efe9dc",
  raised: "#f7f3ea",
  ink: "#17322a",
  deep: "#0e231d",
  soft: "#d8cbb0",
  accent: "#c42f17",
  hl: "#f0b04c",
  line: "#cfc5b0",
  tab: "#5e7068",
  muted: "#2b4a40",
  dark: "#8e2010",
} as const;

export const FD = "var(--font-display)";
export const FS = "var(--font-sans)";
export const FM = "var(--font-mono)";

/** Ósemka przy 96 BPM (ćwierćnuta 0,625 s, takt 2,5 s). */
export const E8 = 0.3125;
export const PHOTO = "/images/chwyt-na-gryfie.jpg";

export const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

function bezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 10; i++) {
      const e = sx(t) - x, d = dx(t);
      if (Math.abs(e) < 1e-6 || Math.abs(d) < 1e-6) break;
      t -= e / d;
    }
    return sy(cl(t));
  };
}

export const EASE = bezier(0.2, 0.7, 0.2, 1);

/** Trzy krzywe ruchu — nic poza nimi. */
export const M = {
  /** Główna: cubic-bezier(.2,.7,.2,1). */
  enter: (T: number, a: number, d = 0.5) => EASE(cl((T - a) / d)),
  /** Sprężysta: dojazd z dobiciem. */
  spring: (T: number, a: number, f = 2.4, z = 8) => {
    const t = T - a;
    return t <= 0 ? 0 : 1 - Math.exp(-z * t) * Math.cos(2 * Math.PI * f * t);
  },
  /** Drganie struny. */
  pluck: (T: number, a: number, f = 7, z = 4.5) => {
    const t = T - a;
    return t < 0 || t > 2.5 ? 0 : Math.exp(-z * t) * Math.sin(2 * Math.PI * f * t);
  },
};

/** Wspólne parametry sceny: czas, format pionowy, wymiary kadru, margines, start sceny. */
export type SceneProps = { T: number; V: boolean; W: number; H: number; P: number; s: number; next?: number };

export type Rect = { x: number; y: number; w: number; h: number };

/** Kolumny kroków w scenie „Lekcje” — kolumna 3 rozszerza się potem w ekran Strummy. */
export function stepRects(V: boolean, W: number, P: number): Rect[] {
  if (!V) {
    const w = (W - 2 * P) / 4;
    return [0, 1, 2, 3].map((i) => ({ x: P + i * w, y: 420, w, h: 380 }));
  }
  return [0, 1, 2, 3].map((i) => ({ x: P, y: 560 + i * 245, w: W - 2 * P, h: 245 }));
}
