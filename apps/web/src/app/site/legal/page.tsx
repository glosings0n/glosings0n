import { LegalNoticeClient } from "@/site/components/LegalNoticeClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal Notice | glosings0n",
  description:
    "Legal notice, publisher details, hosting provider, and intellectual property information for glosings0n.dev.",
  alternates: {
    canonical: "https://www.glosings0n.dev/legal",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function LegalNoticePage() {
  return <LegalNoticeClient />;
}
