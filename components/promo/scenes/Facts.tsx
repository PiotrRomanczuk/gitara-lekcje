import type { ReactNode } from "react";
import { C, EASE, FD, FM, FS, M, cl, type SceneProps } from "../motion";
import { Label, Stamp } from "../parts";

/** 5. Konkrety — kartka wjeżdża z prawej, trzy karty odklejają się, liczby odliczają. */
export function Facts({ T, V, W, P, s }: SceneProps) {
  const sl = M.enter(T, s - 0.625, 0.625), x = (1 - sl) * (W + 40);
  const pk = [0, 1, 2].map((i) => s + 0.625 * (i + 1));
  const drift = 1 + 0.03 * M.enter(T, s, 5);
  const rect = (i: number) => (V ? { x: P, y: 300 + i * 470, w: W - 2 * P, h: 420 } : { x: P + i * 590, y: 330, w: 500, h: 520 });
  const cnt = (v: number, i: number) => Math.round(v * EASE(cl((T - pk[i]) / 0.7)));
  const cards: { k: string; v: ReactNode; c: string; sh: string }[] = [
    { k: "Cena", v: <span>{cnt(120, 0)}<span style={{ fontSize: "0.42em" }}> ZŁ</span></span>, c: "60 minut", sh: C.accent },
    { k: "Gwarancja", v: <span>{cnt(3, 1)}<span style={{ fontSize: "0.42em" }}> MIES.</span></span>, c: "Pierwsze piosenki — także od zera", sh: C.ink },
    { k: "Dojazd", v: <Stamp T={T} at={pk[2]}>M2</Stamp>, c: "Metro Szwedzka", sh: C.ink },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${x.toFixed(1)}px)`, background: C.paper, boxShadow: `-18px 0 0 ${C.accent}` }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${drift.toFixed(4)})` }}>
        <Label T={T} at={s} n="04" text="Konkrety" fs={V ? 24 : 22} style={{ left: P, top: 170 }} />
        {cards.map((cd, i) => {
          const r = rect(i), l = M.spring(T, pk[i], 1.8, 7), o = M.enter(T, s + 0.1 + i * 0.08, 0.4);
          const dx = 8 * M.pluck(T, s + 2.5 + i * 0.06, 6, 4) + 4 * M.pluck(T, s + 3.75 + i * 0.06, 6, 4);
          return (
            <div
              key={cd.k}
              style={{
                position: "absolute",
                left: r.x,
                top: r.y,
                width: r.w,
                height: r.h,
                boxSizing: "border-box",
                background: C.raised,
                border: `3px solid ${C.ink}`,
                opacity: o,
                transform: `translate(${(-10 * l + dx).toFixed(2)}px, ${(-10 * l).toFixed(2)}px)`,
                boxShadow: `${(14 * l).toFixed(2)}px ${(14 * l).toFixed(2)}px 0 ${cd.sh}`,
                padding: V ? "30px 40px" : "36px 40px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <span style={{ font: `500 22px ${FM}`, letterSpacing: "0.1em", textTransform: "uppercase", color: C.muted }}>{cd.k}</span>
              <span style={{ font: `900 ${V ? 200 : 220}px/0.85 ${FD}`, color: C.ink }}>{cd.v}</span>
              <span style={{ font: `500 ${V ? 34 : 32}px/1.3 ${FS}`, color: C.ink }}>{cd.c}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
