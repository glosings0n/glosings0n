import { PrivacyPolicyClient } from "@/site/components/PrivacyPolicyClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | glosings0n",
  description:
    "Privacy Policy for glosings0n.dev, codelab.glosings0n.dev, and game.glosings0n.dev: anonymous Arcade sessions, Firebase data handling, and user rights.",
  alternates: {
    canonical: "https://www.glosings0n.dev/privacy",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />;
}
