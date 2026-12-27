import { ArcadeSettingsProvider } from "@/game/components/ArcadeContext";
import { fontVariables } from "@/lib/fonts";
import { Toaster } from "@repo/ui";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://game.glosings0n.dev"),
  title: "glosings0n Arcade | Interactive Tech Session Warm-Up Games",
  description:
    "10 fast, mobile-first warm-up games (5s to 15s) with live event leaderboards by Georges Byona (@glosings0n) for tech talks, Flutter sessions, student workshops, and DevFests.",
  authors: [{ name: "Georges Byona", url: "https://www.glosings0n.dev" }],
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  openGraph: {
    title: "glosings0n Arcade | Interactive Tech Session Warm-Up Games",
    description:
      "Scan an event QR code, pick a username and mascot, play 5s to 15s warm-up games, and climb the live session leaderboard.",
    type: "website",
    url: "https://game.glosings0n.dev",
    siteName: "glosings0n Arcade",
    images: [
      {
        url: "https://www.glosings0n.dev/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "glosings0n Arcade | Tech Session Warm-Up Games",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@glosings0n",
    creator: "@glosings0n",
    title: "glosings0n Arcade | Interactive Tech Session Warm-Up Games",
    description:
      "10 fast, mobile-first warm-up games (5s to 15s) with live event leaderboards by Georges Byona (@glosings0n).",
    images: ["https://www.glosings0n.dev/assets/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/png" },
      { url: "/assets/logo.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
  },
};

const initPrefsScript = `(function(){try{var t=localStorage.getItem('glosings0n_arcade_theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}var l=localStorage.getItem('glosings0n_arcade_lang');if(l!=='en'&&l!=='fr'){l=(navigator.language||'en').toLowerCase().indexOf('fr')===0?'fr':'en';}document.documentElement.setAttribute('lang',l);document.documentElement.setAttribute('data-lang',l);}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-lang="en"
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initPrefsScript }} />
      </head>
      <body suppressHydrationWarning>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <ArcadeSettingsProvider>{children}</ArcadeSettingsProvider>
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
