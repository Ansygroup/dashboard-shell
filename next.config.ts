import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Cloudflare Workers (OpenNext) does not run sharp image optimisation.
  images: { unoptimized: true },
  transpilePackages: ['geist'],
  compiler: { removeConsole: process.env.NODE_ENV === 'production' }
};

export default nextConfig;
