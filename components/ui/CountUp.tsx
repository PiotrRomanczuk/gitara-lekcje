"use client";

import { useLayoutEffect, useRef } from "react";

type Props = { value: string; durationMs?: number; delayMs?: number };

/**
 * Odlicza liczbę na początku tekstu („120 zł”, „13+”) od zera. Serwer renderuje wartość końcową
 * (SEO, brak JS); animacja zapisuje tekst bezpośrednio w DOM, bez ponownego renderu Reacta.
 */
export function CountUp({ value, durationMs = 900, delayMs = 0 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\d+)(.*)$/);
    if (!el || !match || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = Number(match[1]);
    const suffix = match[2];
    let frame = 0;
    el.textContent = `0${suffix}`;
    const start = performance.now() + delayMs;
    const tick = (now: number) => {
      const progress = Math.min(Math.max((now - start) / durationMs, 0), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, durationMs, delayMs]);

  return <span ref={ref}>{value}</span>;
}
