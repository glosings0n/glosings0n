import { ARCADE_GAMES } from "@repo/arcade";
import { ArcadeHubClient } from "@/game/components/ArcadeHubClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://game.glosings0n.dev",
  },
};

const arcadeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.glosings0n.dev/#person",
      name: "Georges Byona",
      alternateName: ["glosings0n", "@glosings0n"],
      url: "https://www.glosings0n.dev",
      sameAs: [
        "https://github.com/glosings0n",
        "https://linkedin.com/in/glosings0n",
        "https://x.com/glosings0n",
        "https://codelab.glosings0n.dev",
      ],
    },
    {
      "@type": "Organization",
      "@id": "https://www.musantek.com/#organization",
      name: "MusanTek",
      url: "https://www.musantek.com",
    },
    {
      "@type": "WebSite",
      "@id": "https://game.glosings0n.dev/#website",
      url: "https://game.glosings0n.dev",
      name: "glosings0n Arcade",
      inLanguage: ["en", "fr"],
      publisher: { "@id": "https://www.glosings0n.dev/#person" },
      isPartOf: { "@id": "https://www.glosings0n.dev/#website" },
    },
    {
      "@type": "CollectionPage",
      "@id": "https://game.glosings0n.dev/#collection",
      url: "https://game.glosings0n.dev",
      name: "glosings0n Arcade | Interactive Tech Session Warm-Up Games",
      author: { "@id": "https://www.glosings0n.dev/#person" },
      hasPart: ARCADE_GAMES.map((g) => ({
        "@type": "VideoGame",
        name: g.titleEn,
        description: g.taglineEn,
        url: `https://game.glosings0n.dev/${g.slug}/solo`,
        author: { "@id": "https://www.glosings0n.dev/#person" },
      })),
    },
  ],
};

export default function GameHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(arcadeJsonLd) }}
      />
      <ArcadeHubClient />
    </>
  );
}
