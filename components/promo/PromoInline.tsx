"use client";

import { useSyncExternalStore } from "react";
import { PromoStage } from "./PromoStage";
import { DURATION } from "./timeline";
import { usePlayback } from "./usePlayback";

// Telefon = kadr pionowy 9:16; próg zgodny z klasą sm: w ramce filmu (components/home/About.tsx).
const MOBILE_QUERY = "(max-width: 639px)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

const isMobile = () => window.matchMedia(MOBILE_QUERY).matches;

/** Film promo osadzony w stronie: startuje sam po zamontowaniu, bez globalnych skrótów klawiszowych. */
export function PromoInline() {
  const { time, isPlaying, togglePlay } = usePlayback({ hasKeyboard: false });
  const isEnded = !isPlaying && time >= DURATION;
  const isVertical = useSyncExternalStore(subscribe, isMobile, () => false);

  return (
    <div className="relative size-full">
      <div role="img" aria-label="Film: lekcje gitary dla dorosłych na Pradze-Północ, 30 sekund" className="absolute inset-0">
        <PromoStage time={time} isVertical={isVertical} />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1 bg-ink-deep/60">
        <div className="h-full origin-left bg-accent" style={{ transform: `scaleX(${time / DURATION})` }} />
      </div>
      <button
        type="button"
        onClick={togglePlay}
        className="absolute right-3 bottom-4 min-h-11 bg-ink-deep/80 px-3 font-mono text-xs font-medium tracking-[0.08em] text-paper uppercase hover:bg-ink-deep"
      >
        {isPlaying ? "Pauza" : isEnded ? "Jeszcze raz" : "Odtwórz"}
      </button>
    </div>
  );
}
