import { SessionPlayerClient } from "@/game/components/SessionPlayerClient";
import { getArcadeGame, normalizeSessionCode } from "@repo/arcade";
import type { Metadata } from "next";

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
    return {
      title: `${game.titleEn} - Solo | glosings0n Arcade`,
      description: game.taglineEn,
      alternates: { canonical: url },
      robots: { index: true, follow: true },
      openGraph: {
        title: `${game.titleEn} - Solo | glosings0n Arcade`,
        description: game.taglineEn,
        url,
        siteName: "glosings0n Arcade",
        type: "website",
      },
    };
  }

  return {
    title: `${game.titleEn} - #${code} | glosings0n Arcade`,
    description: game.taglineEn,
    robots: { index: false, follow: false },
  };
}

export default async function GameSessionPage(context: {
  params: Promise<{ game: string; session: string }>;
}) {
  const { game, session } = await context.params;
  return <SessionPlayerClient gameSlug={game} rawSessionCode={session} />;
}
