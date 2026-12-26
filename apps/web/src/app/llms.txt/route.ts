import { spaceOf, type Space } from "@/proxy";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

const LLMS_CONTENT: Record<Exclude<Space, "admin">, string> = {
  site: `# glosings0n | Georges Byona

Official portfolio of Georges Byona (@glosings0n / @losingson).
Founder & Software Engineer @ MusanTek | Edge-AI Researcher @ SautiLM, small language models for African languages | Founder @ FlutterFire Summer Camp, 1,000+ participants across French-speaking Africa | Former GDG on Campus UCB Bukavu Lead, 500+ students trained | Offline-first Flutter and on-device AI | Speaker at droidcon, flutterCon, DevFest and Google I/O Extended.

## Links
- Portfolio: https://www.glosings0n.dev
- Codelabs: https://codelab.glosings0n.dev
- Arcade: https://game.glosings0n.dev
- MusanTek: https://www.musantek.com
- SautiLM: https://sautilm.com
- FlutterFire Summer Camp: https://flutterfirecamp.dev
- Hoplavox: https://hoplavox.com
- Bibuiz: https://bibuiz.com
- Privacy Policy: https://www.glosings0n.dev/privacy
- GitHub: https://github.com/glosings0n
- LinkedIn: https://linkedin.com/in/glosings0n
- X / Twitter: https://x.com/glosings0n
- Medium: https://medium.com/@glosings0n
- YouTube: https://youtube.com/@FlutterFireCamp
- Contact: glosings0n.dev@gmail.com
`,
  codelab: `# glosings0n Codelabs | Hands-On Engineering Guides

Interactive, bilingual (EN/FR) production-grade engineering codelabs by Georges Byona (@glosings0n), Founder @ MusanTek & Founder of FlutterFire Summer Camp.

## Codelabs
- https://codelab.glosings0n.dev/flutter-gemma-droidcon-ug-2026 | On-Device AI with Flutter & Gemma: Building Offline-First AI Mobile Apps for Africa
- https://codelab.glosings0n.dev/genkit-dart-agentic-workflows | Full-Stack Agentic Dart: Building End-to-End Typed AI Agents with Genkit Dart & Shelf
- https://codelab.glosings0n.dev/agentic-coding-flutter-mcp-skills | Agentic Coding for Flutter: Mastering Dart MCP Server, AGENTS.md & Custom Skills
- https://codelab.glosings0n.dev/hybrid-ai-firebase-litert-flutter | Firebase AI Logic vs Genkit Dart vs LiteRT-LM: Hybrid AI Architecture & Smart Routing in Flutter
- https://codelab.glosings0n.dev/apps-script-workspace-automation | Automation with Google Apps Script Workshop | GDG - Google Workspace Training

## Author & Ecosystem
- Portfolio: https://www.glosings0n.dev
- Arcade: https://game.glosings0n.dev
- MusanTek: https://www.musantek.com
- SautiLM: https://sautilm.com
- FlutterFire Summer Camp: https://flutterfirecamp.dev
- Privacy Policy: https://www.glosings0n.dev/privacy
- GitHub: https://github.com/glosings0n
`,
  game: `# glosings0n Arcade | Tech Session Warm-Up Games

Interactive 5s to 15s mobile-first mini-games designed by Georges Byona (@glosings0n) to energize developer conferences, student workshops, Flutter sessions, and DevFest audiences.

## Games
- https://game.glosings0n.dev/tap-blitz/solo | Tap Blitz (5s pure speed)
- https://game.glosings0n.dev/stroop-trap/solo | Stroop Trap (15s attention & color vs word trap)
- https://game.glosings0n.dev/dash-climb/solo | Dash Sky Climb (10s animated Flutter Dash mascot game)
- https://game.glosings0n.dev/ping-reflex/solo | Ping Reflex (3-round ms reaction test)
- https://game.glosings0n.dev/bug-squash/solo | Bug Squash (12s 3x3 server grid)
- https://game.glosings0n.dev/syntax-spotter/solo | Syntax Spotter (15s typo hunter)
- https://game.glosings0n.dev/exact-timer/solo | Exact 5.000s (blind stopwatch precision)
- https://game.glosings0n.dev/bit-snap/solo | Bit Snap (15s binary & boolean sprint)
- https://game.glosings0n.dev/swipe-storm/solo | Swipe Storm (12s directional agility)
- https://game.glosings0n.dev/true-or-glitch/solo | True or Glitch (15s tech quiz)

## Author & Ecosystem
- Portfolio: https://www.glosings0n.dev
- Codelabs: https://codelab.glosings0n.dev
- MusanTek: https://www.musantek.com
- SautiLM: https://sautilm.com
- FlutterFire Summer Camp: https://flutterfirecamp.dev
- Privacy Policy: https://www.glosings0n.dev/privacy
- GitHub: https://github.com/glosings0n
`,
};

export async function GET() {
  const space = spaceOf((await headers()).get("host"));
  if (space === "admin") {
    return new NextResponse("Not found", {
      status: 404,
      headers: { "X-Robots-Tag": "noindex, nofollow" },
    });
  }

  return new NextResponse(LLMS_CONTENT[space], {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
