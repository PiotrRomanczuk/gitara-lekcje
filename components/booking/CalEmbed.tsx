"use client";

import Cal from "@calcom/embed-react";
import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";
import { bookingConfig, CAL_INLINE, initCal } from "@/lib/cal";
import { site } from "@/lib/site";
import { CalFallback, type FallbackLocale } from "./CalFallback";

/** Po tylu ms bez żadnego zdarzenia z iframe Cal.com pokazujemy zapasowy blok. */
export const CAL_LOAD_TIMEOUT_MS = 8000;

/** Cal.com inline; udana rezerwacja → zdarzenie booking_success (główna konwersja w GA4), źródło wizyty w metadanych. */
export default function CalEmbed({ locale = "pl" }: { locale?: FallbackLocale }) {
  const [config] = useState(bookingConfig);
  const [isFailed, setIsFailed] = useState(false);

  useEffect(() => {
    let isLoaded = false;
    const timer = setTimeout(() => {
      if (isLoaded) return;
      setIsFailed(true);
      track("calendar_error", { placement: "inline", reason: "timeout" });
    }, CAL_LOAD_TIMEOUT_MS);
    // Dowolne zdarzenie z iframe = kalendarz żyje. Zablokowany app.cal.com nie wyśle żadnego.
    initCal(CAL_INLINE)
      .then((cal) => {
        cal("on", {
          action: "*",
          callback: () => {
            isLoaded = true;
            clearTimeout(timer);
            setIsFailed(false);
          },
        });
      })
      .catch(() => {});
    return () => clearTimeout(timer);
  }, []);

  // Po limicie czasu pokazujemy zapas, ale <Cal> zostaje w DOM (ukryty): wolne łącze może dowieźć kalendarz później,
  // wtedy zdarzenie z iframe chowa zapas. Pusty iframe (min. 600 px) widoczny wypychałby blok poza ekran.
  return (
    <>
      {isFailed ? <CalFallback locale={locale} /> : null}
      <div className={isFailed ? "hidden" : undefined}>
        <Cal
          namespace={CAL_INLINE}
          calLink={site.calLink}
          config={config}
          style={{ width: "100%", height: "100%", minHeight: 600, overflow: "auto" }}
        />
      </div>
    </>
  );
}
