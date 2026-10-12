import type { ReactNode } from "react";
import { C } from "./motion";
import { Cta } from "./scenes/Cta";
import { Facts } from "./scenes/Facts";
import { Hero } from "./scenes/Hero";
import { Hook } from "./scenes/Hook";
import { Steps } from "./scenes/Steps";
import { Strummy } from "./scenes/Strummy";
import { CUES } from "./timeline";

/** Ujęcie widoczne między dwoma czasami; dzieci zostają zamontowane (zdjęcie nie wczytuje się od nowa). */
function Shot({ T, from, to = Infinity, children }: { T: number; from: number; to?: number; children: ReactNode }) {
  const isOn = T >= from && T < to;
  return <div style={{ position: "absolute", inset: 0, visibility: isOn ? "visible" : "hidden" }}>{children}</div>;
}

/** Cały film jako jedno drzewo — czysta funkcja T. Sceny zachodzą na siebie przy przejściach. */
export function Piece({ T, V }: { T: number; V: boolean }) {
  const W = V ? 1080 : 1920, H = V ? 1920 : 1080, P = V ? 72 : 120;
  const S = [CUES.Hak, CUES["Kim jestem"], CUES.Lekcje, CUES.Strummy, CUES.Konkrety, CUES.CTA];
  const c = { T, V, W, H, P };
  return (
    <div style={{ position: "absolute", inset: 0, background: C.deep, overflow: "hidden" }}>
      <Shot T={T} from={S[0]} to={S[1] + 0.05}>
        <Hook {...c} s={S[0]} next={S[1]} />
      </Shot>
      <Shot T={T} from={S[1] - 0.6} to={S[2] + 0.05}>
        <Hero {...c} s={S[1]} />
      </Shot>
      <Shot T={T} from={S[2] - 0.55} to={S[3] + 0.05}>
        <Steps {...c} s={S[2]} next={S[3]} />
      </Shot>
      <Shot T={T} from={S[3] - 0.625} to={S[4] + 0.05}>
        <Strummy {...c} s={S[3]} />
      </Shot>
      <Shot T={T} from={S[4] - 0.625} to={S[5] + 0.1}>
        <Facts {...c} s={S[4]} />
      </Shot>
      <Shot T={T} from={S[5] - 0.625}>
        <Cta {...c} s={S[5]} />
      </Shot>
    </div>
  );
}
