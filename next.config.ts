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
      // 2026-10-25: tylko dorośli — strona dla młodzieży usunięta, jej ruch z Google trafia na stronę główną.
      { source: "/lekcje-gitary-dla-mlodziezy", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
