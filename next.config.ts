import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  images: {
    minimumCacheTTL: isDev ? 1 : 14400,
    ...(isDev ? { maximumDiskCacheSize: 0 } : {}),
  },
};

export default nextConfig;
