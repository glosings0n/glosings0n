import { PortfolioClient } from "@/site/components/PortfolioClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.glosings0n.dev",
  },
};

export default function HomePage() {
  return <PortfolioClient />;
}
