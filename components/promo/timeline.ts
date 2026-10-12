// Oś czasu filmu: sceny co 5 s (dwa takty przy 96 BPM), film odtwarzany 2 razy, potem stoi na ostatniej klatce.

export const SCENES = [
  { name: "Hak", dur: 5 },
  { name: "Kim jestem", dur: 5 },
  { name: "Lekcje", dur: 5 },
  { name: "Strummy", dur: 5 },
  { name: "Konkrety", dur: 5 },
  { name: "CTA", dur: 5 },
] as const;

export type SceneName = (typeof SCENES)[number]["name"];

export const DURATION = SCENES.reduce((a, s) => a + s.dur, 0);
export const PLAY_TIMES = 2;
export const FPS = 60;

/** Start każdej sceny w sekundach filmu. */
export const CUES = SCENES.reduce(
  (acc, s, i) => ({ ...acc, [s.name]: i === 0 ? 0 : acc[SCENES[i - 1].name] + SCENES[i - 1].dur }),
  {} as Record<SceneName, number>,
);

/** Kadr pod reduced motion: pełny napis haka, bez ruchu. */
export const STILL_TIME = 2.2;

const SEEK_EVENT = "promo:seek";

/** Przewija odtwarzacz do danej sekundy (z przycisków storyboardu i cue sheetu) i przewija stronę do góry. */
export function seekPromo(time: number) {
  window.dispatchEvent(new CustomEvent<number>(SEEK_EVENT, { detail: time }));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function onPromoSeek(handler: (time: number) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<number>).detail);
  window.addEventListener(SEEK_EVENT, listener);
  return () => window.removeEventListener(SEEK_EVENT, listener);
}

export function formatTime(t: number) {
  return t.toFixed(2).replace(".", ",") + " s";
}
