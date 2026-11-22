import type { NextConfig } from "next";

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
