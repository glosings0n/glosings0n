"use client";

import {
  ARCADE_GAMES,
  normalizeSessionCode,
  subscribeArcadeConfig,
  subscribeAuthState,
  type AuthUser,
  type GameCategory,
} from "@repo/arcade";
import { useSpaceUrls } from "@/lib/urls";
import {
  AppIcon,
  AppSelect,
  MusanTekWordmark,
  type AppSelectOption,
} from "@repo/ui";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useArcadeSettings } from "./ArcadeContext";
import { ArcadeTopbar } from "./ArcadeTopbar";

const CATEGORIES: Array<{
  key: "all" | GameCategory;
  en: string;
  fr: string;
}> = [
  { key: "all", en: "All (10)", fr: "Tous (10)" },
  { key: "speed", en: "Speed", fr: "Rapidité" },
  { key: "focus", en: "Focus", fr: "Concentration" },
  { key: "mobility", en: "Mobility", fr: "Mobilité" },
  { key: "reflex", en: "Reflex", fr: "Réflexes" },
  { key: "logic", en: "Logic", fr: "Logique" },
];

export function ArcadeHubClient() {
  const { lang } = useArcadeSettings();
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<"all" | GameCategory>(
    "all",
  );
  const [enabledGames, setEnabledGames] = useState<string[] | null>(null);
  const [joinGame, setJoinGame] = useState(ARCADE_GAMES[0]!.slug);
  const [joinCode, setJoinCode] = useState("00001");
  const currentYear = new Date().getFullYear();
  const { portfolio: portfolioHref, codelab: codelabsHref } = useSpaceUrls();

  const gameSelectOptions = useMemo<AppSelectOption[]>(
    () =>
      ARCADE_GAMES.map((g) => ({
        value: g.slug,
        label: lang === "fr" ? g.titleFr : g.titleEn,
        hint: g.durationLabel,
        icon: g.icon,
      })),
    [lang],
  );

  useEffect(() => {
    const unsubAuth = subscribeAuthState(setUser);
    const unsubCfg = subscribeArcadeConfig((cfg) => {
      if (cfg && Array.isArray(cfg.enabledGames) && cfg.enabledGames.length > 0) {
        setEnabledGames(cfg.enabledGames);
      } else {
        setEnabledGames(null);
      }
    });
    return () => {
      unsubAuth();
      unsubCfg();
    };
  }, []);

  const visibleGames = ARCADE_GAMES.filter((game) => {
    if (enabledGames && !enabledGames.includes(game.slug)) return false;
    if (selectedCategory !== "all" && game.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  const handleJoin = (e: FormEvent, toLeaderboard = false) => {
    e.preventDefault();
    const code = normalizeSessionCode(joinCode) || "00001";
    router.push(
      toLeaderboard ? `/${joinGame}/${code}/leaderboard` : `/${joinGame}/${code}`,
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <ArcadeTopbar user={user} />

      <main
        id="main-content"
        className="flex-1 w-full max-w-[1200px] mx-auto px-6 py-12 flex flex-col gap-9"
      >
        <section className="text-center max-w-[680px] mx-auto flex flex-col gap-3">
          <h1 className="text-[clamp(1.8rem,3.2vw,2.3rem)] font-semibold tracking-[-0.5px] leading-[1.2]">
            {lang === "fr"
              ? "Réveille la salle avant la session"
              : "Wake up the room before your talk"}
          </h1>
          <p className="text-[1.04rem] text-[var(--text-secondary)] leading-[1.65]">
            {lang === "fr"
              ? "10 mini-jeux rapides (5 s à 15 s) : scanne le QR code, choisis un pseudo et grimpe sur le classement projeté en temps réel."
              : "10 fast warm-up mini-games (5s to 15s): scan an event QR code, pick a username, and climb the live projected leaderboard."}
          </p>
        </section>

        {/* Join an Event Session */}
        <section className="arcade-surface p-5 sm:p-6 max-w-[900px] w-full mx-auto">
          <form
            onSubmit={(e) => handleJoin(e, false)}
            className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
          >
            <div className="md:col-span-5 flex flex-col gap-1.5">
              <label
                htmlFor="join-game"
                className="font-mono text-xs font-medium text-[var(--text-secondary)]"
              >
                {lang === "fr" ? "Jeu" : "Game"}
              </label>
              <AppSelect
                id="join-game"
                value={joinGame}
                options={gameSelectOptions}
                onChange={setJoinGame}
              />
            </div>

            <div className="md:col-span-3 flex flex-col gap-1.5">
              <label
                htmlFor="join-code"
                className="font-mono text-xs font-medium text-[var(--text-secondary)]"
              >
                {lang === "fr" ? "Code événement" : "Event code"}
              </label>
              <input
                id="join-code"
                type="text"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value)}
                placeholder="00001 / devfest-kg-2026"
                className="arcade-input font-mono h-11 text-sm"
              />
            </div>

            <div className="md:col-span-4 flex gap-2">
              <button
                type="submit"
                className="arcade-btn arcade-btn-primary h-11 px-4 flex-1 text-sm"
              >
                <AppIcon name="play" size={16} strokeWidth={2} />
                {lang === "fr" ? "Rejoindre" : "Join session"}
              </button>
              <button
                type="button"
                onClick={(e) => handleJoin(e, true)}
                className="arcade-btn h-11 px-4 text-sm"
                title={
                  lang === "fr" ? "Voir le classement live" : "Open live leaderboard"
                }
              >
                <AppIcon name="trophy" size={16} strokeWidth={2} />
                <span className="hidden sm:inline">
                  {lang === "fr" ? "Classement" : "Board"}
                </span>
              </button>
            </div>
          </form>
        </section>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-4 py-1.5 rounded-full font-mono text-xs font-semibold border transition-colors ${
                  active
                    ? "bg-[var(--color-cyan)] border-[var(--color-cyan)] text-[var(--text-on-accent)]"
                    : "bg-[var(--bg-secondary)] border-[var(--border-color)] text-[var(--text-secondary)] hover:border-[var(--color-cyan)]"
                }`}
              >
                {lang === "fr" ? cat.fr : cat.en}
              </button>
            );
          })}
        </div>

        {/* Games Grid (aligned to Home 1200px container, 3-column centered rows) */}
        <section className="flex flex-wrap justify-center gap-5">
          {visibleGames.length === 0 ? (
            <div className="arcade-surface p-8 max-w-md w-full text-center flex flex-col items-center gap-3">
              <p className="text-sm text-[var(--text-secondary)]">
                {lang === "fr"
                  ? "Aucun jeu disponible dans cette catégorie."
                  : "No games available in this category."}
              </p>
              {selectedCategory !== "all" ? (
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className="arcade-btn arcade-btn-primary h-10 px-4 text-sm"
                >
                  {lang === "fr" ? "Effacer" : "Clear"}
                </button>
              ) : null}
            </div>
          ) : (
            visibleGames.map((game) => (
            <article
              key={game.slug}
              className="w-full sm:w-[calc(50%-10px)] lg:w-[calc((100%-40px)/3)] max-w-[372px] arcade-surface p-6 flex flex-col gap-3.5 hover:border-[var(--color-cyan)] transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-10 h-10 rounded-xl bg-[var(--bg-tertiary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--color-cyan)]">
                  <AppIcon name={game.icon} size={20} strokeWidth={1.8} />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[0.72rem] font-semibold px-2.5 py-0.5 rounded-full bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-[var(--color-cyan)]">
                    {game.durationLabel}
                  </span>
                  <span className="font-mono text-[0.72rem] px-2.5 py-0.5 rounded-full bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-[var(--text-secondary)]">
                    {lang === "fr" ? game.categoryLabelFr : game.categoryLabelEn}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 flex-1">
                <h2 className="text-[1.18rem] font-semibold text-[var(--text-primary)] leading-[1.32]">
                  {lang === "fr" ? game.titleFr : game.titleEn}
                </h2>
                <p className="text-[0.94rem] text-[var(--text-secondary)] leading-[1.6]">
                  {lang === "fr" ? game.taglineFr : game.taglineEn}
                </p>
                <p className="font-mono text-xs text-[var(--text-muted)] pt-1">
                  {lang === "fr" ? game.trackHintFr : game.trackHintEn}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-color)] flex items-center gap-2">
                <Link
                  href={`/${game.slug}/solo`}
                  className="arcade-btn arcade-btn-primary h-10 px-4 flex-1 text-sm"
                >
                  <AppIcon name="play" size={15} strokeWidth={2} />
                  {lang === "fr" ? "Jouer (solo)" : "Play solo"}
                </Link>
                <Link
                  href={`/${game.slug}/${normalizeSessionCode(joinCode) || "00001"}`}
                  className="arcade-btn h-10 px-3 text-xs font-mono"
                  title={
                    lang === "fr"
                      ? "Rejoindre avec le code saisi"
                      : "Join with entered event code"
                  }
                >
                  #{normalizeSessionCode(joinCode) || "00001"}
                </Link>
              </div>
            </article>
          ))
          )}
        </section>
      </main>

      <footer className="border-t border-[var(--border-color)] bg-[var(--bg-primary)] py-5 px-6 text-[0.95rem] text-[var(--text-muted)]">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p>
            &copy; {currentYear}{" "}
            <a
              href={portfolioHref}
              className="font-mono text-[var(--text-secondary)] hover:text-[var(--color-cyan)] transition-colors"
            >
              glosings0n
            </a>
          </p>
          <nav
            className="flex flex-wrap items-center justify-center gap-x-[18px] gap-y-2.5 text-[0.88rem] font-medium"
            aria-label={lang === "fr" ? "Écosystème" : "Ecosystem"}
          >
            <a
              href={portfolioHref}
              className="text-[var(--text-secondary)] hover:text-[var(--color-cyan)] transition-colors"
            >
              Portfolio
            </a>
            <a
              href={codelabsHref}
              className="text-[var(--text-secondary)] hover:text-[var(--color-cyan)] transition-colors"
            >
              Codelabs
            </a>
            <a
              href="https://www.musantek.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[var(--color-cyan)] transition-colors"
            >
              <MusanTekWordmark />
            </a>
            <a
              href="https://sautilm.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[var(--color-cyan)] transition-colors"
            >
              SautiLM
            </a>
            <a
              href="https://flutterfirecamp.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[var(--color-cyan)] transition-colors"
            >
              FlutterFire Camp
            </a>
            <a
              href={`${portfolioHref}/legal`}
              className="text-[var(--text-secondary)] hover:text-[var(--color-cyan)] transition-colors"
            >
              {lang === "fr" ? "Mentions légales" : "Legal"}
            </a>
            <a
              href={`${portfolioHref}/privacy`}
              className="text-[var(--text-secondary)] hover:text-[var(--color-cyan)] transition-colors"
            >
              {lang === "fr" ? "Confidentialité" : "Privacy"}
            </a>
            <a
              href={`${portfolioHref}/terms`}
              className="text-[var(--text-secondary)] hover:text-[var(--color-cyan)] transition-colors"
            >
              {lang === "fr" ? "CGU" : "Terms"}
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
