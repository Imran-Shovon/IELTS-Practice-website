import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir:
    process.env.PREPARATION_TEST_SERVER === "true"
      ? ".next/preparation-test-server"
      : ".next",
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
