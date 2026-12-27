import {
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from "firebase/firestore";
import { getFirestoreDb } from "./firebase";
import { formatScoreMetric, getArcadeGame, type GameSortOrder } from "./games";
import { normalizeMascotId, type TechMascotId } from "./mascots";

export type SessionStatus = "active" | "paused" | "ended";

export interface ArcadeSession {
  id: string;
  gameSlug: string;
  sessionCode: string;
  eventName: string;
  status: SessionStatus;
  sortOrder: GameSortOrder;
  maxAttemptsPerPlayer: number;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface ScoreMeta {
  accuracy?: number;
  streak?: number;
  deltaMs?: number;
  tapsPerSec?: number;
}

export interface PlayerScoreEntry {
  uid: string;
  displayName: string;
  mascot?: TechMascotId;
  photoURL: string | null;
  score: number;
  metricLabel: string;
  attempts: number;
  meta?: ScoreMeta;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface ArcadeConfigDoc {
  enabledGames: string[];
  featuredSessionId: string | null;
}

export function getScoreBounds(gameSlug: string): { min: number; max: number } {
  switch (gameSlug) {
    case "tap-blitz":
      return { min: 0, max: 250 };
    case "ping-reflex":
      return { min: 50, max: 5000 };
    case "exact-timer":
      return { min: 0, max: 10000 };
    case "dash-climb":
      return { min: 0, max: 3000 };
    default:
      return { min: 0, max: 25000 };
  }
}

function sanitizeTextField(raw: string, maxLen: number, fallback: string): string {
  const clean = raw
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
  return clean || fallback;
}

function sanitizeMeta(meta?: ScoreMeta): ScoreMeta {
  if (!meta) return {};
  const clean: ScoreMeta = {};
  if (typeof meta.accuracy === "number" && Number.isFinite(meta.accuracy)) {
    clean.accuracy = Math.max(0, Math.min(100, Math.round(meta.accuracy)));
  }
  if (typeof meta.streak === "number" && Number.isFinite(meta.streak)) {
    clean.streak = Math.max(0, Math.min(1000, Math.round(meta.streak)));
  }
  if (typeof meta.deltaMs === "number" && Number.isFinite(meta.deltaMs)) {
    clean.deltaMs = Math.max(0, Math.min(20000, Math.round(meta.deltaMs)));
  }
  if (typeof meta.tapsPerSec === "number" && Number.isFinite(meta.tapsPerSec)) {
    clean.tapsPerSec = Math.max(
      0,
      Math.min(100, Number(meta.tapsPerSec.toFixed(1))),
    );
  }
  return clean;
}

export function normalizeSessionCode(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^[^a-z0-9]+|-+$/g, "")
    .slice(0, 60);
}

export function buildSessionId(gameSlug: string, sessionCode: string): string {
  return `${gameSlug}__${normalizeSessionCode(sessionCode)}`;
}

export function subscribeSession(
  gameSlug: string,
  sessionCode: string,
  callback: (session: ArcadeSession | null, error?: Error) => void,
): () => void {
  const db = getFirestoreDb();
  const id = buildSessionId(gameSlug, sessionCode);
  return onSnapshot(
    doc(db, "sessions", id),
    (snap) => {
      if (!snap.exists()) {
        callback(null);
        return;
      }
      callback({ id: snap.id, ...(snap.data() as Omit<ArcadeSession, "id">) });
    },
    (err) => callback(null, err),
  );
}

export function subscribePlayerScore(
  gameSlug: string,
  sessionCode: string,
  uid: string,
  callback: (entry: PlayerScoreEntry | null, error?: Error) => void,
): () => void {
  const db = getFirestoreDb();
  const id = buildSessionId(gameSlug, sessionCode);
  return onSnapshot(
    doc(db, "sessions", id, "scores", uid),
    (snap) => {
      if (!snap.exists()) {
        callback(null);
        return;
      }
      callback({
        uid: snap.id,
        ...(snap.data() as Omit<PlayerScoreEntry, "uid">),
      });
    },
    (err) => callback(null, err),
  );
}

export function subscribeSessionLeaderboard(
  gameSlug: string,
  sessionCode: string,
  sortOrder: GameSortOrder,
  callback: (entries: PlayerScoreEntry[], error?: Error) => void,
  maxEntries = 100,
): () => void {
  const db = getFirestoreDb();
  const id = buildSessionId(gameSlug, sessionCode);
  const scoresRef = collection(db, "sessions", id, "scores");
  const q = query(scoresRef, orderBy("score", sortOrder), limit(maxEntries));

  return onSnapshot(
    q,
    (snap) => {
      const list: PlayerScoreEntry[] = snap.docs.map((d) => ({
        uid: d.id,
        ...(d.data() as Omit<PlayerScoreEntry, "uid">),
      }));
      callback(list);
    },
    (err) => callback([], err),
  );
}

export function subscribeAllSessions(
  callback: (sessions: ArcadeSession[], error?: Error) => void,
  maxSessions = 200,
): () => void {
  const db = getFirestoreDb();
  const q = query(
    collection(db, "sessions"),
    orderBy("createdAt", "desc"),
    limit(maxSessions),
  );
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<ArcadeSession, "id">),
      }));
      callback(list);
    },
    (err) => callback([], err),
  );
}

