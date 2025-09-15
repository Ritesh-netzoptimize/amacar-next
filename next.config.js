/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost'],
    unoptimized: true, // For static export if needed
  },
  serverExternalPackages: ['redux-persist'],
  // Enable static export if you want to deploy as static site
  // output: 'export',
  // trailingSlash: true,
  // distDir: 'dist',
}

module.exports = nextConfig
