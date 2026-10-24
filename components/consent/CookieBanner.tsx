"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { onConsentBannerOpen, setConsent, useConsent } from "@/lib/consent";

const choice =
  "min-h-12 cursor-pointer border-2 border-ink bg-ink text-[15px] font-semibold text-paper hover:bg-ink-deep";

/** „Akceptuję” i „Odrzucam” są wizualnie równorzędne; na telefonie baner leży nad paskiem rezerwacji. */
export function CookieBanner() {
  const consent = useConsent();
  const [isReopened, setIsReopened] = useState(false);

  useEffect(() => onConsentBannerOpen(() => setIsReopened(true)), []);

  // Na serwerze useConsent() daje "denied", więc baner pojawia się dopiero po hydracji.
  if (consent !== null && !isReopened) return null;

  const choose = (value: "granted" | "denied") => {
    setConsent(value);
    setIsReopened(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Zgoda na cookies"
      className="fixed right-3 bottom-[88px] left-3 z-70 flex flex-col gap-3.5 border-2 border-ink bg-paper-raised p-5 text-ink shadow-card desk:right-auto desk:bottom-6 desk:left-6 desk:w-[400px]"
    >
      <p className="m-0 text-sm leading-[1.55]">
        Używam plików cookies do statystyk (w tym nagrań sesji bez treści formularzy), pomiaru skuteczności reklam Google i wyświetlenia mapy. Możesz je zaakceptować lub odrzucić — strona
        działa w obu przypadkach.
      </p>
      <div className="grid grid-cols-2 gap-2.5">
        <button type="button" className={choice} onClick={() => choose("granted")}>
          Akceptuję
        </button>
        <button type="button" className={choice} onClick={() => choose("denied")}>
          Odrzucam
        </button>
      </div>
      <Link href="/polityka-prywatnosci" className="flex min-h-8 items-center self-start text-sm font-semibold underline">
        Polityka prywatności
      </Link>
    </div>
  );
}
