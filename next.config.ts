import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/shorthand-simplified-app',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
