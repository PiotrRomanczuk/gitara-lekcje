"use client";

import Cal from "@calcom/embed-react";
import { useEffect, useState } from "react";
import { bookingConfig, CAL_INLINE, initCal } from "@/lib/cal";
import { site } from "@/lib/site";

/** Cal.com inline; udana rezerwacja → zdarzenie booking_success (główna konwersja w GA4), źródło wizyty w metadanych. */
export default function CalEmbed() {
  const [config] = useState(bookingConfig);
  useEffect(() => {
    initCal(CAL_INLINE);
  }, []);

  return (
    <Cal
      namespace={CAL_INLINE}
      calLink={site.calLink}
      config={config}
      style={{ width: "100%", height: "100%", minHeight: 600, overflow: "auto" }}
    />
  );
}
