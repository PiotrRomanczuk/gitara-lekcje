import type { CSSProperties, ReactNode } from "react";
import { C, FM, M, cl } from "./motion";

type Timed = { T: number; at: number; children?: ReactNode; style?: CSSProperties };

/** Stempel: wpada z powiększenia i obrotu na sprężynie. */
export function Stamp({ T, at, children, style }: Timed) {
  const s = M.spring(T, at, 2.6, 9);
  return (
    <span
      style={{
        display: "inline-block",
        whiteSpace: "nowrap",
        opacity: cl((T - at) / 0.05),
        transform: `scale(${(1.7 - 0.7 * s).toFixed(4)}) rotate(${(-7 * (1 - s)).toFixed(3)}deg)`,
        transformOrigin: "50% 60%",
        ...style,
      }}
    >
      {children}
    </span>
  );
}

/** Linia wysuwa się spod maski. */
export function Mask({ T, at, d = 0.55, children, style }: Timed & { d?: number }) {
  const p = M.enter(T, at, d);
  return (
    <div style={{ overflow: "hidden", padding: "0.16em 0 0.08em", margin: "-0.16em 0 -0.08em", ...style }}>
      <div style={{ transform: `translateY(${((1 - p) * 150).toFixed(2)}%)`, opacity: p > 0 ? 1 : 0 }}>{children}</div>
    </div>
  );
}

export function Rise({ T, at, d = 0.5, dy = 40, children, style }: Timed & { d?: number; dy?: number }) {
  const p = M.enter(T, at, d);
  return <div style={{ opacity: p, transform: `translateY(${((1 - p) * dy).toFixed(2)}px)`, ...style }}>{children}</div>;
}

type LabelProps = { T: number; at: number; n: string; text: string; fs?: number; color?: string; style?: CSSProperties };

/** Etykieta sceny: czerwony numer + tekst wjeżdżający z lewej. */
export function Label({ T, at, n, text, fs = 22, color = C.ink, style }: LabelProps) {
  const x = (1 - M.enter(T, at + 0.12, 0.4)) * -20;
  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        gap: 16,
        alignItems: "center",
        font: `500 ${fs}px ${FM}`,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color,
        ...style,
      }}
    >
      <Stamp T={T} at={at} style={{ background: C.accent, color: "#fff", padding: "6px 12px" }}>
        {n}
      </Stamp>
      <Rise T={T} at={at + 0.12} dy={0} style={{ transform: `translateX(${x.toFixed(2)}px)` }}>
        {text}
      </Rise>
    </div>
  );
}

/** Szarpnięcie struny: s = indeks struny (−1 = wszystkie), t = czas, a = siła, z = tłumienie. */
export type Pluck = { t: number; s: number; a?: number; z?: number };

type StringsProps = {
  T: number;
  y0: number;
  gap: number;
  w: number;
  color: string;
  widths: number[];
  draw?: number;
  plucks: Pluck[];
  amp?: number;
};

/** Sześć strun; każda drga jako półfala sinusa. */
export function Strings({ T, y0, gap, w, color, widths, draw = 1, plucks, amp = 14 }: StringsProps) {
  const N = 48, len = w * draw;
  return (
    <svg width={w} height={gap * 5 + 120} style={{ position: "absolute", left: 0, top: y0 - 60, overflow: "visible" }}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        let disp = 0;
        for (const p of plucks) if (p.s === i || p.s === -1) disp += (p.a ?? 1) * M.pluck(T, p.t, 6 + i * 0.8, p.z ?? 4.5);
        const yy = 60 + i * gap;
        let d = "";
        for (let k = 0; k <= N; k++) {
          const y = yy + disp * amp * Math.sin((Math.PI * k) / N);
          d += (k ? "L" : "M") + ((len * k) / N).toFixed(1) + " " + y.toFixed(2);
        }
        return <path key={i} d={d} stroke={color} strokeWidth={widths[i]} fill="none" />;
      })}
    </svg>
  );
}
