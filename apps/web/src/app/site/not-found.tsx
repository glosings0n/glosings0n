import { NotFoundView } from "@/lib/NotFoundView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found | glosings0n",
  description: "The requested page does not exist on glosings0n.dev.",
  robots: { index: false, follow: false },
};

export default function SiteNotFound() {
  return (
    <NotFoundView
      spaceLabel="glosings0n.dev"
      headingEn="Page not found"
      headingFr="Page introuvable"
      messageEn="This address does not exist on glosings0n.dev."
      messageFr="Cette adresse n'existe pas sur glosings0n.dev."
      actionLabelEn="Home"
      actionLabelFr="Accueil"
    />
  );
}
