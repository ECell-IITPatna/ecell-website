import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/esummit",
          destination: "https://esummit-org-gamma.vercel.app/esummit",
        },
        {
          source: "/esummit/:path*",
          destination: "https://esummit-org-gamma.vercel.app/esummit/:path*",
        },
      ],
    };
  },
};

export default nextConfig;
