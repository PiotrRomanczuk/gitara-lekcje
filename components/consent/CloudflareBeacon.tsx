import Script from "next/script";

const TOKEN = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;

/**
 * Cloudflare Web Analytics: bez cookies i identyfikatorów, więc działa niezależnie od zgody
 * i liczy też osoby, które odrzuciły baner. Przy okazji mierzy Core Web Vitals z prawdziwych wizyt.
 * lazyOnload: skrypt startuje po załadowaniu strony, więc nie konkuruje z pierwszym renderem; metryki
 * i tak trafiają do niego (PerformanceObserver z buforem).
 */
export function CloudflareBeacon() {
  if (!TOKEN) return null;
  return (
    <Script
      src="https://static.cloudflareinsights.com/beacon.min.js"
      strategy="lazyOnload"
      data-cf-beacon={JSON.stringify({ token: TOKEN })}
    />
  );
}
