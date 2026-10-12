"use client";

import { useEffect, useRef, useState } from "react";
import { Piece } from "./Piece";

/** Kadr 1920×1080 lub 1080×1920 skalowany do rozmiaru rodzica (letterbox na tle filmu). */
export function PromoStage({ time, isVertical = false }: { time: number; isVertical?: boolean }) {
  const [scale, setScale] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const W = isVertical ? 1080 : 1920, H = isVertical ? 1920 : 1080;

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.min(el.clientWidth / W, el.clientHeight / H)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [W, H]);

  return (
    <div ref={boxRef} className="absolute inset-0 overflow-hidden bg-ink-deep">
      <div
        style={{ position: "absolute", left: "50%", top: "50%", width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})`, overflow: "hidden" }}
      >
        <Piece T={time} V={isVertical} />
      </div>
    </div>
  );
}
