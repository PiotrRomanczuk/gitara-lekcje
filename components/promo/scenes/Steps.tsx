import { C, FD, FM, FS, M, stepRects, type SceneProps } from "../motion";
import { Label, Mask } from "../parts";
import { Tab } from "../Tab";

const STEPS: [string, string][] = [
  ["Pierwsza lekcja", "Ocena i cel"],
  ["Plan", "Pod Twoje ulubione piosenki"],
  ["Notatki", "W aplikacji Strummy"],
  ["Postępy", "Widoczne co tydzień"],
];

/** 3. Lekcje — cztery kroki między progami, pasek-palec, tabulatura z kreską „tu gramy”. */
export function Steps({ T, V, W, P, s, next = s + 5 }: SceneProps) {
  const rev = M.enter(T, s - 0.55, 0.55), lineX = W * (1 - rev);
  const R = stepRects(V, W, P);
  const ent = [0, 1, 2, 3].map((i) => s + 0.625 * (i + 1));
  const sel = s + 3.75, flood = M.enter(T, sel, 0.45), fade = M.enter(T, next - 0.8, 0.25);
  let f = 0;
  for (let k = 1; k < 4; k++) f += M.spring(T, ent[k], 2.2, 9);
  f -= M.spring(T, sel, 2.2, 9);
  const fo = M.enter(T, ent[0], 0.2);
  const finger = V
    ? { left: P - 30, width: 12, top: R[0].y + f * R[0].h, height: R[0].h }
    : { top: R[0].y - 34, height: 12, left: R[0].x + f * R[0].w, width: R[0].w };
  return (
    <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 0 ${lineX.toFixed(1)}px)`, background: C.paper }}>
      <Label T={T} at={s - 0.3125} n="02" text="Jak wyglądają lekcje" fs={V ? 24 : 22} style={{ left: P, top: 150 }} />
      <div style={{ position: "absolute", left: P, top: 220, width: W - 2 * P, font: `900 ${V ? 100 : 104}px/0.9 ${FD}`, color: C.ink }}>
        <Mask T={T} at={s}>
          OD PIERWSZEJ LEKCJI DO PIOSENKI
        </Mask>
      </div>
      {[0, 1, 2, 3, 4].map((i) => {
        const r = R[Math.min(i, 3)], end = i === 4;
        return V ? (
          <div key={i} style={{ position: "absolute", left: P, width: W - 2 * P, top: end ? r.y + r.h : r.y, height: i === 0 ? 6 : 3, background: C.ink }} />
        ) : (
          <div key={i} style={{ position: "absolute", top: r.y - 20, height: r.h + 40, left: end ? r.x + r.w : r.x, width: i === 0 ? 8 : 4, background: C.ink }} />
        );
      })}
      <div style={{ position: "absolute", background: C.hl, opacity: fo, ...finger }} />
      {R.map((r, i) => {
        const p = M.enter(T, ent[i], 0.45), is3 = i === 2, inv = is3 && flood > 0.5;
        return (
          <div key={i} style={{ position: "absolute", left: r.x, top: r.y, width: r.w, height: r.h }}>
            {is3 && <div style={{ position: "absolute", inset: 0, background: C.ink, clipPath: `inset(${((1 - flood) * 100).toFixed(2)}% 0 0 0)` }} />}
            <div
              style={{
                position: "absolute",
                inset: 0,
                padding: V ? "28px 32px 0 40px" : "36px 32px 0 40px",
                boxSizing: "border-box",
                opacity: p * (is3 ? 1 - fade : 1),
                transform: `translateX(${((1 - p) * -50).toFixed(1)}px)`,
                display: "flex",
                flexDirection: V ? "row" : "column",
                gap: V ? 36 : 14,
                alignItems: V ? "center" : "flex-start",
              }}
            >
              <span style={{ font: `900 ${V ? 150 : 130}px/0.85 ${FD}`, color: inv ? C.hl : C.accent, minWidth: V ? 90 : 0 }}>{i + 1}</span>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <span style={{ font: `900 ${V ? 64 : 58}px/0.95 ${FD}`, textTransform: "uppercase", color: inv ? C.paper : C.ink }}>{STEPS[i][0]}</span>
                <span style={{ font: `400 ${V ? 32 : 30}px/1.35 ${FS}`, color: inv ? C.soft : C.muted }}>{STEPS[i][1]}</span>
              </div>
            </div>
          </div>
        );
      })}
      <Tab T={T} t0={s} x={P} y={V ? 1620 : 880} w={W - 2 * P} fs={V ? 24 : 22} opacity={M.enter(T, s, 0.5)} />
      <div style={{ position: "absolute", left: lineX, top: 0, bottom: 0, width: 8, background: C.accent }} />
      {rev > 0 && rev < 1 && (
        <div style={{ position: "absolute", left: lineX + 16, top: V ? 60 : 40, font: `500 22px ${FM}`, letterSpacing: "0.1em", color: C.accent }}>
          TU GRAMY
        </div>
      )}
    </div>
  );
}
