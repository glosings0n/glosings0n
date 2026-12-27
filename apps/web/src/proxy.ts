import { NextResponse, type NextRequest } from "next/server";

export type Space = "site" | "codelab" | "game" | "admin";

const SITE_REDIRECTS: Record<string, string> = {
  "/codelab": "https://codelab.glosings0n.dev/",
  "/codelabs": "https://codelab.glosings0n.dev/",
  "/game": "https://game.glosings0n.dev/",
  "/arcade": "https://game.glosings0n.dev/",
};

/**
 * Resolves the active space folder under src/app/ from the request host.
 * Production: glosings0n.dev (site), codelab.glosings0n.dev, game.glosings0n.dev, gh.glosings0n.dev.
 * Local dev: localhost:3000, codelab.localhost:3000, game.localhost:3000, gh.localhost:3000.
 */
export function spaceOf(host: string | null): Space {
  const clean = (host ?? "").toLowerCase().split(":")[0] ?? "";
  if (clean.startsWith("codelab.")) return "codelab";
  if (clean.startsWith("game.")) return "game";
  if (clean.startsWith("gh.")) return "admin";
  return "site";
}

/** Single Vercel project, four domains: URL stays clean while Next.js serves the space folder. */
export function proxy(request: NextRequest) {
  const rawHost = (request.headers.get("host") ?? "").toLowerCase().split(":")[0] ?? "";

  // Canonicalize apex glosings0n.dev -> https://www.glosings0n.dev without open-redirect risk.
  if (rawHost === "glosings0n.dev") {
    const safePath = `/${request.nextUrl.pathname.replace(/^[\\/]+/, "")}`;
    const target = request.nextUrl.clone();
    target.protocol = "https:";
    target.hostname = "www.glosings0n.dev";
    target.port = "";
    target.pathname = safePath;
    return NextResponse.redirect(target, 308);
  }

  const space = spaceOf(rawHost);
  if (space === "site") {
    const cleanPath = request.nextUrl.pathname.replace(/\/+$/, "") || "/";
    const target = SITE_REDIRECTS[cleanPath];
    if (target) {
      return NextResponse.redirect(target, 308);
    }
  }

  const url = request.nextUrl.clone();
  url.pathname = url.pathname === "/" ? `/${space}` : `/${space}${url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    "/((?!_next/|_vercel/|api/|__/auth/|assets/|fonts/|.*\\.(?:css|gif|ico|jpe?g|js|json|mp4|png|svg|ttf|txt|webm|webmanifest|webp|woff2|xml)$).*)",
  ],
};
