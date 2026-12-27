import { TermsOfUseClient } from "@/site/components/TermsOfUseClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use | glosings0n",
  description:
    "Terms of Use governing the portfolio, interactive codelabs, and live Arcade sessions on glosings0n.dev.",
  alternates: {
    canonical: "https://www.glosings0n.dev/terms",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsOfUsePage() {
  return <TermsOfUseClient />;
}
