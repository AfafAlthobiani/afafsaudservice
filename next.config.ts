import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  poweredByHeader: false,
  // Only the exact remote images used on the site may go through the image
  // optimizer, so it can't be abused as an open image proxy.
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
        pathname: '/var/site/storage/images/6/6/6/2/4252666-1-ara-SA/4178c68ab4ae-86595.jpg',
      },
    ],
    dangerouslyAllowSVG: false,
  },
  async headers() {
    const isProd = process.env.NODE_ENV === 'production';
    const securityHeaders = [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
      { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
    ];
    if (isProd) {
      // Production only, so the AI Studio dev preview (which frames the app) keeps working.
      securityHeaders.push(
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        {
          key: 'Content-Security-Policy',
          value: [
            "frame-ancestors 'self'",
            "object-src 'none'",
            "base-uri 'self'",
            "form-action 'self'",
            'upgrade-insecure-requests',
          ].join('; '),
        },
      );
    }
    return [{ source: '/:path*', headers: securityHeaders }];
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
