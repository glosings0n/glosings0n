import { NotFoundView } from "@/lib/NotFoundView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found | glosings0n Studio",
  description: "The requested studio page does not exist.",
  robots: { index: false, follow: false, noarchive: true, nosnippet: true },
};

export default function AdminNotFound() {
  return (
    <NotFoundView
      spaceLabel="gh.glosings0n.dev"
      headingEn="Page not found"
      headingFr="Page introuvable"
      messageEn="This route does not exist in glosings0n Studio."
      messageFr="Cette adresse n'existe pas dans glosings0n Studio."
      actionLabelEn="Studio"
      actionLabelFr="Studio"
    />
  );
}
