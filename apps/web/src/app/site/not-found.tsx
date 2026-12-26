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
      heading="Page not found"
      message="This address does not exist on glosings0n.dev."
      actionLabel="Home"
    />
  );
}
