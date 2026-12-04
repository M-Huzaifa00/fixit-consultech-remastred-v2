import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    // The old WordPress careers page. statusCode 301 (not `permanent`, which sends 308).
    return [{ source: "/career-2", destination: "/careers", statusCode: 301 }];
  },
};

export default nextConfig;
