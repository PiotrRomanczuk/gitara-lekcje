"use client";

import Script from "next/script";
import { useEffect } from "react";
import { useConsent } from "@/lib/consent";

/** Identyfikator projektu z clarity.microsoft.com → Settings → Overview (np. `abc123xyz0`). */
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;
const isClarityConfigured = Boolean(CLARITY_ID && /^[a-z0-9]{6,16}$/i.test(CLARITY_ID));

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
  }
}

/**
 * Microsoft Clarity (nagrania sesji, mapy kliknięć) — jak GA4 ładuje się dopiero po zgodzie.
 * Consent API v2 jest wymagane dla odwiedzin z EOG; bez niego Clarity działa bez cookies i nie skleja sesji.
 * Pola formularzy Clarity maskuje domyślnie.
 */
export function Clarity() {
  const consent = useConsent();
  const isEnabled = isClarityConfigured && consent === "granted";

  useEffect(() => {
    // Wycofanie zgody w trakcie wizyty: Clarity kasuje swoje cookies i przestaje nagrywać.
    if (consent === "denied") window.clarity?.("consent", false);
  }, [consent]);

  if (!isEnabled) return null;
  return (
    // Nie `id="clarity"`: element o tym id staje się `window.clarity` i snippet uznaje, że Clarity już działa.
    <Script id="ms-clarity-init" strategy="lazyOnload">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window,document,"clarity","script","${CLARITY_ID}");
window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'});`}
    </Script>
  );
}
