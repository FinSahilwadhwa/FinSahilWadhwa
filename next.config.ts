import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/home-v3.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
