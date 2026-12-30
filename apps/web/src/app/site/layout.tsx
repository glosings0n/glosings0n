import { fontVariables } from "@/lib/fonts";
import { Toaster } from "@repo/ui";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.glosings0n.dev"),
  title: "Georges Byona (glosings0n) | Founder @ MusanTek, Edge-AI Researcher @ SautiLM",
  description:
    "Portfolio of Georges Byona (@glosings0n): Founder & Software Engineer at MusanTek, Edge-AI Researcher at SautiLM, Founder of FlutterFire Summer Camp.",
  keywords: [
    "Georges Byona",
    "Georges Losingson",
    "Byona Georges",
    "Losingson",
    "Losings0n",
    "glosingon",
    "glosings0n",
    "losing",
    "losingson",
    "g-losingson",
    "G-Losingson",
    "Glosing",
    "Glosings0n",
    "glosing",
    "glos",
    "gloss",
    "glosingson Georges",
    "Losingson Georges",
    "Losings0n Georges",
    "Glosingson",
    "MusanTek",
    "Musan Tek",
    "FlutterFire Summer Camp",
    "GDG Bukavu",
    "GDG UCB",
    "GDG on Campus UCB",
    "Université Catholique de Bukavu",
    "Software Engineer",
    "Flutter",
    "Firebase",
    "Dart",
    "Congo Tech",
    "SautiLM",
    "SautiLM Initiative",
    "Edge-AI",
    "Small Language Models",
    "LiteRT",
    "Unsloth",
    "On-Device AI",
  ],
  authors: [{ name: "Georges Byona", url: "https://www.glosings0n.dev" }],
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  openGraph: {
    title: "Georges Byona (glosings0n) | Founder @ MusanTek, Edge-AI Researcher @ SautiLM",
    description:
      "Portfolio of Georges Byona (@glosings0n): Founder & Software Engineer at MusanTek, Edge-AI Researcher at SautiLM, Founder of FlutterFire Summer Camp.",
    type: "profile",
    url: "https://www.glosings0n.dev",
    siteName: "glosings0n Portfolio",
    images: [
      {
        url: "https://www.glosings0n.dev/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Georges Byona - glosings0n",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@glosings0n",
    creator: "@glosings0n",
    title: "Georges Byona (glosings0n) | Founder @ MusanTek, Edge-AI Researcher @ SautiLM",
    description:
      "Portfolio of Georges Byona (@glosings0n): Founder & Software Engineer at MusanTek, Edge-AI Researcher at SautiLM, Founder of FlutterFire Summer Camp.",
    images: ["https://www.glosings0n.dev/assets/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/png" },
      { url: "/assets/logo.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.glosings0n.dev/#person",
      name: "Georges Byona",
      additionalName: "Georges Losingson",
      description:
        "Georges Byona (also known as @glosings0n or @losingson) is a Software Engineer based in the Democratic Republic of the Congo. He is the founder of MusanTek, an Edge-AI researcher at SautiLM and the founder of the FlutterFire Summer Camp, and previously served as GDG Lead.",
      alternateName: [
        "glosings0n",
        "Glosingson",
        "Georges Byona",
        "Georges Losingson",
        "Losingson",
        "Byona Georges",
        "Losings0n",
        "glosingon",
        "g-losingson",
        "G-Losingson",
        "Glosings0n",
        "glosingson Georges",
        "Losingson Georges",
        "Losings0n Georges",
        "losing",
        "losingson",
        "Losing",
      ],
      url: "https://www.glosings0n.dev",
      image: "https://www.glosings0n.dev/assets/hero.jpg",
      jobTitle: "Founder & Software Engineer, Edge-AI Researcher",
      knowsAbout: [
        "Software Engineering",
        "Mobile Development",
        "Flutter",
        "Dart",
        "iOS",
        "Android",
        "Firebase",
        "Google Cloud Platform",
        "Web Development",
        "AI Technologies",
        "Edge-AI",
        "Tech Communities",
      ],
      sameAs: [
        "https://github.com/glosings0n",
        "https://linkedin.com/in/glosings0n",
        "https://x.com/glosings0n",
        "https://medium.com/@glosings0n",
        "https://youtube.com/@FlutterFireCamp",
        "https://codelab.glosings0n.dev",
        "https://game.glosings0n.dev",
      ],
      founder: [
        {
          "@type": "Organization",
          "@id": "https://www.musantek.com/#organization",
          name: "MusanTek",
          url: "https://www.musantek.com",
          description:
            "Congolese digital company building software and AI solutions for the DRC and East Africa.",
          sameAs: [
            "https://www.linkedin.com/company/musantekk",
            "https://x.com/musantekk",
            "https://github.com/musantekk",
            "https://www.instagram.com/musantekk",
            "https://www.youtube.com/@musantekk",
          ],
        },
        {
          "@type": "ResearchProject",
          "@id": "https://sautilm.com/#project",
          name: "SautiLM",
          url: "https://sautilm.com",
          description:
            "Offline-First Edge-AI and Quantized Small Language Models research initiative for mother-tongue learning in displaced and nomadic communities.",
        },
        {
          "@type": "EducationalOrganization",
          "@id": "https://flutterfirecamp.dev/#organization",
          name: "FlutterFire Summer Camp",
          alternateName: "FlutterFire Camp",
          url: "https://flutterfirecamp.dev",
          description:
            "An educational initiative and developer training camp for Flutter & Firebase, founded by Georges Byona.",
        },
      ],
      memberOf: [
        {
          "@type": "Organization",
          name: "Google Developer Groups on Campus UCB",
          alternateName: "GDG on Campus Université Catholique de Bukavu",
          url: "https://gdg.community.dev/gdg-on-campus-universite-catholique-de-bukavu-bukavu-democratic-republic-of-the-congo/",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.glosings0n.dev/#website",
      url: "https://www.glosings0n.dev",
      name: "glosings0n | Portfolio",
      publisher: {
        "@id": "https://www.glosings0n.dev/#person",
      },
      hasPart: [
        {
          "@type": "WebSite",
          "@id": "https://codelab.glosings0n.dev/#website",
          url: "https://codelab.glosings0n.dev",
          name: "glosings0n Codelabs",
        },
        {
          "@type": "WebSite",
          "@id": "https://game.glosings0n.dev/#website",
          url: "https://game.glosings0n.dev",
          name: "glosings0n Arcade",
        },
      ],
    },
    {
      "@type": "MobileApplication",
      "@id": "https://www.hoplavox.com/#app",
      name: "Hoplavox",
      url: "https://www.hoplavox.com",
      applicationCategory: "EducationalApplication",
      author: {
        "@id": "https://www.glosings0n.dev/#person",
      },
      publisher: {
        "@id": "https://www.musantek.com/#organization",
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.bibuiz.com/#app",
      name: "Bibuiz",
      url: "https://www.bibuiz.com",
      applicationCategory: "GameApplication",
      author: {
        "@id": "https://www.glosings0n.dev/#person",
      },
      publisher: {
        "@id": "https://www.musantek.com/#organization",
      },
    },
    {
      "@type": "ProfilePage",
      "@id": "https://www.glosings0n.dev/#profile",
      url: "https://www.glosings0n.dev",
      name: "Georges Byona (glosings0n) Official Profile Page",
      about: {
        "@id": "https://www.glosings0n.dev/#person",
      },
    },
  ],
};

const initSiteLangScript = `(function(){try{var l=localStorage.getItem('glosings0n_lang');if(l!=='en'&&l!=='fr'){l=(navigator.language||'en').toLowerCase().indexOf('fr')===0?'fr':'en';}document.documentElement.setAttribute('lang',l);}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initSiteLangScript }} />
      </head>
      <body suppressHydrationWarning>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
