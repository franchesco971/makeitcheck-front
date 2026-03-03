/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['rsuite'],
  output: 'standalone',
  env: {
    REACT_APP_BACKEND_URL: process.env.REACT_APP_BACKEND_URL || 'http://localhost:12800/',
    REACT_APP_API_URL: process.env.REACT_APP_API_URL || 'http://localhost:12800/api/',
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://makeitbook-back/api/:path*', // Utiliser le nom du service Docker
      },
    ]
  },
}

module.exports = nextConfig
