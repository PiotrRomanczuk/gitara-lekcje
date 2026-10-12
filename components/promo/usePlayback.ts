"use client";

import { useEffect, useRef, useState } from "react";
import { DURATION, FPS, PLAY_TIMES, STILL_TIME, onPromoSeek } from "./timeline";

const clampTime = (t: number) => Math.max(0, Math.min(DURATION, t));

/**
 * Zegar filmu: rAF, odtwarzanie PLAY_TIMES razy, skróty klawiszowe i zdarzenie seek.
 * hasKeyboard = false dla filmu osadzonego w stronie (spacja i strzałki mają przewijać stronę).
 */
export function usePlayback({ hasKeyboard = true }: { hasKeyboard?: boolean } = {}) {
  const [time, setTimeState] = useState(0);
  const [isPlaying, setPlayingState] = useState(true);
  const timeRef = useRef(0);
  const playingRef = useRef(true);
  const passes = useRef(0);
  const checkedMotion = useRef(false);

  // Ref zmienia się od razu — klatka rAF zaplanowana przed pauzą/seekiem nie przesunie już czasu.
  const setPlaying = (p: boolean) => {
    playingRef.current = p;
    setPlayingState(p);
  };

  const setTime = (t: number) => {
    timeRef.current = clampTime(t);
    setTimeState(timeRef.current);
  };

  useEffect(() => {
    if (!isPlaying) return;
    let last: number | null = null;
    let raf = 0;
    const step = (ts: number) => {
      if (!playingRef.current) return;
      if (!checkedMotion.current) {
        checkedMotion.current = true;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setPlaying(false);
          setTime(STILL_TIME);
          return;
        }
      }
      const next = timeRef.current + (last == null ? 0 : (ts - last) / 1000);
      last = ts;
      if (next < DURATION) {
        setTime(next);
      } else if (++passes.current < PLAY_TIMES) {
        setTime(next % DURATION);
      } else {
        setTime(DURATION);
        setPlaying(false);
        return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying]);

  function togglePlay() {
    if (isPlaying) return setPlaying(false);
    passes.current = 0;
    if (timeRef.current >= DURATION) setTime(0);
    setPlaying(true);
  }

  useEffect(() => {
    if (!hasKeyboard) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const t = timeRef.current;
      if (e.code === "Space" && tag !== "BUTTON") {
        e.preventDefault();
        togglePlay();
      } else if (e.code === "ArrowLeft" || e.code === "ArrowRight") {
        setTime(t + (e.code === "ArrowLeft" ? -1 : 1) * (e.shiftKey ? 1 : 0.1));
      } else if (e.key === "," || e.key === ".") {
        e.preventDefault();
        setPlaying(false);
        setTime(Math.round(t * FPS) / FPS + (e.key === "." ? 1 : -1) / FPS);
      } else if (e.key === "0" || e.code === "Home") {
        setTime(0);
      }
    };
    window.addEventListener("keydown", onKey);
    const offSeek = onPromoSeek((t) => {
      setPlaying(false);
      setTime(t);
    });
    return () => {
      window.removeEventListener("keydown", onKey);
      offSeek();
    };
  });

  return { time, isPlaying, togglePlay, seek: setTime, restart: () => setTime(0) };
}
