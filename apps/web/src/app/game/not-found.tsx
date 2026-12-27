import { NotFoundView } from "@/lib/NotFoundView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Game not found | glosings0n Arcade",
  description: "The requested game or session does not exist on game.glosings0n.dev.",
  robots: { index: false, follow: false },
};

export default function GameNotFound() {
  return (
    <NotFoundView
      spaceLabel="game.glosings0n.dev"
      headingEn="Game not found"
      headingFr="Jeu introuvable"
      messageEn="This game or session route does not exist on glosings0n Arcade."
      messageFr="Ce jeu ou cette session n'existe pas sur glosings0n Arcade."
      actionLabelEn="Arcade"
      actionLabelFr="Arcade"
    />
  );
}
