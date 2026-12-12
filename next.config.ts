import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Only allow the exact remote images the site uses. A wildcard on a public
  // upload host (e.g. i.imgur.com/**) lets anyone push attacker-chosen files
  // through the server-side image optimizer.
  images: {
    remotePatterns: [
      ...[
        '/sD9iVJr.jpeg',
        '/xPfHVgu.png',
        '/VFCVLrn.png',
        '/memaUyt.png',
        '/Ucv9ZHJ.png',
        '/gwW146J.png',
      ].map((pathname) => ({
        protocol: 'https' as const,
        hostname: 'i.imgur.com',
        port: '',
        pathname,
      })),
      {
        protocol: 'https',
        hostname: 'saudipedia.com',
        port: '',
        pathname: '/var/site/storage/images/**',
      },
    ],
    dangerouslyAllowSVG: false,
  },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
//   output: 'standalone',
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
