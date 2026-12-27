import { LeaderboardClient } from "@/game/components/LeaderboardClient";
import { getArcadeGame, normalizeSessionCode } from "@repo/arcade";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata(context: {
  params: Promise<{ game: string; session: string }>;
}): Promise<Metadata> {
  const { game: gameSlug, session } = await context.params;
  const game = getArcadeGame(gameSlug);
  const code = normalizeSessionCode(session);

  if (!game) {
    return {
      title: "Leaderboard | glosings0n Arcade",
      description: "Live event leaderboard on glosings0n Arcade.",
      robots: { index: false, follow: false, noarchive: true, nosnippet: true },
    };
  }

  return {
    title: `${game.titleEn} Leaderboard - #${code} | glosings0n Arcade`,
    description: `Real-time event leaderboard for ${game.titleEn} (#${code}).`,
    robots: { index: false, follow: false, noarchive: true, nosnippet: true },
  };
}

export default async function GameLeaderboardPage(context: {
  params: Promise<{ game: string; session: string }>;
}) {
  const { game, session } = await context.params;
  if (!getArcadeGame(game)) {
    notFound();
  }
  return <LeaderboardClient gameSlug={game} rawSessionCode={session} />;
}
