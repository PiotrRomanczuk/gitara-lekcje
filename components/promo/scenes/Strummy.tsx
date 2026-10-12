import { C, FD, FS, M, stepRects, type SceneProps } from "../motion";
import { Label, Rise, Stamp } from "../parts";
import { Phone } from "./Phone";

/** 4. Strummy — kolumna kroku 3 rozszerza się w ekran, telefon wjeżdża na sprężynie. */
export function Strummy({ T, V, W, H, P, s }: SceneProps) {
  const R = stepRects(V, W, P)[2], ex = M.enter(T, s - 0.625, 0.625), k = 1 - ex;
  const ins = [R.y * k, (W - R.x - R.w) * k, (H - R.y - R.h) * k, R.x * k].map((v) => v.toFixed(1) + "px").join(" ");
  const L = V ? { px: (W - 440) / 2, py: 880, hy: 220, hs: 150, sy: 560 } : { px: 1260, py: 90, hy: 270, hs: 160, sy: 620 };
  const FL = s + 2.5;
  const rise = M.spring(T, s, 1.6, 7);
  const fy = (1 - rise) * 1200 + 6 * Math.sin((2 * Math.PI * (T - s)) / 2.5) * M.enter(T, s + 0.6, 0.6);
  const zoom = 1 + 0.12 * M.enter(T, s + 2.0, 0.9);
  return (
    <div style={{ position: "absolute", inset: 0, background: C.ink, clipPath: `inset(${ins})` }}>
      <Label T={T} at={s} n="03" text="Aplikacja Strummy" color={C.paper} fs={V ? 24 : 22} style={{ left: P, top: V ? 140 : 180 }} />
      <div
        style={{
          position: "absolute",
          left: P,
          top: L.hy,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 10,
          font: `900 ${L.hs}px/0.9 ${FD}`,
        }}
      >
        <Stamp T={T} at={s + 0.625} style={{ color: C.paper }}>
          NIC NIE GINIE
        </Stamp>
        <Stamp T={T} at={s + 0.9375} style={{ color: C.hl }}>
          W ZESZYCIE
        </Stamp>
      </div>
      <Rise
        T={T}
        at={s + 1.5625}
        style={{ position: "absolute", left: P, top: L.sy, maxWidth: V ? W - 2 * P : 860, font: `400 ${V ? 34 : 38}px/1.45 ${FS}`, color: C.soft }}
      >
        Po każdej lekcji dostajesz osobistą notatkę i plan ćwiczeń. Widzisz też, ile piosenek już grasz.
      </Rise>
      <div
        style={{
          position: "absolute",
          left: L.px,
          top: L.py,
          transform: `translateY(${fy.toFixed(1)}px) scale(${zoom.toFixed(4)})`,
          transformOrigin: V ? "50% 70%" : "60% 62%",
        }}
      >
        <Phone T={T} FL={FL} />
      </div>
    </div>
  );
}
