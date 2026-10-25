import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // 2026-10-25: tylko dorośli — strona dla młodzieży usunięta, jej ruch z Google trafia na stronę główną.
      { source: "/lekcje-gitary-dla-mlodziezy", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
