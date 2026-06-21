import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['192.168.79.169', 'localhost:3000'],
  output: 'standalone',
};

export default nextConfig;
