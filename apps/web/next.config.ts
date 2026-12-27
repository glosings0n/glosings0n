import path from "node:path";
import type { NextConfig } from "next";

const root = path.join(import.meta.dirname, "../..");

const host = (value: string) => [{ type: "host" as const, value }];
const ADMIN = host("gh\\..+");
const APEX = host("glosings0n\\.dev");

const FIREBASE_AUTH_HOST = "https://glosings0n.firebaseapp.com";

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "script-src 'self' 'unsafe-inline' https://apis.google.com https://va.vercel-scripts.com https://www.google.com https://www.gstatic.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.glosings0n.dev https://lh3.googleusercontent.com",
  "font-src 'self' data:",
  "connect-src 'self' https://*.googleapis.com https://*.firebaseio.com wss://*.firebaseio.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://firestore.googleapis.com https://firebaseappcheck.googleapis.com https://www.google.com https://vitals.vercel-insights.com https://va.vercel-scripts.com",
  "frame-src 'self' https://www.glosings0n.dev https://glosings0n.firebaseapp.com https://accounts.google.com https://www.google.com",
  "worker-src 'self' blob:",
  "upgrade-insecure-requests",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin-allow-popups",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  transpilePackages: ["@repo/ui", "@repo/assets", "@repo/arcade"],
  turbopack: { root },
  outputFileTracingRoot: root,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: APEX,
        destination: "https://www.glosings0n.dev/:path*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/__/auth/:path*",
        destination: `${FIREBASE_AUTH_HOST}/__/auth/:path*`,
      },
      {
        source: "/__/firebase/init.json",
        destination: `${FIREBASE_AUTH_HOST}/__/firebase/init.json`,
      },
    ];
  },
  async headers() {
    return [
      {
        // Exclude /__/auth/* so Firebase OAuth popup handler is never blocked by CSP/COOP.
        source: "/((?!__/auth/).*)",
        headers: SECURITY_HEADERS,
      },
      {
        source: "/:path*",
        has: ADMIN,
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive, nosnippet",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
