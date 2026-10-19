"use client";

import Cal from "@calcom/embed-react";
import { useEffect } from "react";
import { CAL_INLINE, calConfig, initCal } from "@/lib/cal";
import { site } from "@/lib/site";

/** Cal.com inline; udana rezerwacja → zdarzenie booking_success (główna konwersja w GA4). */
export function BookingCalendar() {
  useEffect(() => {
    initCal(CAL_INLINE);
  }, []);

  return (
    <div role="region" aria-label="Kalendarz rezerwacji" className="min-h-[600px] border-2 border-paper bg-paper-raised text-ink">
      <Cal
        namespace={CAL_INLINE}
        calLink={site.calLink}
        config={calConfig}
        style={{ width: "100%", height: "100%", minHeight: 600, overflow: "auto" }}
      />
    </div>
  );
}
