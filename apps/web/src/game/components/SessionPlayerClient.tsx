"use client";

import {
  DEFAULT_MASCOT_ID,
  ensureAnonymousParticipant,
  formatScoreMetric,
  getArcadeGame,
  normalizeMascotId,
  normalizeSessionCode,
  submitPlayerScore,
  subscribeAuthState,
  subscribePlayerScore,
  subscribeSession,
  subscribeSessionLeaderboard,
  TECH_MASCOTS,
  type ArcadeSession,
  type AuthUser,
  type PlayerScoreEntry,
  type TechMascotId,
} from "@repo/arcade";
import { AppIcon, TechMascotAvatar, toast } from "@repo/ui";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useArcadeSettings } from "./ArcadeContext";
import { ArcadeTopbar } from "./ArcadeTopbar";
import { GAME_COMPONENTS, type GameResult } from "./games";

const SOLO_BEST_EVENT = "glosings0n:solobest";
const PLAYER_PROFILE_EVENT = "glosings0n:playerprofile";

interface SessionPlayerClientProps {
  gameSlug: string;
  rawSessionCode: string;
}

type PlayStage = "lobby" | "countdown" | "playing" | "finished";

export function SessionPlayerClient({
  gameSlug,
  rawSessionCode,
}: SessionPlayerClientProps) {
  const { lang } = useArcadeSettings();
  const game = getArcadeGame(gameSlug);
  const sessionCode = normalizeSessionCode(rawSessionCode);
  const isSolo = sessionCode === "solo";

  const [user, setUser] = useState<AuthUser | null>(null);
  const [nameInvalid, setNameInvalid] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [startingSession, setStartingSession] = useState(false);

  const [session, setSession] = useState<ArcadeSession | null>(null);
  const [loadedSessionKey, setLoadedSessionKey] = useState<string | null>(null);
  const [leaderboard, setLeaderboard] = useState<PlayerScoreEntry[]>([]);
  const [ownScoreEntry, setOwnScoreEntry] = useState<PlayerScoreEntry | null>(
    null,
  );

  const [draftName, setDraftName] = useState<string | null>(null);
  const [draftMascot, setDraftMascot] = useState<TechMascotId | null>(null);
  const [stage, setStage] = useState<PlayStage>("lobby");
  const [countdown, setCountdown] = useState(3);
  const [runKey, setRunKey] = useState(0);
  const [lastResult, setLastResult] = useState<GameResult | null>(null);
  const [saveState, setSaveState] = useState<
    "idle" | "saving" | "saved" | "error"
  >("idle");

  const subscribeSoloBest = useCallback((onChange: () => void) => {
    window.addEventListener("storage", onChange);
    window.addEventListener(SOLO_BEST_EVENT, onChange);
    return () => {
      window.removeEventListener("storage", onChange);
      window.removeEventListener(SOLO_BEST_EVENT, onChange);
    };
  }, []);

  const subscribeProfile = useCallback((onChange: () => void) => {
    window.addEventListener("storage", onChange);
    window.addEventListener(PLAYER_PROFILE_EVENT, onChange);
    return () => {
      window.removeEventListener("storage", onChange);
      window.removeEventListener(PLAYER_PROFILE_EVENT, onChange);
    };
  }, []);

  const savedName = useSyncExternalStore(
    subscribeProfile,
    () => localStorage.getItem("glosings0n_player_name") || "",
    () => "",
  );

  const savedMascot = useSyncExternalStore(
    subscribeProfile,
    () => normalizeMascotId(localStorage.getItem("glosings0n_player_mascot")),
    () => DEFAULT_MASCOT_ID,
  );

  const activeName = draftName !== null ? draftName : savedName;
  const activeMascot = draftMascot !== null ? draftMascot : savedMascot;

  const soloBest = useSyncExternalStore(
    subscribeSoloBest,
    () => {
      if (!game || !isSolo) return null;
      const raw = localStorage.getItem(`glosings0n_solo_best_${game.slug}`);
      if (!raw) return null;
      const parsed = Number(raw);
      return Number.isFinite(parsed) ? parsed : null;
    },
    () => null,
  );

  const sessionLoading =
    !isSolo && Boolean(game) && loadedSessionKey !== `${game?.slug}:${sessionCode}`;

  useEffect(() => {
    const unsubAuth = subscribeAuthState((nextUser) => {
      setUser(nextUser);
    });
    return () => unsubAuth();
  }, []);

  useEffect(() => {
    if (!game || isSolo) {
      return;
    }

    const activeKey = `${game.slug}:${sessionCode}`;
    const unsubSession = subscribeSession(game.slug, sessionCode, (doc, err) => {
      if (err) {
        console.error("Session listener error:", err);
        toast.error(
          lang === "fr"
            ? "Impossible de charger la session : vérifie ta connexion."
            : "Could not load session: check your connection.",
        );
      }
      setSession(doc);
      setLoadedSessionKey(activeKey);
    });
    const unsubBoard = subscribeSessionLeaderboard(
      game.slug,
      sessionCode,
      game.sortOrder,
      (entries, err) => {
        if (err) {
          console.error("Leaderboard listener error:", err);
          return;
        }
        setLeaderboard(entries);
      },
      25,
    );
    return () => {
      unsubSession();
      unsubBoard();
    };
  }, [game, isSolo, lang, sessionCode]);

  useEffect(() => {
    if (!game || isSolo || !user) return;
    return subscribePlayerScore(game.slug, sessionCode, user.uid, (entry) => {
      setOwnScoreEntry(entry);
    });
  }, [game, isSolo, sessionCode, user]);

  useEffect(() => {
    if (stage !== "countdown") return;
    const timer = setTimeout(() => {
      if (countdown <= 1) {
        setCountdown(0);
        setStage("playing");
      } else {
        setCountdown((c) => c - 1);
      }
    }, 650);
    return () => clearTimeout(timer);
  }, [stage, countdown]);

  if (!game) {
    return (
      <div className="min-h-screen flex flex-col">
        <ArcadeTopbar />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="arcade-surface p-8 max-w-md text-center flex flex-col gap-4">
            <h1 className="text-2xl font-bold">
              {lang === "fr" ? "Jeu introuvable" : "Game not found"}
            </h1>
            <Link href="/" className="arcade-btn arcade-btn-primary h-11 px-5">
              {lang === "fr" ? "Catalogue" : "Arcade"}
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const GameComponent = GAME_COMPONENTS[game.slug]!;
  const myEntry = user
    ? ownScoreEntry?.uid === user.uid
      ? ownScoreEntry
      : leaderboard.find((e) => e.uid === user.uid)
    : undefined;
  const myRank =
    user && myEntry
      ? leaderboard.findIndex((e) => e.uid === user.uid) + 1
      : null;
  const attemptsUsed = myEntry?.attempts ?? 0;
  const maxAttempts = session?.maxAttemptsPerPlayer ?? 3;
  const canPlaySession =
    !isSolo &&
    session?.status === "active" &&
    attemptsUsed < maxAttempts;

  const startCountdown = () => {
    setLastResult(null);
    setSaveState("idle");
    setCountdown(3);
    setRunKey((k) => k + 1);
    setStage("countdown");
  };

  const handleStartSessionRun = async () => {
    toast.clearErrors();
    const cleanName = activeName.trim().slice(0, 40);
    if (!cleanName) {
      setNameInvalid(true);
      nameInputRef.current?.focus();
      toast.error(
        lang === "fr"
          ? "Pseudo : entre un nom pour rejoindre la session."
          : "Username: enter a name to join the session.",
      );
      return;
    }

    setNameInvalid(false);
    localStorage.setItem("glosings0n_player_name", cleanName);
    localStorage.setItem("glosings0n_player_mascot", activeMascot);
    window.dispatchEvent(new Event(PLAYER_PROFILE_EVENT));

    setStartingSession(true);
    try {
      const authUser = user ?? (await ensureAnonymousParticipant());
      setUser(authUser);
      startCountdown();
    } catch (err) {
      console.error("Session join error:", err);
      const msg = err instanceof Error ? err.message : "";
      if (
        msg.includes("operation-not-allowed") ||
        msg.includes("admin-restricted-operation")
      ) {
        toast.error(
          lang === "fr"
            ? "Connexion anonyme désactivée dans Firebase."
            : "Anonymous sign-in is disabled in Firebase.",
        );
      } else if (msg.includes("network-request-failed")) {
        toast.error(
          lang === "fr"
            ? "Hors ligne : vérifie ta connexion internet."
            : "Offline: check your internet connection.",
        );
      } else {
        toast.error(
          lang === "fr"
            ? "Impossible de rejoindre la session."
            : "Could not join the session.",
        );
      }
    } finally {
      setStartingSession(false);
    }
  };

  const handleFinish = async (result: GameResult) => {
    setLastResult(result);
    setStage("finished");

    if (isSolo) {
      const prev = soloBest;
      const improved =
        prev === null ||
        (game.sortOrder === "asc" ? result.score < prev : result.score > prev);
      if (improved) {
        localStorage.setItem(
          `glosings0n_solo_best_${game.slug}`,
          String(result.score),
        );
        window.dispatchEvent(new Event(SOLO_BEST_EVENT));
      }
      return;
    }

    if (!session || session.status !== "active") return;
    setSaveState("saving");
    try {
      const authUser = user ?? (await ensureAnonymousParticipant());
      setUser(authUser);
      const saved = await submitPlayerScore({
        gameSlug: game.slug,
        sessionCode,
        uid: authUser.uid,
        displayName: activeName.trim() || "Player",
        mascot: activeMascot,
        score: result.score,
        meta: result.meta,
      });
      setSaveState("saved");
      toast.success(
        saved.improved
          ? lang === "fr"
            ? `Nouveau record enregistré (${formatScoreMetric(game, saved.savedScore)}).`
            : `New personal best saved (${formatScoreMetric(game, saved.savedScore)}).`
          : lang === "fr"
            ? `Score envoyé. Meilleur conservé : ${formatScoreMetric(game, saved.savedScore)}.`
            : `Score saved. Best kept: ${formatScoreMetric(game, saved.savedScore)}.`,
      );
    } catch (err) {
      console.error("Score submission failed:", err);
      setSaveState("error");
      const msg = err instanceof Error ? err.message : "";
      toast.error(
        msg.includes("network")
          ? lang === "fr"
            ? "Hors ligne : impossible d'envoyer le score."
            : "Offline: could not submit your score."
          : lang === "fr"
            ? "Impossible d'enregistrer le score."
            : "Could not submit your score.",
      );
    }
  };

  const isActivePlay = stage === "countdown" || stage === "playing";

  return (
    <div
      className={
        isActivePlay
          ? "h-[100dvh] max-h-[100dvh] overflow-hidden overscroll-none flex flex-col select-none"
          : "min-h-screen flex flex-col"
      }
    >
      <ArcadeTopbar
        subtitle={`/ ${game.slug} / ${sessionCode}`}
        user={user}
        backHref="/"
      />

      <main
        id="main-content"
        className={
          isActivePlay
            ? "flex-1 min-h-0 max-w-[900px] mx-auto w-full px-4 sm:px-6 py-3 sm:py-4 flex flex-col justify-center overflow-hidden"
            : "flex-1 max-w-[900px] mx-auto w-full px-6 py-8 flex flex-col gap-5"
        }
      >
        {/* Session Header (hidden during active play so game stays zero-scroll) */}
        {!isActivePlay ? (
          <section className="arcade-surface p-5 sm:p-6 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--bg-tertiary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--color-cyan)]">
                  <AppIcon name={game.icon} size={20} strokeWidth={1.8} />
                </div>
                <div>
                  <h1 className="text-[1.25rem] font-semibold leading-tight">
                    {lang === "fr" ? game.titleFr : game.titleEn}
                  </h1>
                  <p className="font-mono text-xs text-[var(--color-cyan)]">
                    {isSolo
                      ? lang === "fr"
                        ? "Mode entraînement solo"
                        : "Solo practice mode"
                      : session
                        ? `${session.eventName} | #${session.sessionCode}`
                        : `Session #${sessionCode}`}
                  </p>
                </div>
              </div>

              {!isSolo ? (
                <Link
                  href={`/${game.slug}/${sessionCode}/leaderboard`}
                  className="arcade-btn h-9 px-3.5 text-xs font-mono"
                >
                  <AppIcon name="trophy" size={15} strokeWidth={2} />
                  {lang === "fr" ? "Classement" : "Leaderboard"}
                </Link>
              ) : null}
            </div>

            <p className="text-[0.96rem] text-[var(--text-secondary)] leading-[1.65]">
              {lang === "fr" ? game.instructionsFr : game.instructionsEn}
            </p>
          </section>
        ) : null}

        {/* Main Game / Auth / Result Card */}
        <section
          className={
            isActivePlay
              ? "arcade-surface p-4 sm:p-5 w-full max-h-full overflow-hidden flex flex-col justify-center"
              : "arcade-surface p-6"
          }
        >
          {isActivePlay ? (
            <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[var(--border-color)] shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <AppIcon
                  name={game.icon}
                  size={16}
                  strokeWidth={2}
                  className="text-[var(--color-cyan)] shrink-0"
                />
                <span className="font-semibold text-sm truncate">
                  {lang === "fr" ? game.titleFr : game.titleEn}
                </span>
                <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-[var(--color-cyan)] shrink-0">
                  {isSolo ? "Solo" : `#${sessionCode}`}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setStage("lobby")}
                className="arcade-btn h-8 px-3 text-xs font-mono shrink-0"
              >
                {lang === "fr" ? "Quitter" : "Exit"}
              </button>
            </div>
          ) : null}
          {!isSolo && sessionLoading ? (
            <div className="py-12 text-center font-mono text-sm text-[var(--text-muted)]">
              {lang === "fr"
                ? "Chargement de la session..."
                : "Loading session..."}
            </div>
          ) : !isSolo && !session ? (
            <div className="py-6 text-center flex flex-col items-center gap-4">
              <AppIcon
                name="warning"
                size={34}
                className="text-[var(--color-amber)]"
              />
              <div>
                <h2 className="text-lg font-semibold">
                  {lang === "fr"
                    ? `Session #${sessionCode} introuvable`
                    : `Session #${sessionCode} not found`}
                </h2>
                <p className="text-[0.94rem] text-[var(--text-secondary)] mt-1">
                  {lang === "fr"
                    ? "Vérifie le code ou demande à l'intervenant d'ouvrir la session depuis la console admin."
                    : "Double-check the code or wait for the speaker to launch this session from the admin console."}
                </p>
              </div>
              <Link
                href={`/${game.slug}/solo`}
                className="arcade-btn arcade-btn-primary h-11 px-5 text-sm"
              >
                <AppIcon name="play" size={16} strokeWidth={2} />
                {lang === "fr" ? "Mode solo" : "Play solo"}
              </Link>
            </div>
          ) : stage === "lobby" ? (
            <div className="flex flex-col gap-5">
              {isSolo ? (
                <div className="flex flex-col gap-4 items-center text-center py-4">
                  {soloBest !== null ? (
                    <div className="arcade-card px-4 py-2 font-mono text-sm text-[var(--color-cyan)]">
                      {lang === "fr" ? "Record local :" : "Local best:"}{" "}
                      {formatScoreMetric(game, soloBest)}
                    </div>
                  ) : null}
                  <button
                    type="button"
                    onClick={startCountdown}
                    className="arcade-btn arcade-btn-primary h-11 px-7 text-[0.95rem]"
                  >
                    <AppIcon name="play" size={17} strokeWidth={2} />
                    {lang === "fr" ? "Démarrer" : "Start"}
                  </button>
                </div>
              ) : session && session.status !== "active" ? (
                <div className="py-6 text-center flex flex-col items-center gap-4">
                  <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-[var(--color-amber-bg)] border border-[var(--color-amber)] text-[var(--color-amber)]">
                    {session.status}
                  </span>
                  <p className="text-[0.94rem] text-[var(--text-secondary)]">
                    {session.status === "paused"
                      ? lang === "fr"
                        ? "Cette session est actuellement en pause."
                        : "This session is currently paused."
                      : lang === "fr"
                        ? "Cette session est terminée."
                        : "This session has ended."}
                  </p>
                  <Link
                    href={`/${game.slug}/${sessionCode}/leaderboard`}
                    className="arcade-btn arcade-btn-primary h-11 px-5 text-sm"
                  >
                    <AppIcon name="trophy" size={16} strokeWidth={2} />
                    {lang === "fr" ? "Classement" : "Leaderboard"}
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between gap-3 flex-wrap arcade-card p-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <TechMascotAvatar mascotId={activeMascot} size={36} />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate">
                          {activeName.trim() ||
                            (lang === "fr" ? "Participant" : "Challenger")}
                        </div>
                        <div className="font-mono text-xs text-[var(--text-muted)]">
                          {lang === "fr"
                            ? "Aucune connexion requise"
                            : "No sign-in required"}
                        </div>
                      </div>
                    </div>
                    <div className="font-mono text-xs text-[var(--color-cyan)]">
                      {lang === "fr" ? "Essais" : "Attempts"}: {attemptsUsed} /{" "}
                      {maxAttempts}
                    </div>
                  </div>

                  {/* Username Input */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="player-nickname"
                      className="font-mono text-xs font-medium text-[var(--text-secondary)]"
                    >
                      {lang === "fr"
                        ? "Ton pseudo sur le classement"
                        : "Your leaderboard username"}
                    </label>
                    <span id="player-nickname-error" className="sr-only-error">
                      {nameInvalid
                        ? lang === "fr"
                          ? "Pseudo : entre un nom pour rejoindre la session."
                          : "Username: enter a name to join the session."
                        : ""}
                    </span>
                    <input
                      ref={nameInputRef}
                      id="player-nickname"
                      type="text"
                      maxLength={40}
                      value={activeName}
                      aria-invalid={nameInvalid || undefined}
                      aria-describedby={
                        nameInvalid ? "player-nickname-error" : undefined
                      }
                      onChange={(e) => {
                        const val = e.target.value;
                        setDraftName(val);
                        if (nameInvalid && val.trim()) {
                          setNameInvalid(false);
                          toast.clearErrors();
                        }
                        localStorage.setItem("glosings0n_player_name", val);
                      }}
                      className={`arcade-input font-medium h-11 text-sm ${
                        nameInvalid ? "app-field-shake" : ""
                      }`}
                      placeholder={lang === "fr" ? "Ex : dev_alice" : "e.g. dev_alice"}
                    />
                  </div>

                  {/* 10 Tech Mascot Selector */}
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-xs font-medium text-[var(--text-secondary)]">
                      {lang === "fr"
                        ? "Choisis ta mascotte tech (10)"
                        : "Pick your tech mascot (10)"}
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {TECH_MASCOTS.map((mascot) => {
                        const isSelected = activeMascot === mascot.id;
                        return (
                          <button
                            key={mascot.id}
                            type="button"
                            onClick={() => {
                              setDraftMascot(mascot.id);
                              localStorage.setItem(
                                "glosings0n_player_mascot",
                                mascot.id,
                              );
                            }}
                            className={`p-2 rounded-xl border text-left flex items-center gap-2.5 transition-colors cursor-pointer ${
                              isSelected
                                ? "border-[var(--color-cyan)] bg-[var(--color-cyan-tint)]"
                                : "border-[var(--border-color)] bg-[var(--bg-tertiary)] hover:border-[var(--color-cyan)]"
                            }`}
                          >
                            <TechMascotAvatar mascotId={mascot.id} size={32} />
                            <div className="min-w-0">
                              <div className="font-semibold text-xs truncate text-[var(--text-primary)]">
                                {mascot.name}
                              </div>
                              <div className="font-mono text-[10px] truncate text-[var(--text-muted)]">
                                {mascot.tech}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {myEntry ? (
                    <div className="arcade-card p-3.5 flex items-center justify-between text-sm">
                      <span>
                        {lang === "fr" ? "Ton meilleur :" : "Your best:"}{" "}
                        <strong className="font-mono text-[var(--color-cyan)]">
                          {myEntry.metricLabel}
                        </strong>
                      </span>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {lang === "fr" ? `Rang #${myRank}` : `Rank #${myRank}`} /{" "}
                        {leaderboard.length}
                      </span>
                    </div>
                  ) : null}

                  <button
                    type="button"
                    disabled={startingSession || !canPlaySession}
                    aria-busy={startingSession || undefined}
                    onClick={() => void handleStartSessionRun()}
                    className="arcade-btn arcade-btn-primary h-11 px-6 text-[0.95rem] w-full"
                  >
                    <AppIcon name="play" size={17} strokeWidth={2} />
                    {startingSession
                      ? lang === "fr"
                        ? "Préparation..."
                        : "Preparing..."
                      : attemptsUsed >= maxAttempts
                        ? lang === "fr"
                          ? "Limite atteinte"
                          : "Limit reached"
                        : lang === "fr"
                          ? `Démarrer (${game.durationLabel})`
                          : `Start (${game.durationLabel})`}
                  </button>
                </div>
              )}
            </div>
          ) : stage === "countdown" ? (
            <div className="py-14 flex flex-col items-center justify-center gap-3">
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {lang === "fr" ? "Prépare-toi..." : "Get ready..."}
              </span>
              <div className="font-mono text-6xl font-extrabold text-[var(--color-cyan)]">
                {countdown > 0 ? countdown : "Go!"}
              </div>
            </div>
          ) : stage === "playing" ? (
            <GameComponent
              key={runKey}
              lang={lang}
              onFinish={(res) => void handleFinish(res)}
            />
          ) : (
            <div className="py-4 flex flex-col items-center gap-5 text-center">
              <div className="w-13 h-13 rounded-2xl bg-[var(--color-cyan-tint)] border border-[var(--color-cyan)] flex items-center justify-center text-[var(--color-cyan)]">
                <AppIcon name="trophy" size={26} strokeWidth={1.8} />
              </div>

              <div>
                <div className="font-mono text-4xl font-extrabold text-[var(--color-cyan)]">
                  {lastResult
                    ? formatScoreMetric(game, lastResult.score)
                    : "-"}
                </div>
                <p className="text-[0.94rem] text-[var(--text-secondary)] mt-1">
                  {lastResult
                    ? lang === "fr"
                      ? lastResult.summaryFr
                      : lastResult.summaryEn
                    : ""}
                </p>
              </div>

              {!isSolo && (saveState === "saving" || myRank) ? (
                <div className="w-full arcade-card p-3.5 text-sm">
                  {saveState === "saving" ? (
                    <span className="font-mono text-[var(--text-muted)]">
                      {lang === "fr"
                        ? "Envoi au classement..."
                        : "Saving to leaderboard..."}
                    </span>
                  ) : (
                    <span className="font-mono text-[var(--color-cyan)]">
                      {lang === "fr" ? `Rang #${myRank}` : `Rank #${myRank}`} /{" "}
                      {leaderboard.length}
                    </span>
                  )}
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-center gap-3 w-full">
                {isSolo || canPlaySession ? (
                  <button
                    type="button"
                    onClick={startCountdown}
                    className="arcade-btn arcade-btn-primary h-11 px-5 text-sm"
                  >
                    <AppIcon name="refresh" size={16} strokeWidth={2} />
                    {lang === "fr" ? "Rejouer" : "Play again"}
                  </button>
                ) : null}

                {!isSolo ? (
                  <Link
                    href={`/${game.slug}/${sessionCode}/leaderboard`}
                    className="arcade-btn h-11 px-5 text-sm"
                  >
                    <AppIcon name="trophy" size={16} strokeWidth={2} />
                    {lang === "fr" ? "Classement" : "Leaderboard"}
                  </Link>
                ) : null}
              </div>
            </div>
          )}
        </section>

        {/* Top 5 Live Preview during Event Session (hidden during active play) */}
        {!isActivePlay && !isSolo && leaderboard.length > 0 ? (
          <section className="arcade-surface p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-xs font-semibold text-[var(--color-cyan)]">
                {lang === "fr"
                  ? `Top 5 en direct (${leaderboard.length} joueurs)`
                  : `Live top 5 (${leaderboard.length} players)`}
              </h2>
              <Link
                href={`/${game.slug}/${sessionCode}/leaderboard`}
                className="font-mono text-xs text-[var(--color-cyan)] hover:underline"
              >
                {lang === "fr" ? "Vue complète" : "Full board"}
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              {leaderboard.slice(0, 5).map((entry, idx) => (
                <div
                  key={entry.uid}
                  className={`arcade-card px-3.5 py-2.5 flex items-center justify-between text-sm ${
                    user?.uid === entry.uid
                      ? "border-[var(--color-cyan)]"
                      : ""
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono text-xs font-bold text-[var(--color-cyan)] w-6">
                      #{idx + 1}
                    </span>
                    <TechMascotAvatar mascotId={entry.mascot} size={28} />
                    <span className="font-medium truncate">
                      {entry.displayName}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-[var(--text-primary)]">
                    {entry.metricLabel}
                  </span>
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}
