import { C, FD, FM, FS, M, cl, type SceneProps } from "../motion";
import { Rise, Stamp, Strings, type Pluck } from "../parts";

/** 6. CTA — sześć czerwonych pasów-strun, UMÓW PIERWSZĄ LEKCJĘ, przycisk wciska się na finałowy akord. */
export function Cta({ T, V, W, H, P, s }: SceneProps) {
  const sh = H / 6;
  const press = s + 2.5;
  const plucks: Pluck[] = [
    { t: s + 0.3125, s: 1, a: 1 },
    { t: s + 0.625, s: 3, a: 1 },
    { t: s + 0.9375, s: 4, a: 1 },
    { t: press, s: -1, a: 1.7, z: 6 },
  ];
  const ba = M.spring(T, s + 1.5625, 2, 8), bo = cl((T - (s + 1.5625)) / 0.08);
  const pr = M.enter(T, press, 0.09), rel = M.enter(T, press + 0.25, 0.35), off = 14 - 14 * pr + 5 * rel;
  const wave = M.enter(T, press, 0.6);
  const words: [string, number][] = V
    ? [["UMÓW", 0.3125], ["PIERWSZĄ", 0.625], ["LEKCJĘ", 0.9375]]
    : [["UMÓW PIERWSZĄ", 0.3125], ["LEKCJĘ", 0.9375]];
  const L = V ? { ty: 360, fs: 200, by: 940, uy: 1140 } : { ty: 170, fs: 220, by: 600, uy: 760 };
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const p = M.enter(T, s - 0.625 + i * 0.05, 0.35);
        const x = (i % 2 ? 1 : -1) * (1 - p) * 102;
        return <div key={i} style={{ position: "absolute", left: 0, width: W, top: i * sh - 1, height: sh + 2, background: C.accent, transform: `translateX(${x.toFixed(2)}%)` }} />;
      })}
      <Strings T={T} y0={sh / 2} gap={sh} w={W} color={C.dark} widths={[3, 3.5, 4.2, 5, 6, 7]} draw={M.enter(T, s, 0.5)} plucks={plucks} amp={V ? 22 : 16} />
      <div style={{ position: "absolute", left: P, top: L.ty, font: `900 ${L.fs}px/0.88 ${FD}`, color: C.paper, display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
        {words.map(([w, a]) => (
          <Stamp key={w} T={T} at={s + a} style={{ transformOrigin: "0 60%" }}>
            {w}
          </Stamp>
        ))}
      </div>
      <Rise T={T} at={s + 1.25} style={{ position: "absolute", left: P, top: L.by, maxWidth: W - 2 * P, font: `500 ${V ? 36 : 38}px/1.4 ${FS}`, color: C.paper }}>
        Piotr Romańczuk · Praga-Północ · M2 Szwedzka
      </Rise>
      <div
        style={{
          position: "absolute",
          left: P,
          top: L.uy,
          opacity: bo,
          transform: `translateY(${((1 - ba) * 60).toFixed(1)}px) scale(${(0.6 + 0.4 * ba).toFixed(4)})`,
          transformOrigin: "0 50%",
        }}
      >
        {T >= press && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              border: `4px solid ${C.paper}`,
              opacity: 1 - wave,
              transform: `scale(${(1 + 0.18 * wave).toFixed(3)}, ${(1 + 0.6 * wave).toFixed(3)})`,
            }}
          />
        )}
        <div
          style={{
            background: C.paper,
            color: C.ink,
            padding: V ? "26px 40px" : "28px 48px",
            font: `500 ${V ? 56 : 64}px ${FM}`,
            display: "flex",
            gap: 24,
            alignItems: "center",
            transform: `translate(${(14 - off).toFixed(2)}px, ${(14 - off).toFixed(2)}px)`,
            boxShadow: `${off.toFixed(2)}px ${off.toFixed(2)}px 0 ${C.deep}`,
          }}
        >
          gitarawarszawa.pl<span style={{ color: C.accent }}>→</span>
        </div>
      </div>
    </div>
  );
}
