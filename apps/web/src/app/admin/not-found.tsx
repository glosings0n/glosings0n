import { NotFoundView } from "@/lib/NotFoundView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found | glosings0n Studio",
  description: "The requested studio page does not exist.",
  robots: { index: false, follow: false },
};

export default function AdminNotFound() {
  return (
    <NotFoundView
      spaceLabel="gh.glosings0n.dev"
      heading="Page not found"
      message="This route does not exist in glosings0n Studio."
      actionLabel="Studio"
    />
  );
}
