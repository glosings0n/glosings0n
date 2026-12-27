"use client";

import { heroImg, logoSvg } from "@repo/assets";
import {
  adminRecordPlayerScore,
  ARCADE_GAMES,
  createArcadeSession,
  DEFAULT_MASCOT_ID,
  deleteArcadeSession,
  deletePlayerScore,
  generateQrDataUrl,
  getArcadeGame,
  getNextSequentialCode,
  getTechMascot,
  normalizeSessionCode,
  signInWithGoogle,
  signOutFirebase,
  subscribeAllSessions,
  subscribeArcadeConfig,
  subscribeAuthState,
  subscribeSessionLeaderboard,
  TECH_MASCOTS,
  updateArcadeConfig,
  updateArcadeSession,
  type ArcadeSession,
  type AuthUser,
  type PlayerScoreEntry,
  type SessionStatus,
  type TechMascotId,
} from "@repo/arcade";
import { useSpaceUrls } from "@/lib/urls";
import {
  AppIcon,
  AppSelect,
  TechMascotAvatar,
  toast,
  useStoredLang,
  useStoredTheme,
  type AppSelectOption,
} from "@repo/ui";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";

type AdminTab = "sessions" | "games";

interface PendingDelete {
  kind: "session" | "score";
  title: string;
  description: string;
  onConfirm: () => Promise<void>;
}

