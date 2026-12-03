import { CODELAB_CATALOG } from "@/data/catalog";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://codelab.glosings0n.dev/",
      lastModified: "2026-12-03",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...CODELAB_CATALOG.map((item) => ({
      url: `https://codelab.glosings0n.dev/${item.slug}`,
      lastModified: item.dateModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
