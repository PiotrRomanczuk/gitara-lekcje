"use client";

import type { ReactNode } from "react";
import { seekPromo } from "./timeline";

export function SeekButton({ time, className, children }: { time: number; className: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => seekPromo(time)}>
      {children}
    </button>
  );
}
