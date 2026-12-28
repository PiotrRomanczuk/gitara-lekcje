"use client";

import Script from "next/script";
import { useEffect } from "react";
import { ADS_ID, isAdsEnabled } from "@/lib/ads";
import { track } from "@/lib/analytics";
import { useConsent } from "@/lib/consent";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
/** gtag.js ładuje się z identyfikatorem GA4, a gdy go nie ma — z identyfikatorem Google Ads. */
const TAG_ID = GA_ID ?? (isAdsEnabled ? ADS_ID : undefined);
/** Pomiar reklam (ad_storage, ad_user_data) tylko gdy jest konto Ads; personalizacja reklam zawsze wyłączona. */
const grantedAds = isAdsEnabled ? ",ad_storage:'granted',ad_user_data:'granted'" : "";
const configs = [GA_ID, isAdsEnabled ? ADS_ID : undefined].filter(Boolean).map((id) => `gtag('config','${id}');`).join("");

/**
 * GA4 i tag Google Ads ładują się dopiero po zgodzie (Consent Mode v2: wszystko „denied”, a analityka
 * i pomiar reklam przełączane na „granted”). Kliknięcia w rezerwację i telefon liczone jednym nasłuchem.
 */
export function Analytics() {
  const consent = useConsent();
  const isEnabled = Boolean(TAG_ID) && consent === "granted";

  useEffect(() => {
    // Wycofanie zgody w trakcie wizyty: gtag zostaje w pamięci, ale przestaje zapisywać cookies.
    if (consent !== "denied") return;
    window.gtag?.("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied" });
  }, [consent]);

  useEffect(() => {
    if (!isEnabled) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest("a");
      const href = link?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) track("phone_click");
      else if (href.startsWith("sms:")) track("sms_click");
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
gtag('consent','update',{analytics_storage:'granted'${grantedAds}});
gtag('js',new Date());${configs}`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${TAG_ID}`} strategy="afterInteractive" />
    </>
  );
}
