import type { NextConfig } from "next";

// Hostinger builds with Webpack (`next build --webpack`); no Turbopack config here.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
