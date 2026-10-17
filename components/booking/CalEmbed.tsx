"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import { track } from "@/lib/analytics";
import { site } from "@/lib/site";

const NAMESPACE = "gitara-lekcja";

/** Cal.com inline; udana rezerwacja → zdarzenie booking_success (główna konwersja w GA4). */
export default function CalEmbed() {
  useEffect(() => {
    let isActive = true;
    getCalApi({ namespace: NAMESPACE }).then((cal) => {
      if (!isActive) return;
      cal("ui", { theme: "light", cssVarsPerTheme: { light: { "cal-brand": "#C42F17" }, dark: {} }, hideEventTypeDetails: false });
      cal("on", { action: "bookingSuccessfulV2", callback: () => track("booking_success") });
    });
    return () => {
      isActive = false;
    };
  }, []);

  return (
    <Cal
      namespace={NAMESPACE}
      calLink={site.calLink}
      config={{ layout: "month_view" }}
      style={{ width: "100%", height: "100%", minHeight: 600, overflow: "auto" }}
    />
  );
}
