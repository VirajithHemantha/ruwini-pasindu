/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: false,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'wanderadl.arcadier.io',
      },
      {
        protocol: 'https',
        hostname: 'monarchimperial.lk',
      }
    ],
  },
}

export default nextConfig
