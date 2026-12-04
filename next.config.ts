import type { NextConfig } from "next";

// Static export: the taste-skill gate checks the built page in out/ (--root out).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
