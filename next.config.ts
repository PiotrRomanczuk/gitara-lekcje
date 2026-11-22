import type { NextConfig } from "next";
import { site } from "./lib/site";
import { assertWaitlistDeliverable } from "./lib/waitlist-guard";

// Pełny grafik bez adresu odbiorcy listy oczekujących = wpisy przepadają; wtedy `next build` ma paść.
assertWaitlistDeliverable({ isScheduleFull: site.isScheduleFull, webhookUrl: process.env.WAITLIST_WEBHOOK_URL });

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // 2026-10-25: tylko dorośli — strona dla młodzieży usunięta. 2026-11-22: w Google zbierała głównie frazy
      // „Praga-Północ”, których strona główna nie przejęła, więc jej adres prowadzi na stronę tej dzielnicy.
      { source: "/lekcje-gitary-dla-mlodziezy", destination: "/lekcje-gitary/praga-polnoc", permanent: true },
    ];
  },
};

export default nextConfig;
