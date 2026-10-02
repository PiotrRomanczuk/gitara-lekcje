import type { CSSProperties } from "react";

/** Klasy przycisków z System.dc.html (stany: zwykły, najechany z drganiem, wciśnięty, focus). */
const base =
  "inline-flex items-center justify-center text-center font-semibold uppercase tracking-[0.04em] no-underline transition-colors";

export const btn = {
  primary: `${base} min-h-14 px-7 text-[17px] bg-accent text-white hover:bg-accent-hover hover:text-white motion-safe:hover:animate-strum active:translate-y-0.5 active:bg-accent-active`,
  secondary: `${base} min-h-14 px-[26px] text-[17px] border-2 border-ink text-ink hover:bg-paper-hover hover:text-ink active:translate-y-0.5 active:bg-line`,
  ink: `${base} min-h-12 px-5 bg-ink text-paper hover:bg-ink-deep hover:text-paper motion-safe:hover:animate-strum`,
} as const;

export const card = "motion-lift bg-paper-raised border-2 border-ink shadow-card p-7 flex flex-col gap-3.5";

export const label = "font-mono text-[13px] font-medium uppercase tracking-[0.1em]";

export const h2 = "m-0 font-display text-display-2 font-black uppercase text-balance";

export const h3Display = "m-0 font-display text-4xl leading-none font-black uppercase";

/** Opóźnienie dla klasy motion-rise (kolejne elementy wchodzą po sobie). */
export const riseDelay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;
