/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: []
  },
  experimental: {
    optimizePackageImports: ['framer-motion']
  }
}
module.exports = nextConfig
