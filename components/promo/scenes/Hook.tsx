import { C, E8, FD, M, type SceneProps } from "../motion";
import { Stamp, Strings, type Pluck } from "../parts";

const ARPEGGIO = [5, 3, 2, 1, 0, 1, 2, 3];
const LINE_1: [string, number][] = [["TWOJA", 0.625], ["GITARA", 0.9375]];
const LINE_2: [string, number][] = [["KURZY", 1.25], ["SIĘ", 1.5625], ["W KĄCIE?", 1.875]];

/** 1. Hak — struny drgają w arpeggio, słowa wbijają się stemplem. */
export function Hook({ T, V, W, P, s, next = s + 5 }: SceneProps) {
  const gap = V ? 150 : 96, y0 = V ? 580 : 300;
  const plucks: Pluck[] = [];
  for (let k = 1; k <= 14; k++) plucks.push({ t: s + k * E8, s: ARPEGGIO[(k - 1) % 8], a: 0.9 });
  plucks.push({ t: s + 2.5, s: -1, a: 1.6 }, { t: s + 3.75, s: -1, a: 0.8 });
  const draw = 0.3 + 0.7 * M.enter(T, s, 0.55);
  const push = 1 + 0.05 * M.enter(T, s + 0.6, 4);
  const out = M.enter(T, next - 0.6, 0.6);
  const shake = 5 * M.pluck(T, s + 2.5, 6, 4);
  const row = { display: "flex", flexWrap: "wrap", justifyContent: "center", color: C.paper, maxWidth: W - 2 * P } as const;
  return (
    <div style={{ position: "absolute", inset: 0, background: C.deep, transform: `translateY(${(-out * 160).toFixed(1)}px)` }}>
      <Strings T={T} y0={y0} gap={gap} w={W} color={C.soft} widths={[2, 2.5, 3.2, 4, 5, 6]} draw={draw} plucks={plucks} amp={V ? 18 : 14} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: V ? 36 : 28,
          transform: `translateX(${shake.toFixed(2)}px) scale(${push.toFixed(4)})`,
        }}
      >
        <div style={{ ...row, gap: "0 0.22em", font: `900 ${V ? 240 : 220}px/0.92 ${FD}` }}>
          {LINE_1.map(([w, a]) => (
            <Stamp key={w} T={T} at={s + a} style={{ background: C.deep, padding: "0 0.08em" }}>
              {w}
            </Stamp>
          ))}
        </div>
        <div style={{ ...row, gap: V ? "28px 24px" : "0 24px", font: `900 ${V ? 170 : 150}px/1 ${FD}` }}>
          {LINE_2.map(([w, a]) => (
            <Stamp key={w} T={T} at={s + a} style={{ background: C.accent, padding: "0.04em 0.14em 0", boxShadow: `12px 12px 0 ${C.ink}` }}>
              {w}
            </Stamp>
          ))}
        </div>
      </div>
    </div>
  );
}
