import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
  async rewrites() {
    return {
      // Standalone animated bouquet page served from public/cicek/index.html
      beforeFiles: [{ source: "/cicek", destination: "/cicek/index.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