export function subscribeArcadeConfig(
  callback: (config: ArcadeConfigDoc | null, error?: Error) => void,
): () => void {
  const db = getFirestoreDb();
  return onSnapshot(
    doc(db, "arcadeConfig", "global"),
    (snap) => {
      if (!snap.exists()) {
        callback(null);
        return;
      }
      callback(snap.data() as ArcadeConfigDoc);
    },
    (err) => callback(null, err),
  );
}

export async function getNextSequentialCode(gameSlug: string): Promise<string> {
  const db = getFirestoreDb();
  const snap = await getDocs(
    query(
      collection(db, "sessions"),
      where("gameSlug", "==", gameSlug),
      limit(200),
    ),
  );
  let maxNum = 0;
  for (const d of snap.docs) {
    const data = d.data() as Partial<ArcadeSession>;
    if (data.sessionCode && /^\d+$/.test(data.sessionCode)) {
      const val = parseInt(data.sessionCode, 10);
      if (val > maxNum) maxNum = val;
    }
  }
  return String(maxNum + 1).padStart(5, "0");
}

export async function createArcadeSession(input: {
  gameSlug: string;
  sessionCode: string;
  eventName: string;
  maxAttemptsPerPlayer: number;
}): Promise<ArcadeSession> {
  const game = getArcadeGame(input.gameSlug);
  if (!game) {
    throw new Error(`Unknown game slug: ${input.gameSlug}`);
  }

  const normalizedCode = normalizeSessionCode(input.sessionCode);
  if (!normalizedCode) {
    throw new Error("Invalid session code");
  }

  const id = buildSessionId(game.slug, normalizedCode);
  const db = getFirestoreDb();
  const sessionRef = doc(db, "sessions", id);
  const cleanEventName = sanitizeTextField(
    input.eventName,
    100,
    `Session ${normalizedCode}`,
  );
  const maxAttempts = Math.min(
    10,
    Math.max(1, Math.round(input.maxAttemptsPerPlayer)),
  );

  const payload = {
    gameSlug: game.slug,
    sessionCode: normalizedCode,
    eventName: cleanEventName,
    status: "active" as SessionStatus,
    sortOrder: game.sortOrder,
    maxAttemptsPerPlayer: maxAttempts,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  await runTransaction(db, async (tx) => {
    const existing = await tx.get(sessionRef);
    if (existing.exists()) {
      throw new Error("SESSION_ALREADY_EXISTS");
    }
    tx.set(sessionRef, payload);
  });

  return {
    id,
    gameSlug: game.slug,
    sessionCode: normalizedCode,
    eventName: cleanEventName,
    status: "active",
    sortOrder: game.sortOrder,
    maxAttemptsPerPlayer: maxAttempts,
    createdAt: null,
    updatedAt: null,
  };
}

export async function updateArcadeSession(
  sessionId: string,
  patch: Partial<
    Pick<ArcadeSession, "status" | "eventName" | "maxAttemptsPerPlayer">
  >,
): Promise<void> {
  const db = getFirestoreDb();
  const nextPatch: Record<string, unknown> = {
    ...patch,
    createdByEmail: deleteField(),
    updatedAt: serverTimestamp(),
  };
  if (typeof patch.eventName === "string") {
    nextPatch.eventName = sanitizeTextField(patch.eventName, 100, "Session");
  }
  await updateDoc(doc(db, "sessions", sessionId), nextPatch);
}

export async function deleteArcadeSession(sessionId: string): Promise<void> {
  const db = getFirestoreDb();
  const scoresRef = collection(db, "sessions", sessionId, "scores");

  // Delete scores in bounded batches of 450 to respect Firestore's 500-op batch limit.
  while (true) {
    const snap = await getDocs(query(scoresRef, limit(450)));
    if (snap.empty) break;
    const batch = writeBatch(db);
    for (const d of snap.docs) {
      batch.delete(d.ref);
    }
    await batch.commit();
    if (snap.size < 450) break;
  }

  await deleteDoc(doc(db, "sessions", sessionId));
}

export async function deletePlayerScore(
  sessionId: string,
  playerUid: string,
): Promise<void> {
  const db = getFirestoreDb();
  await deleteDoc(doc(db, "sessions", sessionId, "scores", playerUid));
}

export async function updateArcadeConfig(
  config: Partial<ArcadeConfigDoc>,
): Promise<void> {
  const db = getFirestoreDb();
  await setDoc(
    doc(db, "arcadeConfig", "global"),
    {
      ...config,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

export async function submitPlayerScore(input: {
  gameSlug: string;
  sessionCode: string;
  uid: string;
  displayName: string;
  mascot?: string | null;
  score: number;
  meta?: ScoreMeta;
}): Promise<{ savedScore: number; attempts: number; improved: boolean }> {
  const game = getArcadeGame(input.gameSlug);
  if (!game) {
    throw new Error(`Unknown game slug: ${input.gameSlug}`);
  }

  const db = getFirestoreDb();
  const sessionId = buildSessionId(input.gameSlug, input.sessionCode);
  const sessionRef = doc(db, "sessions", sessionId);
  const scoreRef = doc(db, "sessions", sessionId, "scores", input.uid);
  const cleanName = sanitizeTextField(input.displayName, 40, "Player");
  const mascot = normalizeMascotId(input.mascot);
  const bounds = getScoreBounds(game.slug);
  const clampedScore = Math.max(
    bounds.min,
    Math.min(bounds.max, Math.round(input.score)),
  );
  const cleanMeta = sanitizeMeta(input.meta);

  return runTransaction(db, async (tx) => {
    const sessionSnap = await tx.get(sessionRef);
    if (!sessionSnap.exists()) {
      throw new Error("Session not found");
    }
    const session = sessionSnap.data() as ArcadeSession;
    if (session.status !== "active") {
      throw new Error("Session is not currently active");
    }

    const existingSnap = await tx.get(scoreRef);
    if (!existingSnap.exists()) {
      const metricLabel = formatScoreMetric(game, clampedScore);
      tx.set(scoreRef, {
        uid: input.uid,
        displayName: cleanName,
        mascot,
        photoURL: null,
        score: clampedScore,
        metricLabel,
        attempts: 1,
        meta: cleanMeta,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return { savedScore: clampedScore, attempts: 1, improved: true };
    }

    const existing = existingSnap.data() as PlayerScoreEntry;
    const nextAttempts = (existing.attempts || 1) + 1;
    if (nextAttempts > session.maxAttemptsPerPlayer) {
      throw new Error("Maximum attempts reached for this session");
    }

    const isBetter =
      game.sortOrder === "asc"
        ? clampedScore < existing.score
        : clampedScore > existing.score;

    const bestScore = isBetter ? clampedScore : existing.score;
    const metricLabel = formatScoreMetric(game, bestScore);

    tx.update(scoreRef, {
      displayName: cleanName,
      mascot,
      photoURL: null,
      score: bestScore,
      metricLabel,
      attempts: nextAttempts,
      meta: isBetter ? cleanMeta : sanitizeMeta(existing.meta),
      updatedAt: serverTimestamp(),
    });

    return { savedScore: bestScore, attempts: nextAttempts, improved: isBetter };
  });
}

export async function adminRecordPlayerScore(input: {
  session: ArcadeSession;
  displayName: string;
  mascot?: string | null;
  score: number;
}): Promise<void> {
  const game = getArcadeGame(input.session.gameSlug);
  if (!game) {
    throw new Error(`Unknown game slug: ${input.session.gameSlug}`);
  }
  const cleanName = sanitizeTextField(input.displayName, 40, "Player");
  const mascot = normalizeMascotId(input.mascot);
  const bounds = getScoreBounds(game.slug);
  const clampedScore = Math.max(
    bounds.min,
    Math.min(bounds.max, Math.round(input.score)),
  );
  const slugPart =
    cleanName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 24) || "player";
  const entryId = `manual_${slugPart}_${Date.now().toString(36)}`;
  const db = getFirestoreDb();

  await setDoc(doc(db, "sessions", input.session.id, "scores", entryId), {
    uid: entryId,
    displayName: cleanName,
    mascot,
    photoURL: null,
    score: clampedScore,
    metricLabel: formatScoreMetric(game, clampedScore),
    attempts: 1,
    meta: {},
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}
