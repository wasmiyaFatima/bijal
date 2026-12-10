import type { NextConfig } from "next";

// Pages are still prerendered as static HTML; the server part is only /api/form (Resend).
const nextConfig: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
