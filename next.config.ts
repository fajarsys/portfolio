import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['localhost:3000'],
  output: 'standalone',
};

export default nextConfig;
