import { C, FM } from "./motion";

const RIFF = [
  "-----0-------0--|-----0-------0--|",
  "---1---1---1----|---1---1---1----|",
  "-0-------0------|-2-------2------|",
  "----------------|----------------|",
  "3---------------|0---------------|",
  "----------------|----------------|",
];

type TabProps = { T: number; t0: number; x: number; y: number; w: number; fs: number; speed?: number; opacity?: number };

/** Płynąca tabulatura; cyfry przy kresce „tu gramy” zapalają się na czerwono. */
export function Tab({ T, t0, x, y, w, fs, speed = 150, opacity = 1 }: TabProps) {
  const cw = fs * 0.6, lh = Math.round(fs * 1.3), copy = RIFF[0].length * cw;
  const reps = Math.ceil(w / copy) + 2;
  const off = -((((T - t0) * speed) % copy) + copy) % copy;
  const lines = RIFF.map((l) => l.repeat(reps));
  const lit = lines.map((l) => l.replace(/[-|]/g, " "));
  const slide = { whiteSpace: "pre", transform: `translateX(${off.toFixed(1)}px)` } as const;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: lh * 6,
        font: `400 ${fs}px/${lh}px ${FM}`,
        color: C.tab,
        opacity,
      }}
    >
      <div style={{ position: "absolute", left: 0, top: 0, color: C.ink, whiteSpace: "pre" }}>
        {["e", "B", "G", "D", "A", "E"].map((s) => (
          <div key={s}>{s}|</div>
        ))}
      </div>
      <div style={{ position: "absolute", left: cw * 2, right: 0, top: 0, bottom: 0 }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <div style={slide}>
            {lines.map((l, i) => (
              <div key={i}>{l}</div>
            ))}
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
            color: C.accent,
            fontWeight: 500,
            clipPath: "inset(0 calc(70% - 1.3ch) 0 calc(30% - 0.3ch))",
          }}
        >
          <div style={slide}>
            {lit.map((l, i) => (
              <div key={i}>{l}</div>
            ))}
          </div>
        </div>
        <div style={{ position: "absolute", left: "30%", top: -10, bottom: -10, width: 3, background: C.accent }} />
        <div
          style={{
            position: "absolute",
            left: "calc(30% + 10px)",
            top: -34,
            font: `500 ${Math.round(fs * 0.7)}px ${FM}`,
            letterSpacing: "0.1em",
            color: C.accent,
          }}
        >
          TU GRAMY
        </div>
      </div>
    </div>
  );
}
