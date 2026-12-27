import {
  CODELAB_CATALOG,
  LATEST_CODELAB_MODIFIED,
} from "@/codelab/data/catalog";
import { spaceOf } from "@/proxy";
import { ARCADE_GAMES } from "@repo/arcade";
import type { MetadataRoute } from "next";
import { headers } from "next/headers";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const space = spaceOf((await headers()).get("host"));

  if (space === "admin") {
    return [];
  }

  if (space === "codelab") {
    return [
      {
        url: "https://codelab.glosings0n.dev",
        lastModified: LATEST_CODELAB_MODIFIED,
        changeFrequency: "weekly",
        priority: 1.0,
      },
      ...CODELAB_CATALOG.map((item) => ({
        url: `https://codelab.glosings0n.dev/${item.slug}`,
        lastModified: item.dateModified,
        changeFrequency: "monthly" as const,
        priority: 0.9,
      })),
    ];
  }

  if (space === "game") {
    return [
      {
        url: "https://game.glosings0n.dev",
        lastModified: "2026-12-27",
        changeFrequency: "weekly",
        priority: 1.0,
      },
      ...ARCADE_GAMES.map((g) => ({
        url: `https://game.glosings0n.dev/${g.slug}/solo`,
        lastModified: "2026-12-27",
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    ];
  }

  return [
    {
      url: "https://www.glosings0n.dev",
      lastModified: "2026-12-27",
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: "https://www.glosings0n.dev/legal",
      lastModified: "2026-12-27",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://www.glosings0n.dev/privacy",
      lastModified: "2026-12-27",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://www.glosings0n.dev/terms",
      lastModified: "2026-12-27",
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
