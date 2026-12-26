import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { spaceOf, type Space } from "@/proxy";

const ROBOTS_BY_SPACE: Record<Space, MetadataRoute.Robots> = {
  site: {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://www.glosings0n.dev/sitemap.xml",
  },
  codelab: {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://codelab.glosings0n.dev/sitemap.xml",
  },
  game: {
    rules: { userAgent: "*", allow: "/" },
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
