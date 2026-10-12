import { C, E8, FD, FM, FS, M, PHOTO, type SceneProps } from "../motion";
import { Label, Mask, Rise } from "../parts";

const LINES: [string, string][] = [
  ["NAUKA GRY", C.ink],
  ["NA GITARZE —", C.ink],
  ["PRAGA-PÓŁNOC,", C.accent],
  ["WARSZAWA", C.accent],
];
const FRET_COLS = [1.3, 1.15, 1, 0.9];

/** 2. Kim jestem — papierowa kurtyna odsłania kadr hero, palec przeskakuje po progach I–IV. */
export function Hero({ T, V, W, H, P, s }: SceneProps) {
  const cur = M.enter(T, s - 0.6, 0.6), clipTop = (1 - cur) * H;
  const drift = 1 + 0.025 * M.enter(T, s, 5);
  const L = V
    ? { ly: 150, h1y: 230, h1: 138, by: 770, px: P, py: 900, pw: W - 2 * P, ph: 900 }
    : { ly: 170, h1y: 250, h1: 150, by: 830, px: 1200, py: 120, pw: 600, ph: 840 };
  const photo = M.enter(T, s + 0.3125, 0.9), zoom = 1.1 - 0.1 * M.enter(T, s + 0.3, 4.6);
  const fr = [0, 1, 2, 3].map((i) => s + 1.5625 + i * E8);
  const tot = FRET_COLS.reduce((a, b) => a + b, 0), inner = L.pw - 72;
  const cx: number[] = [];
  let acc = 0;
  for (const c of FRET_COLS) {
    cx.push(((acc + c / 2) / tot) * inner);
    acc += c;
  }
  let fx = cx[0];
  for (let i = 1; i < 4; i++) fx += (cx[i] - cx[i - 1]) * M.spring(T, fr[i], 2.4, 9);
  return (
    <div style={{ position: "absolute", inset: 0, clipPath: `inset(${clipTop.toFixed(1)}px 0 0 0)` }}>
      <div style={{ position: "absolute", inset: 0, background: C.paper, transform: `scale(${drift.toFixed(4)})`, transformOrigin: "30% 50%" }}>
        <Label T={T} at={s} n="01" text="Lekcje stacjonarne dla dorosłych" fs={V ? 24 : 22} style={{ left: P, top: L.ly }} />
        <div style={{ position: "absolute", left: P, top: L.h1y, font: `900 ${L.h1}px/0.88 ${FD}` }}>
          {LINES.map(([t, c], i) => (
            <Mask key={t} T={T} at={s + 0.3125 + i * E8}>
              <div style={{ color: c, whiteSpace: "nowrap" }}>{t}</div>
            </Mask>
          ))}
        </div>
        <Rise T={T} at={s + 2.5} style={{ position: "absolute", left: P, top: L.by, font: `500 ${V ? 34 : 36}px ${FS}`, color: C.muted }}>
          <strong style={{ color: C.ink, fontWeight: 600 }}>Uczy Piotr Romańczuk</strong> · metro M2 Szwedzka
        </Rise>
        <div
          style={{
            position: "absolute",
            left: L.px,
            top: L.py,
            width: L.pw,
            height: L.ph,
            background: C.ink,
            padding: 36,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div
            style={{
              position: "relative",
              display: "grid",
              gridTemplateColumns: FRET_COLS.map((c) => c + "fr").join(" "),
              borderLeft: `5px solid ${C.soft}`,
              color: C.soft,
              font: `500 24px ${FM}`,
            }}
          >
            {["I", "II", "III", "IV"].map((r, i) => {
              const on = M.enter(T, fr[i], 0.12) * (i < 3 ? 1 - M.enter(T, fr[i] + E8, 0.25) : 1);
              return (
                <span key={r} style={{ position: "relative", borderRight: "3px solid #8e8a7a", padding: "4px 14px" }}>
                  {r}
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: -12,
                      height: 8,
                      background: C.hl,
                      opacity: on,
                      transform: `scaleX(${(0.4 + 0.6 * on).toFixed(3)})`,
                      transformOrigin: "left",
                    }}
                  />
                </span>
              );
            })}
            <span
              style={{ position: "absolute", top: 6, left: fx - 13, width: 26, height: 26, borderRadius: "50%", background: C.hl, opacity: M.enter(T, fr[0], 0.15) }}
            />
          </div>
          <div style={{ flex: 1, overflow: "hidden", clipPath: `inset(${((1 - photo) * 100).toFixed(2)}% 0 0 0)` }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- klatka filmu skalowana transformem, next/image tu nic nie daje */}
            <img src={PHOTO} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom.toFixed(4)})`, display: "block" }} />
          </div>
        </div>
      </div>
      {cur > 0 && cur < 1 && <div style={{ position: "absolute", left: 0, right: 0, top: clipTop, height: 18, background: C.accent }} />}
    </div>
  );
}