/** Neutralizes leading spreadsheet formula triggers (including after whitespace/newlines) in CSV cells. */
function csvCell(raw: string): string {
  const flat = raw.replace(/[\r\n\t]+/g, " ");
  const safe = /^\s*[=+\-@]/.test(flat) ? `'${flat}` : flat;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function AdminDashboardClient() {
  const [lang, setLang] = useStoredLang("glosings0n_arcade_lang", true);
  const [theme, toggleTheme] = useStoredTheme("glosings0n_arcade_theme");
  const { game: gameBaseUrl, portfolio: portfolioUrl } = useSpaceUrls();

  const langRef = useRef(lang);
  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  const [user, setUser] = useState<AuthUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<PendingDelete | null>(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const [tab, setTab] = useState<AdminTab>("sessions");
  const [sessions, setSessions] = useState<ArcadeSession[]>([]);
  const [enabledGames, setEnabledGames] = useState<string[]>(() =>
    ARCADE_GAMES.map((g) => g.slug),
  );
  const [filterGame, setFilterGame] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Create session form
  const [newGameSlug, setNewGameSlug] = useState(ARCADE_GAMES[0]!.slug);
  const [newEventName, setNewEventName] = useState("");
  const [newCode, setNewCode] = useState("00001");
  const [newMaxAttempts, setNewMaxAttempts] = useState(3);
  const [creating, setCreating] = useState(false);

  // Selected session for QR + Live Leaderboard inspector
  const [selectedSession, setSelectedSession] = useState<ArcadeSession | null>(
    null,
  );
  const [selectedScores, setSelectedScores] = useState<PlayerScoreEntry[]>([]);
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Manual score entry state
  const [manualName, setManualName] = useState("");
  const [manualMascot, setManualMascot] =
    useState<TechMascotId>(DEFAULT_MASCOT_ID);
  const [manualScore, setManualScore] = useState("");
  const [manualFieldError, setManualFieldError] = useState<
    "name" | "score" | null
  >(null);
  const [manualErrorText, setManualErrorText] = useState("");
  const manualNameRef = useRef<HTMLInputElement>(null);
  const manualScoreRef = useRef<HTMLInputElement>(null);
  const [savingManual, setSavingManual] = useState(false);

  useEffect(() => {
    let active = true;

    const unsub = subscribeAuthState((nextUser) => {
      if (!active) return;

      if (!nextUser) {
        setUser(null);
        setAuthorized(false);
        setAuthReady(true);
        return;
      }

      setAuthReady(false);
      void (async () => {
        try {
          const idToken = await nextUser.getIdToken();
          const res = await fetch("/api/admin/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ idToken }),
          });
          if (!active) return;

          if (res.ok) {
            setUser(nextUser);
            setAuthorized(true);
            toast.clearErrors();
          } else if (res.status === 500) {
            await signOutFirebase();
            setUser(null);
            setAuthorized(false);
            toast.error(
              langRef.current === "fr"
                ? "Configuration administrateur manquante côté serveur."
                : "Server admin allowlist configuration is missing.",
            );
          } else {
            await signOutFirebase();
            setUser(null);
            setAuthorized(false);
            toast.error(
              langRef.current === "fr"
                ? "Accès refusé pour ce compte Google."
                : "Access denied for this Google account.",
            );
          }
        } catch (err) {
          console.error("Admin verification error:", err);
          if (!active) return;
          setUser(null);
          setAuthorized(false);
          toast.error(
            langRef.current === "fr"
              ? "Impossible de vérifier la session auprès du serveur."
              : "Unable to verify session with the server.",
          );
        } finally {
          if (active) setAuthReady(true);
        }
      })();
    });

    return () => {
      active = false;
      unsub();
    };
  }, []);

  useEffect(() => {
    if (!authorized) return;
    const unsubSessions = subscribeAllSessions((list, err) => {
      if (err) {
        console.error("Sessions listener error:", err);
        toast.error(
          langRef.current === "fr"
            ? "Connexion Firestore interrompue pour les sessions."
            : "Firestore connection error while loading sessions.",
        );
        return;
      }
      setSessions(list);
    });
    const unsubCfg = subscribeArcadeConfig((cfg, err) => {
      if (err) {
        console.error("Config listener error:", err);
        return;
      }
      if (cfg && Array.isArray(cfg.enabledGames) && cfg.enabledGames.length > 0) {
        setEnabledGames(cfg.enabledGames);
      }
    });
    return () => {
      unsubSessions();
      unsubCfg();
    };
  }, [authorized]);

  useEffect(() => {
    if (!authorized || !selectedSession) {
      return;
    }

    const joinUrl = `${gameBaseUrl}/${selectedSession.gameSlug}/${selectedSession.sessionCode}`;
    void generateQrDataUrl(joinUrl).then(setQrDataUrl);

    return subscribeSessionLeaderboard(
      selectedSession.gameSlug,
      selectedSession.sessionCode,
      selectedSession.sortOrder,
      (entries, err) => {
        if (err) {
          console.error("Leaderboard listener error:", err);
          toast.error(
            langRef.current === "fr"
              ? "Impossible de charger le classement de la session."
              : "Could not load the session leaderboard.",
          );
          return;
        }
        setSelectedScores(entries);
      },
      100,
    );
  }, [authorized, gameBaseUrl, selectedSession]);

  useEffect(() => {
    if (!pendingDelete || confirmingDelete) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPendingDelete(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pendingDelete, confirmingDelete]);

  const handleGoogleLogin = async () => {
    toast.clearErrors();
    setSigningIn(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String((err as { code?: unknown }).code ?? "")
          : "";
      if (
        code === "auth/popup-closed-by-user" ||
        code === "auth/cancelled-popup-request"
      ) {
        return;
      }
      console.error("Google sign-in failed:", err);
      if (code === "auth/popup-blocked") {
        toast.error(
          lang === "fr"
            ? "Fenêtre Google bloquée par le navigateur."
            : "Google sign-in popup was blocked by the browser.",
        );
      } else if (code === "auth/network-request-failed") {
        toast.error(
          lang === "fr"
            ? "Hors ligne : vérifie ta connexion internet."
            : "Offline: check your internet connection.",
        );
      } else {
        toast.error(
          lang === "fr"
            ? "Connexion Google impossible pour le moment."
            : "Google sign-in could not be completed.",
        );
      }
    } finally {
      setSigningIn(false);
    }
  };

  const gameOptions = useMemo<AppSelectOption[]>(
    () =>
      ARCADE_GAMES.map((g) => ({
        value: g.slug,
        label: lang === "fr" ? g.titleFr : g.titleEn,
        hint: g.durationLabel,
        icon: g.icon,
      })),
    [lang],
  );

  const filterGameOptions = useMemo<AppSelectOption[]>(
    () => [
      {
        value: "all",
        label: lang === "fr" ? "Tous les jeux" : "All Games",
        icon: "layers",
      },
      ...ARCADE_GAMES.map((g) => ({
        value: g.slug,
        label: lang === "fr" ? g.titleFr : g.titleEn,
        icon: g.icon,
      })),
    ],
    [lang],
  );

  const maxAttemptsOptions = useMemo<AppSelectOption[]>(
    () =>
      ["1", "2", "3", "5", "10"].map((num) => ({
        value: num,
        label: num,
      })),
    [],
  );

  const mascotOptions = useMemo<AppSelectOption<TechMascotId>[]>(
    () =>
      TECH_MASCOTS.map((m) => ({
        value: m.id,
        label: m.name,
        hint: m.tech,
      })),
    [],
  );

  const handleSuggestNextCode = async (slug = newGameSlug) => {
    try {
      const next = await getNextSequentialCode(slug);
      setNewCode(next);
    } catch {
      setNewCode("00001");
    }
  };

  const handleCreateSession = async (e: FormEvent) => {
    e.preventDefault();
    toast.clearErrors();
    setCreating(true);
    try {
      const code = normalizeSessionCode(newCode) || (await getNextSequentialCode(newGameSlug));
      const created = await createArcadeSession({
        gameSlug: newGameSlug,
        sessionCode: code,
        eventName: newEventName || `Session #${code}`,
        maxAttemptsPerPlayer: newMaxAttempts,
      });
      setSelectedSession(created);
      setNewEventName("");
      const nextSuggested = await getNextSequentialCode(newGameSlug);
      setNewCode(nextSuggested);
      toast.success(
        lang === "fr"
          ? `Session #${created.sessionCode} créée.`
          : `Session #${created.sessionCode} created.`,
      );
    } catch (err) {
      console.error("Create session error:", err);
      const isDuplicate =
        err instanceof Error && err.message === "SESSION_ALREADY_EXISTS";
      toast.error(
        isDuplicate
          ? lang === "fr"
            ? "Ce code de session existe déjà pour ce jeu."
            : "This session code already exists for this game."
          : lang === "fr"
            ? "Impossible de créer la session."
            : "Could not create the session.",
      );
    } finally {
      setCreating(false);
    }
  };

  const handleToggleGameEnabled = async (slug: string) => {
    const next = enabledGames.includes(slug)
      ? enabledGames.filter((s) => s !== slug)
      : [...enabledGames, slug];
    if (next.length === 0) {
      toast.warning(
        lang === "fr"
          ? "Au moins un jeu doit rester actif."
          : "At least one game must stay active.",
      );
      return;
    }
    setEnabledGames(next);
    try {
      await updateArcadeConfig({ enabledGames: next });
      toast.success(
        lang === "fr" ? "Catalogue mis à jour." : "Game catalog updated.",
      );
    } catch (err) {
      console.error("Update catalog error:", err);
      toast.error(
        lang === "fr"
          ? "Impossible de mettre à jour le catalogue."
          : "Could not update the game catalog.",
      );
    }
  };

  const handleStatusChange = async (s: ArcadeSession, status: SessionStatus) => {
    try {
      await updateArcadeSession(s.id, { status });
      if (selectedSession?.id === s.id) {
        setSelectedSession({ ...s, status });
      }
      toast.success(
        status === "active"
          ? lang === "fr"
            ? `Session #${s.sessionCode} ouverte.`
            : `Session #${s.sessionCode} is active.`
          : status === "paused"
            ? lang === "fr"
              ? `Session #${s.sessionCode} mise en pause.`
              : `Session #${s.sessionCode} paused.`
            : lang === "fr"
              ? `Session #${s.sessionCode} archivée.`
              : `Session #${s.sessionCode} archived.`,
      );
    } catch (err) {
      console.error("Status change error:", err);
      toast.error(
        lang === "fr"
          ? "Impossible de modifier le statut."
          : "Could not update session status.",
      );
    }
  };

  const requestDeleteSession = (s: ArcadeSession) => {
    setPendingDelete({
      kind: "session",
      title:
        lang === "fr"
          ? `Supprimer la session #${s.sessionCode}`
          : `Delete session #${s.sessionCode}`,
      description:
        lang === "fr"
          ? `La session "${s.eventName}" et son classement seront supprimés définitivement.`
          : `Session "${s.eventName}" and its leaderboard will be permanently removed.`,
      onConfirm: async () => {
        await deleteArcadeSession(s.id);
        if (selectedSession?.id === s.id) {
          setSelectedSession(null);
        }
        toast.success(
          lang === "fr"
            ? `Session #${s.sessionCode} supprimée.`
            : `Session #${s.sessionCode} deleted.`,
        );
      },
    });
  };

  const requestDeleteScore = (sessionId: string, entry: PlayerScoreEntry) => {
    setPendingDelete({
      kind: "score",
      title:
        lang === "fr"
          ? `Supprimer le score de ${entry.displayName}`
          : `Delete score for ${entry.displayName}`,
      description:
        lang === "fr"
          ? "Ce score sera retiré définitivement du classement de la session."
          : "This score will be permanently removed from the session leaderboard.",
      onConfirm: async () => {
        await deletePlayerScore(sessionId, entry.uid);
        toast.success(
          lang === "fr"
            ? `Score de ${entry.displayName} supprimé.`
            : `Removed score for ${entry.displayName}.`,
        );
      },
    });
  };

  const confirmPendingDelete = async () => {
    if (!pendingDelete) return;
    setConfirmingDelete(true);
    try {
      await pendingDelete.onConfirm();
      setPendingDelete(null);
    } catch (err) {
      console.error("Delete action failed:", err);
      toast.error(
        lang === "fr"
          ? "Suppression impossible pour le moment."
          : "Deletion could not be completed.",
      );
    } finally {
      setConfirmingDelete(false);
    }
  };

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      toast.success(lang === "fr" ? "Lien copié." : "Link copied.");
      setTimeout(() => setCopiedId(null), 1600);
    } catch (err) {
      console.error("Clipboard copy error:", err);
      toast.error(
        lang === "fr"
          ? "Copie refusée par le navigateur."
          : "Clipboard access was blocked by the browser.",
      );
    }
  };

  const handleRecordManualScore = async (e: FormEvent) => {
    e.preventDefault();
    toast.clearErrors();
    if (!selectedSession) return;
    if (!manualName.trim()) {
      const msg =
        lang === "fr" ? "Pseudo : champ requis." : "Username: required field.";
      setManualFieldError("name");
      setManualErrorText(msg);
      manualNameRef.current?.focus();
      toast.error(msg);
      return;
    }
    const numeric = Number(manualScore);
    if (!manualScore.trim() || !Number.isFinite(numeric) || numeric < 0) {
      const msg =
        lang === "fr"
          ? "Score : entre un nombre positif."
          : "Score: enter a positive number.";
      setManualFieldError("score");
      setManualErrorText(msg);
      manualScoreRef.current?.focus();
      toast.error(msg);
      return;
    }

    setManualFieldError(null);
    setManualErrorText("");
    setSavingManual(true);
    try {
      await adminRecordPlayerScore({
        session: selectedSession,
        displayName: manualName,
        mascot: manualMascot,
        score: numeric,
      });
      toast.success(
        lang === "fr"
          ? `Score enregistré pour ${manualName.trim()}.`
          : `Score saved for ${manualName.trim()}.`,
      );
      setManualName("");
      setManualScore("");
    } catch (err) {
      console.error("Manual score save error:", err);
      toast.error(
        lang === "fr"
          ? "Impossible d'enregistrer le score."
          : "Could not save the score.",
      );
    } finally {
      setSavingManual(false);
    }
  };

  const exportCsv = () => {
    if (!selectedSession || selectedScores.length === 0) return;
    const header = "Rank,Username,Mascot,Score,Metric,Attempts,Session\n";
    const rows = selectedScores
      .map(
        (entry, i) =>
          `${i + 1},${csvCell(entry.displayName)},${csvCell(getTechMascot(entry.mascot).name)},${entry.score},${csvCell(entry.metricLabel)},${entry.attempts},${csvCell(`#${selectedSession.sessionCode}`)}`,
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${selectedSession.gameSlug}-${selectedSession.sessionCode}-scores.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(lang === "fr" ? "Export CSV prêt." : "CSV exported.");
  };

  const filteredSessions = sessions.filter((s) => {
    if (filterGame !== "all" && s.gameSlug !== filterGame) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      return (
        s.eventName.toLowerCase().includes(q) ||
        s.sessionCode.toLowerCase().includes(q) ||
        s.gameSlug.toLowerCase().includes(q)
      );
    }
    return true;
  });

  if (!authReady || !authorized) {
    return (
      <div className="h-[100dvh] max-h-[100dvh] overflow-hidden relative bg-[var(--bg-primary)]">
        {/* Clean Floating Header matching Portfolio Hero (no line, no bg) */}
        <header className="admin-hero-header">
          <div className="w-full h-full px-5 sm:px-[2%] flex items-center justify-between gap-3">
            <a
              href={portfolioUrl}
              className="flex items-center gap-3 text-[var(--text-primary)] hover:text-[var(--color-cyan)] transition-colors"
            >
              <img
                src={logoSvg.src}
                alt="glosings0n logo"
                width={30}
                height={30}
                style={{ filter: "var(--logo-filter)" }}
              />
              <span className="font-mono font-semibold text-xl tracking-tight">
                glosings0n
              </span>
            </a>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 font-semibold text-xs">
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`px-1.5 py-1 cursor-pointer transition-colors ${
                    lang === "en"
                      ? "text-[var(--color-cyan)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--color-cyan)]"
                  }`}
                >
                  EN
                </button>
                <span className="text-[var(--border-color)] select-none">|</span>
                <button
                  type="button"
                  onClick={() => setLang("fr")}
                  className={`px-1.5 py-1 cursor-pointer transition-colors ${
                    lang === "fr"
                      ? "text-[var(--color-cyan)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--color-cyan)]"
                  }`}
                >
                  FR
                </button>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className="p-2 text-[var(--text-secondary)] hover:text-[var(--color-cyan)] cursor-pointer transition-colors"
                aria-label="Toggle theme"
              >
                <AppIcon
                  name={theme === "dark" ? "sun" : "moon"}
                  size={18}
                  strokeWidth={2}
                />
              </button>
            </div>
          </div>
        </header>

        {/* Full-Viewport Hero Login Section */}
        <section id="main-content" className="admin-hero-section">
          <img
            src={heroImg.src}
            alt="Georges Byona"
            width={1024}
            height={1024}
            className="admin-hero-bg-img"
          />

          <div className="relative z-10 w-full px-5 sm:px-[6%]">
            <div className="max-w-xl flex flex-col gap-6 items-center md:items-start text-center md:text-left">
              <h1 className="text-5xl sm:text-6xl lg:text-[4rem] font-semibold tracking-[-1.5px] leading-[1.1] text-[var(--text-primary)]">
                {lang === "fr" ? "Régie Arcade" : "Arcade Control"}{" "}
                <span className="font-mono font-normal text-[var(--color-cyan)]">
                  | Admin
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-lg">
                {lang === "fr"
                  ? "Lancez vos sessions en direct, générez les QR codes et pilotez les classements temps réel."
                  : "Launch live event sessions, generate room QR codes, and manage real-time leaderboards."}
              </p>

              {!authReady ? (
                <div className="h-12 flex items-center font-mono text-sm text-[var(--text-muted)]">
                  ...
                </div>
              ) : (
                <div className="pt-1">
                  <button
                    type="button"
                    disabled={signingIn}
                    aria-busy={signingIn || undefined}
                    onClick={() => void handleGoogleLogin()}
                    className="admin-btn admin-btn-primary h-13 px-7 text-base font-semibold"
                  >
                    <AppIcon name="google" size={18} strokeWidth={2} />
                    {signingIn
                      ? lang === "fr"
                        ? "Connexion..."
                        : "Signing in..."
                      : lang === "fr"
                        ? "Connexion Google"
                        : "Google login"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Topbar */}
      <header className="sticky top-0 z-50 h-16 bg-[var(--bg-secondary)] border-b border-[var(--border-color)]">
        <div className="w-full px-5 h-full flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <a
              href={portfolioUrl}
              className="flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--color-cyan)] shrink-0"
            >
              <img
                src={logoSvg.src}
                alt="glosings0n logo"
                width={24}
                height={24}
                style={{ filter: "var(--logo-filter)" }}
              />
              <span className="font-mono font-semibold text-base">
                glosings0n
              </span>
            </a>
            <span className="font-mono text-sm font-medium text-[var(--color-cyan)] truncate">
              / admin
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {user ? (
              <button
                type="button"
                onClick={() => void signOutFirebase()}
                className="admin-btn h-9 px-3 text-xs font-mono"
              >
                <span className="hidden sm:inline">{user.email}</span>
                <AppIcon name="logout" size={15} strokeWidth={2} />
              </button>
            ) : null}

            <div className="flex items-center p-0.5 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-color)] h-9">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2 h-full rounded-md font-mono text-xs font-bold ${
                  lang === "en"
                    ? "bg-[var(--color-cyan)] text-[var(--text-on-accent)]"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={`px-2 h-full rounded-md font-mono text-xs font-bold ${
                  lang === "fr"
                    ? "bg-[var(--color-cyan)] text-[var(--text-on-accent)]"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                FR
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="admin-btn w-9 h-9"
              aria-label="Toggle theme"
            >
              <AppIcon
                name={theme === "dark" ? "sun" : "moon"}
                size={17}
                strokeWidth={2}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1 w-full px-5 sm:px-8 py-6">
        <div className="flex flex-col gap-6">
            {/* Navigation Tabs */}
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setTab("sessions")}
                  className={`admin-btn h-10 px-4 text-sm ${
                    tab === "sessions" ? "admin-btn-primary" : ""
                  }`}
                >
                  <AppIcon name="qr" size={16} strokeWidth={2} />
                  {lang === "fr"
                    ? `Sessions (${sessions.length})`
                    : `Sessions (${sessions.length})`}
                </button>
                <button
                  type="button"
                  onClick={() => setTab("games")}
                  className={`admin-btn h-10 px-4 text-sm ${
                    tab === "games" ? "admin-btn-primary" : ""
                  }`}
                >
                  <AppIcon name="game" size={16} strokeWidth={2} />
                  {lang === "fr" ? "Jeux (10)" : "Games (10)"}
                </button>
              </div>

              <a
                href={gameBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="admin-btn h-10 px-4 text-xs font-mono"
              >
                <AppIcon name="external" size={15} strokeWidth={2} />
                game.glosings0n.dev
              </a>
            </div>

            {tab === "sessions" ? (
              <>
                {/* Create Session Form */}
                <section className="admin-surface p-5 sm:p-6">
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <AppIcon
                      name="add"
                      size={18}
                      className="text-[var(--color-cyan)]"
                    />
                    {lang === "fr"
                      ? "Lancer une nouvelle session d'événement"
                      : "Launch New Event Session"}
                  </h2>

                  <form
                    onSubmit={(e) => void handleCreateSession(e)}
                    className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
                  >
                    <div className="md:col-span-3 flex flex-col gap-1">
                      <label
                        htmlFor="admin-new-game"
                        className="font-mono text-xs text-[var(--text-muted)]"
                      >
                        {lang === "fr" ? "Jeu" : "Game"}
                      </label>
                      <AppSelect
                        id="admin-new-game"
                        value={newGameSlug}
                        options={gameOptions}
                        onChange={(val) => {
                          setNewGameSlug(val);
                          void handleSuggestNextCode(val);
                        }}
                      />
                    </div>

                    <div className="md:col-span-4 flex flex-col gap-1">
                      <label
                        htmlFor="admin-new-event"
                        className="font-mono text-xs text-[var(--text-muted)]"
                      >
                        {lang === "fr" ? "Nom de l'événement" : "Event name"}
                      </label>
                      <input
                        id="admin-new-event"
                        type="text"
                        value={newEventName}
                        onChange={(e) => setNewEventName(e.target.value)}
                        placeholder="DevFest Kigali 2026 | Flutter Talk"
                        className="admin-input h-11 text-sm"
                      />
                    </div>

                    <div className="md:col-span-3 flex flex-col gap-1">
                      <label
                        htmlFor="admin-new-code"
                        className="font-mono text-xs text-[var(--text-muted)]"
                      >
                        {lang === "fr" ? "Code / Slug URL" : "Session code"}
                      </label>
                      <div className="flex gap-1.5">
                        <input
                          id="admin-new-code"
                          type="text"
                          value={newCode}
                          onChange={(e) => setNewCode(e.target.value)}
                          placeholder="00001 / devfest-2026"
                          className="admin-input h-11 font-mono text-sm flex-1 min-w-0"
                        />
                        <button
                          type="button"
                          onClick={() => void handleSuggestNextCode()}
                          className="admin-btn h-11 px-3 text-xs font-mono shrink-0"
                          title={
                            lang === "fr"
                              ? "Prochain code séquentiel"
                              : "Auto next sequential code"
                          }
                        >
                          {lang === "fr" ? "Suivant" : "Auto"}
                        </button>
                      </div>
                    </div>

                    <div className="md:col-span-2 flex flex-col gap-1">
                      <label
                        htmlFor="admin-new-attempts"
                        className="font-mono text-xs text-[var(--text-muted)]"
                      >
                        {lang === "fr" ? "Essais max" : "Max runs"}
                      </label>
                      <AppSelect
                        id="admin-new-attempts"
                        value={String(newMaxAttempts)}
                        options={maxAttemptsOptions}
                        onChange={(val) => setNewMaxAttempts(Number(val))}
                        triggerClassName="font-mono text-sm"
                      />
                    </div>

                    <div className="md:col-span-12 flex items-center justify-between gap-3 pt-2">
                      <span className="font-mono text-xs text-[var(--color-cyan)] truncate">
                        {gameBaseUrl}/{newGameSlug}/
                        {normalizeSessionCode(newCode) || "00001"}
                      </span>
                      <button
                        type="submit"
                        disabled={creating}
                        aria-busy={creating || undefined}
                        className="admin-btn admin-btn-primary h-11 px-5 text-sm shrink-0"
                      >
                        <AppIcon name="play" size={16} strokeWidth={2} />
                        {creating
                          ? "..."
                          : lang === "fr"
                            ? "Créer"
                            : "Launch"}
                      </button>
                    </div>
                  </form>
                </section>

                {/* Sessions + Inspector Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left: Sessions List */}
                  <section className="lg:col-span-7 admin-surface p-5 flex flex-col gap-4">
                    <div className="flex flex-wrap gap-2 items-center justify-between">
                      <div className="w-full sm:w-56">
                        <AppSelect
                          value={filterGame}
                          options={filterGameOptions}
                          onChange={setFilterGame}
                          triggerClassName="h-10 text-xs font-mono"
                        />
                      </div>

                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={
                          lang === "fr"
                            ? "Rechercher code ou événement..."
                            : "Search code or event..."
                        }
                        className="admin-input h-10 text-xs flex-1 min-w-[180px]"
                      />
                    </div>

                    <div className="flex flex-col gap-3">
                      {filteredSessions.length === 0 ? (
                        <p className="py-8 text-center text-sm text-[var(--text-muted)]">
                          {lang === "fr"
                            ? "Aucune session pour le moment."
                            : "No sessions created yet."}
                        </p>
                      ) : (
                        filteredSessions.map((s) => {
                          const gameMeta = getArcadeGame(s.gameSlug);
                          const isSelected = selectedSession?.id === s.id;
                          const joinUrl = `${gameBaseUrl}/${s.gameSlug}/${s.sessionCode}`;
                          const boardUrl = `${joinUrl}/leaderboard`;
                          return (
                            <div
                              key={s.id}
                              className={`admin-card p-4 flex flex-col gap-3 ${
                                isSelected
                                  ? "border-[var(--color-cyan)]"
                                  : ""
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="font-mono text-xs font-bold text-[var(--color-cyan)]">
                                      {gameMeta?.titleEn || s.gameSlug}
                                    </span>
                                    <span className="font-mono text-xs text-[var(--text-muted)]">
                                      #{s.sessionCode}
                                    </span>
                                    <span
                                      className={`font-mono text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                                        s.status === "active"
                                          ? "bg-[var(--color-green-bg)] border-[var(--color-green)] text-[var(--color-green)]"
                                          : s.status === "paused"
                                            ? "bg-[var(--color-amber-bg)] border-[var(--color-amber)] text-[var(--color-amber)]"
                                            : "bg-[var(--bg-secondary)] border-[var(--color-cyan)] text-[var(--color-cyan)]"
                                      }`}
                                    >
                                      {s.status === "ended"
                                        ? lang === "fr"
                                          ? "Archivée"
                                          : "Archived"
                                        : s.status === "active"
                                          ? "Active"
                                          : lang === "fr"
                                            ? "En pause"
                                            : "Paused"}
                                    </span>
                                  </div>
                                  <h3 className="font-bold text-base mt-1">
                                    {s.eventName}
                                  </h3>
                                </div>

                                <div className="flex gap-1.5 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => setSelectedSession(s)}
                                    className="admin-btn h-8 px-2.5 text-xs font-mono"
                                    title="Inspect QR & Leaderboard"
                                  >
                                    <AppIcon name="qr" size={14} />
                                    <AppIcon name="trophy" size={14} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => requestDeleteSession(s)}
                                    className="admin-btn h-8 px-2.5 text-xs text-[var(--color-red)]"
                                    title="Delete session"
                                    aria-label={lang === "fr" ? "Supprimer" : "Delete"}
                                  >
                                    <AppIcon name="trash" size={14} />
                                  </button>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                                <button
                                  type="button"
                                  onClick={() =>
                                    void handleCopy(`join-${s.id}`, joinUrl)
                                  }
                                  className="admin-btn h-8 px-2.5"
                                >
                                  <AppIcon
                                    name={
                                      copiedId === `join-${s.id}`
                                        ? "check"
                                        : "copy"
                                    }
                                    size={13}
                                  />
                                  {copiedId === `join-${s.id}`
                                    ? lang === "fr"
                                      ? "Copié"
                                      : "Copied"
                                    : lang === "fr"
                                      ? "Lien jeu"
                                      : "Join URL"}
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    void handleCopy(`board-${s.id}`, boardUrl)
                                  }
                                  className="admin-btn h-8 px-2.5"
                                >
                                  <AppIcon
                                    name={
                                      copiedId === `board-${s.id}`
                                        ? "check"
                                        : "copy"
                                    }
                                    size={13}
                                  />
                                  {copiedId === `board-${s.id}`
                                    ? lang === "fr"
                                      ? "Copié"
                                      : "Copied"
                                    : lang === "fr"
                                      ? "Lien top"
                                      : "Board URL"}
                                </button>
                                <a
                                  href={boardUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="admin-btn h-8 px-2.5"
                                >
                                  <AppIcon name="external" size={13} />
                                  {lang === "fr" ? "Classement" : "Leaderboard"}
                                </a>
                                {s.status !== "active" ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void handleStatusChange(s, "active")
                                    }
                                    className="admin-btn h-8 px-2.5 text-[var(--color-green)]"
                                  >
                                    <AppIcon name="play" size={13} />
                                    {s.status === "ended"
                                      ? lang === "fr"
                                        ? "Réouvrir"
                                        : "Reopen"
                                      : lang === "fr"
                                        ? "Reprendre"
                                        : "Resume"}
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void handleStatusChange(s, "paused")
                                    }
                                    className="admin-btn h-8 px-2.5 text-[var(--color-amber)]"
                                  >
                                    <AppIcon name="pause" size={13} />
                                    Pause
                                  </button>
                                )}
                                {s.status !== "ended" ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void handleStatusChange(s, "ended")
                                    }
                                    className="admin-btn h-8 px-2.5 text-[var(--color-red)]"
                                  >
                                    <AppIcon name="stop" size={13} />
                                    {lang === "fr" ? "Arrêter" : "Stop"}
                                  </button>
                                ) : null}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </section>

                  {/* Right: Selected Session QR + Live Leaderboard */}
                  <section className="lg:col-span-5 admin-surface p-5 flex flex-col gap-4">
                    {!selectedSession ? (
                      <div className="py-12 text-center text-sm text-[var(--text-muted)]">
                        {lang === "fr"
                          ? "Sélectionne une session pour afficher son QR code et son classement en direct."
                          : "Select a session to display its QR code and live leaderboard."}
                      </div>
                    ) : (
                      <>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="font-mono text-xs text-[var(--color-cyan)]">
                              {selectedSession.gameSlug} / #
                              {selectedSession.sessionCode}
                            </span>
                            <h3 className="text-lg font-bold">
                              {selectedSession.eventName}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={exportCsv}
                            disabled={selectedScores.length === 0}
                            className="admin-btn h-9 px-3 text-xs font-mono"
                          >
                            <AppIcon name="download" size={14} />
                            CSV
                          </button>
                        </div>

                        {qrDataUrl ? (
                          <div className="admin-card p-4 flex flex-col items-center gap-3">
                            <img
                              src={qrDataUrl}
                              alt="Session QR Code"
                              width={190}
                              height={190}
                              className="rounded-lg bg-white p-1.5"
                            />
                            <div className="flex gap-2">
                              <a
                                href={qrDataUrl}
                                download={`${selectedSession.gameSlug}-${selectedSession.sessionCode}-qr.png`}
                                className="admin-btn h-8 px-3 text-xs font-mono"
                              >
                                <AppIcon name="download" size={13} />
                                {lang === "fr" ? "Télécharger QR" : "QR PNG"}
                              </a>
                              <a
                                href={`${gameBaseUrl}/${selectedSession.gameSlug}/${selectedSession.sessionCode}/leaderboard`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="admin-btn admin-btn-primary h-8 px-3 text-xs font-mono"
                              >
                                <AppIcon name="fullscreen" size={13} />
                                {lang === "fr" ? "Projecteur" : "Projector"}
                              </a>
                            </div>
                          </div>
                        ) : null}

                        <div className="admin-card px-3 py-2.5 flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-[var(--color-cyan)] truncate">
                            {gameBaseUrl}/{selectedSession.gameSlug}/
                            {selectedSession.sessionCode}/leaderboard
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              void handleCopy(
                                `insp-board-${selectedSession.id}`,
                                `${gameBaseUrl}/${selectedSession.gameSlug}/${selectedSession.sessionCode}/leaderboard`,
                              )
                            }
                            className="admin-btn h-7 px-2.5 text-[11px] font-mono shrink-0"
                          >
                            <AppIcon
                              name={
                                copiedId === `insp-board-${selectedSession.id}`
                                  ? "check"
                                  : "copy"
                              }
                              size={12}
                            />
                            {copiedId === `insp-board-${selectedSession.id}`
                              ? lang === "fr"
                                ? "Copié"
                                : "Copied"
                              : lang === "fr"
                                ? "Copier"
                                : "Copy"}
                          </button>
                        </div>

                        <form
                          onSubmit={(e) => void handleRecordManualScore(e)}
                          className="admin-card p-3 flex flex-col gap-2.5"
                          noValidate
                        >
                          <div className="font-mono text-[11px] text-[var(--text-muted)]">
                            {lang === "fr"
                              ? "Ajouter un participant (pseudo / points)"
                              : "Record participant score"}
                          </div>
                          <span id="manual-score-error" className="sr-only-error">
                            {manualErrorText}
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                            <div className="flex flex-col gap-1 sm:col-span-5">
                              <label
                                htmlFor="admin-manual-name"
                                className="font-mono text-[10px] text-[var(--text-muted)]"
                              >
                                {lang === "fr" ? "Pseudo" : "Username"}
                              </label>
                              <input
                                id="admin-manual-name"
                                ref={manualNameRef}
                                type="text"
                                value={manualName}
                                aria-invalid={
                                  manualFieldError === "name" || undefined
                                }
                                aria-describedby={
                                  manualFieldError === "name"
                                    ? "manual-score-error"
                                    : undefined
                                }
                                onChange={(e) => {
                                  setManualName(e.target.value);
                                  if (
                                    manualFieldError === "name" &&
                                    e.target.value.trim()
                                  ) {
                                    setManualFieldError(null);
                                    setManualErrorText("");
                                    toast.clearErrors();
                                  }
                                }}
                                maxLength={40}
                                placeholder={
                                  lang === "fr" ? "Ex : alice" : "e.g. alice"
                                }
                                className={`admin-input h-9 text-xs ${
                                  manualFieldError === "name"
                                    ? "app-field-shake"
                                    : ""
                                }`}
                              />
                            </div>
                            <div className="flex flex-col gap-1 sm:col-span-4">
                              <label
                                htmlFor="admin-manual-mascot"
                                className="font-mono text-[10px] text-[var(--text-muted)]"
                              >
                                {lang === "fr" ? "Mascotte" : "Mascot"}
                              </label>
                              <AppSelect
                                id="admin-manual-mascot"
                                value={manualMascot}
                                options={mascotOptions}
                                onChange={setManualMascot}
                                triggerClassName="h-9 text-xs"
                              />
                            </div>
                            <div className="flex flex-col gap-1 sm:col-span-3">
                              <label
                                htmlFor="admin-manual-score"
                                className="font-mono text-[10px] text-[var(--text-muted)]"
                              >
                                {lang === "fr" ? "Points" : "Score"}
                              </label>
                              <input
                                id="admin-manual-score"
                                ref={manualScoreRef}
                                type="number"
                                min={0}
                                max={1000000}
                                value={manualScore}
                                aria-invalid={
                                  manualFieldError === "score" || undefined
                                }
                                aria-describedby={
                                  manualFieldError === "score"
                                    ? "manual-score-error"
                                    : undefined
                                }
                                onChange={(e) => {
                                  setManualScore(e.target.value);
                                  if (
                                    manualFieldError === "score" &&
                                    e.target.value.trim()
                                  ) {
                                    setManualFieldError(null);
                                    setManualErrorText("");
                                    toast.clearErrors();
                                  }
                                }}
                                placeholder="0"
                                className={`admin-input h-9 text-xs font-mono ${
                                  manualFieldError === "score"
                                    ? "app-field-shake"
                                    : ""
                                }`}
                              />
                            </div>
                          </div>
                          <button
                            type="submit"
                            disabled={savingManual}
                            aria-busy={savingManual || undefined}
                            className="admin-btn admin-btn-primary h-8 px-3 text-xs self-end"
                          >
                            <AppIcon name="add" size={13} />
                            {savingManual
                              ? "..."
                              : lang === "fr"
                                ? "Enregistrer"
                                : "Save"}
                          </button>
                        </form>

                        <div className="flex flex-col gap-2">
                          <div className="font-mono text-xs text-[var(--text-muted)]">
                            {lang === "fr"
                              ? `Scores (${selectedScores.length}) | Session #${selectedSession.sessionCode}`
                              : `Scores (${selectedScores.length}) | Session #${selectedSession.sessionCode}`}
                          </div>
                          {selectedScores.length === 0 ? (
                            <p className="text-xs text-[var(--text-muted)] py-4 text-center">
                              {lang === "fr"
                                ? "Aucun score enregistré."
                                : "No scores yet."}
                            </p>
                          ) : (
                            selectedScores.map((entry, idx) => (
                              <div
                                key={entry.uid}
                                className="admin-card px-3 py-2 flex items-center justify-between gap-2 text-xs"
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <span className="font-mono font-bold text-[var(--color-cyan)] w-5 shrink-0">
                                    #{idx + 1}
                                  </span>
                                  <TechMascotAvatar
                                    mascotId={entry.mascot}
                                    size={26}
                                  />
                                  <div className="min-w-0">
                                    <div className="font-semibold truncate">
                                      {entry.displayName}
                                    </div>
                                    <div className="font-mono text-[10px] text-[var(--text-muted)] truncate">
                                      {getTechMascot(entry.mascot).name} · #
                                      {selectedSession.sessionCode} ·{" "}
                                      {entry.attempts}x
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  <span className="font-mono font-bold text-[var(--color-cyan)]">
                                    {entry.metricLabel}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      requestDeleteScore(
                                        selectedSession.id,
                                        entry,
                                      )
                                    }
                                    className="text-[var(--text-muted)] hover:text-[var(--color-red)]"
                                    title="Remove score"
                                    aria-label={lang === "fr" ? "Supprimer" : "Delete"}
                                  >
                                    <AppIcon name="trash" size={13} />
                                  </button>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </>
                    )}
                  </section>
                </div>
              </>
            ) : (
              /* Games Catalog Management Tab */
              <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ARCADE_GAMES.map((game) => {
                  const isEnabled = enabledGames.includes(game.slug);
                  const gameSessions = sessions.filter(
                    (s) => s.gameSlug === game.slug,
                  );
                  return (
                    <div
                      key={game.slug}
                      className="admin-surface p-5 flex flex-col gap-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--color-cyan)]">
                            <AppIcon name={game.icon} size={18} />
                          </div>
                          <div>
                            <h3 className="font-bold text-base">
                              {lang === "fr" ? game.titleFr : game.titleEn}
                            </h3>
                            <span className="font-mono text-xs text-[var(--text-muted)]">
                              {game.durationLabel} | {gameSessions.length}{" "}
                              sessions
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            void handleToggleGameEnabled(game.slug)
                          }
                          className={`font-mono text-xs font-semibold px-2.5 py-1 rounded-full border ${
                            isEnabled
                              ? "bg-[var(--color-green-bg)] border-[var(--color-green)] text-[var(--color-green)]"
                              : "bg-[var(--bg-tertiary)] border-[var(--border-color)] text-[var(--text-muted)]"
                          }`}
                        >
                          {isEnabled
                            ? lang === "fr"
                              ? "Actif"
                              : "Active"
                            : lang === "fr"
                              ? "Inactif"
                              : "Off"}
                        </button>
                      </div>

                      <p className="text-xs text-[var(--text-secondary)] flex-1">
                        {lang === "fr" ? game.taglineFr : game.taglineEn}
                      </p>

                      <div className="flex gap-2 pt-2 border-t border-[var(--border-color)]">
                        <button
                          type="button"
                          onClick={() => {
                            setNewGameSlug(game.slug);
                            void handleSuggestNextCode(game.slug);
                            setTab("sessions");
                          }}
                          className="admin-btn admin-btn-primary h-9 px-3 text-xs flex-1"
                        >
                          <AppIcon name="add" size={14} />
                          {lang === "fr" ? "Créer" : "New"}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setFilterGame(game.slug);
                            setTab("sessions");
                          }}
                          className="admin-btn h-9 px-3 text-xs font-mono"
                        >
                          {lang === "fr" ? "Sessions" : "Boards"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </section>
            )}
          </div>
      </main>

      {pendingDelete ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-delete-title"
          onClick={() => {
            if (!confirmingDelete) setPendingDelete(null);
          }}
        >
          <div
            className="admin-surface w-full max-w-md p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="confirm-delete-title" className="text-lg font-semibold">
              {pendingDelete.title}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {pendingDelete.description}
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={confirmingDelete}
                onClick={() => setPendingDelete(null)}
                className="admin-btn h-10 px-4 text-sm"
              >
                {lang === "fr" ? "Annuler" : "Cancel"}
              </button>
              <button
                type="button"
                disabled={confirmingDelete}
                aria-busy={confirmingDelete || undefined}
                onClick={() => void confirmPendingDelete()}
                className="admin-btn h-10 px-4 text-sm bg-[var(--color-red)] border-[var(--color-red)] text-white"
              >
                <AppIcon name="trash" size={15} />
                {confirmingDelete
                  ? "..."
                  : lang === "fr"
                    ? "Supprimer"
                    : "Delete"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
