"use client";

import { logoSvg } from "@repo/assets";
import { useStoredLang, type UiLang } from "@repo/ui";
import Link from "next/link";
import type { ReactNode } from "react";

export type LegalDocKey = "privacy" | "legal" | "terms";

interface LegalPageShellProps {
  active: LegalDocKey;
  badgeEn: string;
  badgeFr: string;
  titleEn: string;
  titleFr: string;
  updatedIso: string;
  updatedEn: string;
  updatedFr: string;
  renderBody: (lang: UiLang) => ReactNode;
}

const NAV_ITEMS: Array<{
  key: LegalDocKey;
  href: string;
  en: string;
  fr: string;
}> = [
  { key: "legal", href: "/legal", en: "Legal", fr: "Mentions légales" },
  { key: "privacy", href: "/privacy", en: "Privacy", fr: "Confidentialité" },
  { key: "terms", href: "/terms", en: "Terms", fr: "CGU" },
];

export function LegalPageShell({
  active,
  badgeEn,
  badgeFr,
  titleEn,
  titleFr,
  updatedIso,
  updatedEn,
  updatedFr,
  renderBody,
}: LegalPageShellProps) {
  const [lang, setLang] = useStoredLang("glosings0n_lang", false);
  const isFr = lang === "fr";

  return (
    <div className="privacy-page">
      <header className="privacy-header">
        <div className="privacy-header-inner">
          <Link href="/" className="logo">
            <img
              src={logoSvg.src}
              alt="glosings0n logo"
              className="logo-icon"
              width={28}
              height={28}
            />
            <span className="logo-text">glosings0n</span>
          </Link>

          <div className="flex items-center gap-4 flex-wrap">
            <nav
              aria-label={isFr ? "Pages légales" : "Legal pages"}
              className="flex items-center gap-3 text-sm"
            >
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active === item.key ? "page" : undefined}
                  className={
                    active === item.key
                      ? "text-[var(--color-cyan)] font-semibold"
                      : "text-[var(--text-secondary)] hover:text-[var(--color-cyan)]"
                  }
                >
                  {isFr ? item.fr : item.en}
                </Link>
              ))}
            </nav>

            <div className="lang-selector" role="group" aria-label="Language">
              <button
                type="button"
                className={`lang-btn${lang === "en" ? " active" : ""}`}
                aria-pressed={lang === "en"}
                onClick={() => setLang("en")}
              >
                EN
              </button>
              <span className="lang-divider">|</span>
              <button
                type="button"
                className={`lang-btn${lang === "fr" ? " active" : ""}`}
                aria-pressed={lang === "fr"}
                onClick={() => setLang("fr")}
              >
                FR
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" className="privacy-main">
        <article className="privacy-container">
          <div className="privacy-hero">
            <span className="privacy-badge self-start">
              {isFr ? badgeFr : badgeEn}
            </span>
            <h1 className="privacy-title">{isFr ? titleFr : titleEn}</h1>
            <p className="privacy-meta">
              {isFr ? "Dernière mise à jour : " : "Last updated: "}
              <time dateTime={updatedIso}>
                {isFr ? updatedFr : updatedEn}
              </time>{" "}
              |{" "}
              {isFr
                ? "Éditeur : Georges Byona (glosings0n)"
                : "Operator: Georges Byona (glosings0n)"}
            </p>
          </div>

          {renderBody(lang)}
        </article>
      </main>
    </div>
  );
}
