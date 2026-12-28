import type { NextConfig } from "next";

// KN_COVERAGE=1 builds a separate copy with browser source maps, for `npm run coverage`.
const coverage = process.env.KN_COVERAGE === "1";

const nextConfig: NextConfig = {
  ...(coverage ? { distDir: ".next-coverage", productionBrowserSourceMaps: true } : {}),
  async headers() {
    return [
      {
        // Let any project's CLI fetch registry items.
        source: "/r/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Cache-Control", value: "public, max-age=300, s-maxage=3600" },
        ],
      },
    ];
  },
};

export default nextConfig;
