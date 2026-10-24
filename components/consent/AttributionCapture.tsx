"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";

/** Zapamiętuje źródło wizyty przy wejściu na stronę (UTM, gclid, pierwsza podstrona) — patrz lib/attribution. */
export function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
