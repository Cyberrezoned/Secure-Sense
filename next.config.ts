import path from 'node:path';
import type {NextConfig} from 'next';

// Applied to production builds only: the development server needs eval.
// Inline scripts are allowed because Next, the theme script and the structured
// data are inline; a nonce policy would force every page to render per request.
// Images allow any https origin because news images come from publishers.
// Course accounts talk to the Cloudflare Worker from the browser.
const cloudflareAuthOrigin = process.env.NEXT_PUBLIC_CLOUDFLARE_AUTH_URL
  ? ` ${new URL(process.env.NEXT_PUBLIC_CLOUDFLARE_AUTH_URL).origin}`
  : ' https://api.zeenthecyber.online';

const contentSecurityPolicy = [
  "default-src 'self'",
  // Cloudflare, in front of the domain, adds its own analytics script.
  "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `connect-src 'self' https://va.vercel-scripts.com https://vitals.vercel-insights.com https://cloudflareinsights.com${cloudflareAuthOrigin}`,
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const nextConfig: NextConfig = {
  // Do not re-enable `typescript.ignoreBuildErrors`. It was on, and it hid the
  // Next 16 change that made route `params` a Promise — every blog article
  // 404'd in production and the build still passed.
  // Pin the app root: cloudflare/backend has its own package-lock.json, which
  // otherwise confuses Turbopack's root detection and breaks next/font.
  turbopack: { root: path.resolve(__dirname) },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          ...(process.env.NODE_ENV === 'production' ? [{ key: 'Content-Security-Policy', value: contentSecurityPolicy }] : []),
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        // The services page became the Cybersecurity practice page in the
        // Sule Zeen rebrand. Permanent so inbound links and any existing
        // index entries consolidate on one URL instead of two identical ones.
        source: '/services',
        destination: '/cybersecurity',
        statusCode: 301,
      },
      // Three focused brands: the training and supply chain businesses were
      // renamed, and each business now has its own contact page. Query values
      // and #sections carry over.
      { source: '/supply-chain/:path*', destination: '/logistics/:path*', statusCode: 301 },
      { source: '/studio/:path*', destination: '/academy/:path*', statusCode: 301 },
      { source: '/contact', has: [{ type: 'query', key: 'securityReview' }], destination: '/cybersecurity/contact', statusCode: 301 },
      { source: '/contact', has: [{ type: 'query', key: 'studioPath' }], destination: '/academy/contact', statusCode: 301 },
    ];
  },
};

export default nextConfig;
