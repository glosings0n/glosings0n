import { SessionPlayerClient } from "@/game/components/SessionPlayerClient";
import { getArcadeGame, normalizeSessionCode } from "@repo/arcade";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata(context: {
  params: Promise<{ game: string; session: string }>;
}): Promise<Metadata> {
  const { game: gameSlug, session } = await context.params;
  const game = getArcadeGame(gameSlug);
  const code = normalizeSessionCode(session);
  const isSolo = code === "solo";

  if (!game) {
    return {
      title: "Game not found | glosings0n Arcade",
      description: "The requested game was not found on glosings0n Arcade.",
      robots: { index: false, follow: false },
    };
  }

  if (isSolo) {
    const url = `https://game.glosings0n.dev/${game.slug}/solo`;
    const title = `${game.titleEn} - Solo | glosings0n Arcade`;
    return {
      title,
      description: game.taglineEn,
      alternates: { canonical: url },
      robots: { index: true, follow: true },
      openGraph: {
        title,
        description: game.taglineEn,
        url,
        siteName: "glosings0n Arcade",
        type: "website",
        images: [
          {
            url: "https://www.glosings0n.dev/assets/og-image.jpg",
            width: 1200,
            height: 630,
            alt: title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        site: "@glosings0n",
        creator: "@glosings0n",
        title,
        description: game.taglineEn,
        images: ["https://www.glosings0n.dev/assets/og-image.jpg"],
      },
    };
  }

  return {
    title: `${game.titleEn} - #${code} | glosings0n Arcade`,
    description: game.taglineEn,
    robots: { index: false, follow: false, noarchive: true, nosnippet: true },
  };
}

export default async function GameSessionPage(context: {
  params: Promise<{ game: string; session: string }>;
}) {
  const { game, session } = await context.params;
  if (!getArcadeGame(game)) {
    notFound();
  }
  return <SessionPlayerClient gameSlug={game} rawSessionCode={session} />;
}
