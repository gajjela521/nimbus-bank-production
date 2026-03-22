/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true
  },
  basePath: '/nimbus-bank-production',
  assetPrefix: '/nimbus-bank-production',
  eslint: {
    ignoreDuringBuilds: true
  }
};

export default nextConfig;
