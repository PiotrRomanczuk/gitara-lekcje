"use client";

import { useState } from "react";
import { PromoStage } from "./PromoStage";
import { CUES, DURATION, SCENES, formatTime } from "./timeline";
import { usePlayback } from "./usePlayback";

type Format = "16:9" | "9:16";

const btn =
  "min-h-11 border-2 border-ink-soft/40 px-3 font-mono text-[13px] tracking-[0.06em] text-paper uppercase hover:border-paper aria-pressed:border-highlight aria-pressed:text-highlight";

/** Odtwarzacz promo: kadr 1920×1080 lub 1080×1920 skalowany do okna, pasek sterowania pod spodem. */
export function PromoPlayer() {
  const [format, setFormat] = useState<Format>("16:9");
  const { time, isPlaying, togglePlay, seek, restart } = usePlayback();

  return (
    <div className="flex h-svh min-h-[560px] flex-col bg-ink-deep">
      <div className="relative flex-1" aria-label={`Podgląd filmu promo ${format}`} role="img">
        <PromoStage time={time} isVertical={format === "9:16"} />
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t-2 border-ink-rule px-4 py-2">
        <button type="button" className={btn} onClick={togglePlay}>
          {isPlaying ? "Pauza" : "Odtwórz"}
        </button>
        <button type="button" className={btn} onClick={restart}>
          Od początku
        </button>
        <input
          type="range"
          min={0}
          max={DURATION}
          step={1 / 60}
          value={time}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Pozycja w filmie"
          className="min-w-[160px] flex-1 accent-accent"
        />
        <span className="w-[96px] text-right font-mono text-[13px] text-ink-soft tabular-nums">{formatTime(time)}</span>
        <span className="hidden font-mono text-[13px] text-ink-soft uppercase desk:inline">
          {SCENES.findLast((s) => time >= CUES[s.name])?.name}
        </span>
        <div className="flex gap-2" role="group" aria-label="Format kadru">
          {(["16:9", "9:16"] as const).map((f) => (
            <button key={f} type="button" className={btn} aria-pressed={format === f} onClick={() => setFormat(f)}>
              {f}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
