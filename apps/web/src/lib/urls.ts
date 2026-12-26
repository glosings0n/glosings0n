"use client";

import { useIsLocalHost } from "@repo/ui";

export interface SpaceUrls {
  portfolio: string;
  codelab: string;
  game: string;
  admin: string;
}

export const PROD_SPACE_URLS: SpaceUrls = {
  portfolio: "https://www.glosings0n.dev",
  codelab: "https://codelab.glosings0n.dev",
  game: "https://game.glosings0n.dev",
  admin: "https://gh.glosings0n.dev",
};

export function useSpaceUrls(): SpaceUrls {
  const isLocal = useIsLocalHost();
  if (!isLocal) return PROD_SPACE_URLS;
  const port =
    typeof window !== "undefined" && window.location.port
      ? `:${window.location.port}`
      : ":3000";
  return {
    portfolio: `http://localhost${port}`,
    codelab: `http://codelab.localhost${port}`,
    game: `http://game.localhost${port}`,
    admin: `http://gh.localhost${port}`,
  };
}
