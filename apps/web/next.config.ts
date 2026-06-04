import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/dashboard/:path*",
        destination: "http://localhost:3001/dashboard/:path*",
      },
      {
        source: "/dashboard",
        destination: "http://localhost:3001/dashboard",
      },
    ];
  },
};

export default nextConfig;
