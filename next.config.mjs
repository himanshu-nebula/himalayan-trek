/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: {},
  // Allow HMR WebSocket connections from E2B sandbox URLs.
  // Without this, Next.js blocks cross-origin dev resource requests
  // and file edits won't hot-reload in the preview iframe.
  allowedDevOrigins: ['*.e2b.app'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // Allow iframe embedding from Design-Bot preview
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors *",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
