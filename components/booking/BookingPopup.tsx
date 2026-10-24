"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";
import { bookingConfig, CAL_POPUP, initCal } from "@/lib/cal";
import { site } from "@/lib/site";

/** Linki do kalendarza na stronie (PL i EN) — każdy przycisk „Umów” w serwisie. */
const BOOKING_LINK = /#(rezerwacja|booking)$/;
/** Gdy Cal.com się nie załaduje (blokada, brak sieci), link działa normalnie: przewija do kalendarza. */
const FALLBACK_MS = 4000;

function bookingLink(target: EventTarget | null): HTMLAnchorElement | null {
  const link = (target as Element | null)?.closest?.("a");
  return link && BOOKING_LINK.test(link.getAttribute("href") ?? "") ? link : null;
}

/**
 * Każdy przycisk „Umów” otwiera kalendarz w oknie, zamiast przenosić na dół strony głównej.
 * Bez JS (albo przy kliknięciu z Ctrl/Cmd) zostaje zwykły link do #rezerwacja.
 */
export function BookingPopup() {
  useEffect(() => {
    // Skrypt Cal.com dociągamy dopiero, gdy ktoś najedzie na przycisk — nie przy każdym wejściu na stronę.
    const onHover = (e: PointerEvent) => {
      if (bookingLink(e.target)) initCal(CAL_POPUP);
    };
    const onClick = (e: MouseEvent) => {
      const link = bookingLink(e.target);
      if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      // Faza capture + stopPropagation: inaczej <Link> z Next.js przejdzie na stronę główną, zanim otworzymy okno.
      // Przez to nasłuch w Analytics nie widzi tego kliknięcia, więc cta_click liczymy tutaj.
      e.preventDefault();
      e.stopPropagation();
      track("cta_click", { label: link.textContent?.trim() ?? "" });
      let isOpened = false;
      const fallback = window.setTimeout(() => {
        if (!isOpened) window.location.href = link.href;
      }, FALLBACK_MS);
      initCal(CAL_POPUP).then((cal) => {
        isOpened = true;
        window.clearTimeout(fallback);
        cal("modal", { calLink: site.calLink, config: bookingConfig() });
      });
    };
    document.addEventListener("pointerover", onHover);
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("pointerover", onHover);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}
