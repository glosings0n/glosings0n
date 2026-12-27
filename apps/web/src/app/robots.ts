import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { spaceOf, type Space } from "@/proxy";

const PUBLIC_GEO_RULES: MetadataRoute.Robots["rules"] = [
  {
    userAgent: [
      "OAI-SearchBot",
      "ChatGPT-User",
      "PerplexityBot",
      "Claude-SearchBot",
    ],
    allow: "/",
  },
  {
    userAgent: ["GPTBot", "CCBot", "ClaudeBot", "Bytespider"],
    disallow: "/",
  },
  {
    userAgent: "*",
    allow: "/",
  },
];

const ROBOTS_BY_SPACE: Record<Space, MetadataRoute.Robots> = {
  site: {
    rules: PUBLIC_GEO_RULES,
    sitemap: "https://www.glosings0n.dev/sitemap.xml",
  },
  codelab: {
    rules: PUBLIC_GEO_RULES,
    sitemap: "https://codelab.glosings0n.dev/sitemap.xml",
  },
  game: {
    rules: PUBLIC_GEO_RULES,
    sitemap: "https://game.glosings0n.dev/sitemap.xml",
  },
  admin: {
    rules: { userAgent: "*", disallow: "/" },
  },
};

export default async function robots(): Promise<MetadataRoute.Robots> {
  const space = spaceOf((await headers()).get("host"));
  return ROBOTS_BY_SPACE[space];
}
