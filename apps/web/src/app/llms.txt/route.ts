import { CODELAB_CATALOG } from "@/codelab/data/catalog";
import { spaceOf, type Space } from "@/proxy";
import { ARCADE_GAMES } from "@repo/arcade";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

function buildLlmsContent(space: Exclude<Space, "admin">): string {
  if (space === "site") {
    return `# glosings0n | Georges Byona

Official portfolio of Georges Byona (@glosings0n / @losingson).
Founder & Software Engineer @ MusanTek | Edge-AI Researcher @ SautiLM, small language models for African languages | Founder @ FlutterFire Summer Camp, 1,000+ participants across French-speaking Africa | Former GDG on Campus UCB Bukavu Lead, 600+ students trained | Offline-first Flutter and on-device AI | Speaker at droidcon, flutterCon, DevFest and Google I/O Extended.

## Links
- Portfolio: https://www.glosings0n.dev
- Codelabs: https://codelab.glosings0n.dev
- Arcade: https://game.glosings0n.dev
- MusanTek: https://www.musantek.com
- SautiLM: https://sautilm.com
- FlutterFire Summer Camp: https://flutterfirecamp.dev
- Hoplavox: https://www.hoplavox.com
- Bibuiz: https://www.bibuiz.com
- Legal Notice: https://www.glosings0n.dev/legal
- Privacy Policy: https://www.glosings0n.dev/privacy
- Terms of Use: https://www.glosings0n.dev/terms
- GitHub: https://github.com/glosings0n
- LinkedIn: https://linkedin.com/in/glosings0n
- X / Twitter: https://x.com/glosings0n
- Medium: https://medium.com/@glosings0n
- YouTube: https://youtube.com/@FlutterFireCamp
- Contact: glosings0n.dev@gmail.com
`;
  }

  if (space === "codelab") {
    const codelabLines = CODELAB_CATALOG.map(
      (item) =>
        `- https://codelab.glosings0n.dev/${item.slug} | ${item.titleEn}`,
    ).join("\n");

    return `# glosings0n Codelabs | Hands-On Engineering Guides

Interactive, bilingual (EN/FR) production-grade engineering codelabs by Georges Byona (@glosings0n), Founder @ MusanTek & Founder of FlutterFire Summer Camp.

## Codelabs
${codelabLines}

## Author & Ecosystem
- Portfolio: https://www.glosings0n.dev
- Arcade: https://game.glosings0n.dev
- MusanTek: https://www.musantek.com
- SautiLM: https://sautilm.com
- FlutterFire Summer Camp: https://flutterfirecamp.dev
- Legal Notice: https://www.glosings0n.dev/legal
- Privacy Policy: https://www.glosings0n.dev/privacy
- Terms of Use: https://www.glosings0n.dev/terms
- GitHub: https://github.com/glosings0n
`;
  }

  const gameLines = ARCADE_GAMES.map(
    (g) =>
      `- https://game.glosings0n.dev/${g.slug}/solo | ${g.titleEn} (${g.durationLabel}): ${g.taglineEn}`,
  ).join("\n");

  return `# glosings0n Arcade | Tech Session Warm-Up Games

Interactive 5s to 15s mobile-first mini-games designed by Georges Byona (@glosings0n) to energize developer conferences, student workshops, Flutter sessions, and DevFest audiences.

## Games
${gameLines}

## Author & Ecosystem
- Portfolio: https://www.glosings0n.dev
- Codelabs: https://codelab.glosings0n.dev
- MusanTek: https://www.musantek.com
- SautiLM: https://sautilm.com
- FlutterFire Summer Camp: https://flutterfirecamp.dev
- Legal Notice: https://www.glosings0n.dev/legal
- Privacy Policy: https://www.glosings0n.dev/privacy
- Terms of Use: https://www.glosings0n.dev/terms
- GitHub: https://github.com/glosings0n
`;
}

export async function GET() {
  const space = spaceOf((await headers()).get("host"));
  if (space === "admin") {
    return new NextResponse("Not found", {
      status: 404,
      headers: {
        "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet",
      },
    });
  }

  return new NextResponse(buildLlmsContent(space), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
