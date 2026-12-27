import { NotFoundView } from "@/lib/NotFoundView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Codelab not found | glosings0n Codelabs",
  description: "The requested codelab does not exist on codelab.glosings0n.dev.",
  robots: { index: false, follow: false },
};

export default function CodelabNotFound() {
  return (
    <NotFoundView
      spaceLabel="codelab.glosings0n.dev"
      headingEn="Codelab not found"
      headingFr="Codelab introuvable"
      messageEn="This codelab address does not exist or has moved."
      messageFr="Ce codelab n'existe pas ou a été déplacé."
      actionLabelEn="Codelabs"
      actionLabelFr="Codelabs"
    />
  );
}
