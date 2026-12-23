import path from "node:path";
import type { NextConfig } from "next";

const root = path.join(import.meta.dirname, "../..");

const host = (value: string) => [{ type: "host" as const, value }];
const ADMIN = host("gh\\..+");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  transpilePackages: ["@repo/ui", "@repo/assets", "@repo/arcade"],
  turbopack: { root },
  outputFileTracingRoot: root,
  async headers() {
    return [
      {
        source: "/:path*",
        has: ADMIN,
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
