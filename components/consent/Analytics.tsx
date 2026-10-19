"use client";

import Script from "next/script";
import { useEffect } from "react";
import { track } from "@/lib/analytics";
import { useConsent } from "@/lib/consent";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/**
 * GA4 ładuje się dopiero po zgodzie (Consent Mode v2: wszystko „denied”, a analityka
 * przełączana na „granted”). Kliknięcia w rezerwację i telefon liczone jednym nasłuchem.
 */
export function Analytics() {
  const consent = useConsent();
  const isEnabled = Boolean(GA_ID) && consent === "granted";

  useEffect(() => {
    // Wycofanie zgody w trakcie wizyty: gtag zostaje w pamięci, ale przestaje zapisywać cookies.
    if (consent === "denied") window.gtag?.("consent", "update", { analytics_storage: "denied" });
  }, [consent]);

  useEffect(() => {
    if (!isEnabled) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest("a");
      const href = link?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) track("phone_click");
      else if (/#(rezerwacja|booking)$/.test(href)) track("cta_click", { label: link?.textContent?.trim() ?? "" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [isEnabled]);

  if (!isEnabled) return null;
  return (
    <>
      <Script id="ga-consent" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
gtag('consent','update',{analytics_storage:'granted'});
gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
    </>
  );
}
