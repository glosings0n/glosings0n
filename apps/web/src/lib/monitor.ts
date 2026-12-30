/**
 * Socle d'observabilite web MusanTek-Ops pour glosings0n.
 * Compatible Node.js et Edge Runtime, zero cookie, zero replay, filtrage anti-PII.
 */

export type MonitorLevel = "error" | "fatal" | "warning";
export type MonitorSource = "web-server" | "web-client";

export const MONITOR_APP_ID = "glosings0n";

const MAX_TEXT = 280;
const MAX_STACK = 2000;

const EMAIL_RE = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
const JWT_RE = /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{6,}\b/g;
const BEARER_RE = /\b(Bearer|Basic)\s+[A-Za-z0-9\-._~+/]+=*/gi;
const QUERY_SECRET_RE =
  /([?&](?:token|access_token|id_token|api_key|apikey|key|secret|password|passwd|pwd|code|auth|session)=)[^&\s]+/gi;
const PHONE_RE = /(?<!\w)(?:\+?\d[\d\s.\-()]{7,}\d)(?!\w)/g;

const SENSITIVE_KEYS = new Set([
  "email",
  "mail",
  "phone",
  "telephone",
  "whatsapp",
  "name",
  "password",
  "token",
  "authorization",
  "cookie",
  "secret",
  "api_key",
]);

function scrubText(input: string, maxLength = MAX_TEXT): string {
  let result = input.replace(/\s+/g, " ").trim();
  result = result.replace(JWT_RE, "[jwt]");
  result = result.replace(BEARER_RE, "[auth]");
  result = result.replace(QUERY_SECRET_RE, "$1[redacted]");
  result = result.replace(EMAIL_RE, "[email]");
  result = result.replace(PHONE_RE, "[phone]");
  return result.length > maxLength ? `${result.slice(0, maxLength - 3)}...` : result;
}

function scrubStack(stack?: string): string | undefined {
  if (!stack) return undefined;
  const cleaned = stack
    .split(/\r?\n/)
    .slice(0, 20)
    .map((line) => scrubText(line, 200))
    .join("\n");
  return cleaned.length > MAX_STACK ? `${cleaned.slice(0, MAX_STACK - 3)}...` : cleaned;
}

function scrubPath(route?: string): string | undefined {
  if (!route) return undefined;
  const bare = route.split("?")[0]?.split("#")[0]?.trim();
  return bare ? scrubText(bare, 160) : undefined;
}

function scrubContext(
  context?: Record<string, unknown>,
): Record<string, string | number | boolean> | undefined {
  if (!context) return undefined;
  const out: Record<string, string | number | boolean> = {};
  let count = 0;
  for (const [key, value] of Object.entries(context)) {
    if (count >= 12 || value === null || value === undefined) continue;
    const norm = key.trim().toLowerCase();
    if (
      SENSITIVE_KEYS.has(norm) ||
      norm.includes("password") ||
      norm.includes("secret") ||
      norm.includes("token")
    ) {
      continue;
    }
    out[key] =
      typeof value === "number" || typeof value === "boolean"
        ? value
        : scrubText(String(value), 160);
    count += 1;
  }
  return count > 0 ? out : undefined;
}

function hashHex(input: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i += 1) {
    const c = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193);
    h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b);
  }
  return `${(h1 >>> 0).toString(16).padStart(8, "0")}${(h2 >>> 0).toString(16).padStart(8, "0")}`;
}

function fingerprint(source: MonitorSource, name: string, message: string, route?: string): string {
  const normalized = scrubText(message, 160)
    .replace(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi, "[uuid]")
    .replace(/\b\d{4,}\b/g, "[num]");
  const raw = [MONITOR_APP_ID, source, scrubText(name, 80), scrubPath(route) ?? "", normalized].join("|");
  return hashHex(raw);
}

export async function forwardOpsEvent(params: {
  source: MonitorSource;
  level: MonitorLevel;
  name: string;
  message: string;
  stack?: string;
  route?: string;
  digest?: string;
  context?: Record<string, unknown>;
}): Promise<boolean> {
  const ingestUrl = process.env.OPS_INGEST_URL;
  const ingestKey = process.env.OPS_INGEST_KEY;
  const environment =
    process.env.VERCEL_ENV ?? (process.env.NODE_ENV === "production" ? "production" : "development");

  if (!ingestUrl || !ingestKey || environment === "development") {
    return false;
  }

  const name = scrubText(params.name, 80);
  const message = scrubText(params.message);
  const route = scrubPath(params.route);
  if (!message) return false;

  const payload = {
    appId: MONITOR_APP_ID,
    environment,
    source: params.source,
    level: params.level,
    fingerprint: fingerprint(params.source, name, message, route),
    name,
    message,
    stack: scrubStack(params.stack),
    route,
    digest: params.digest ? scrubText(params.digest, 80) : undefined,
    release: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7),
    context: scrubContext(params.context),
    occurredAt: new Date().toISOString(),
  };

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    try {
      const response = await fetch(ingestUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${ingestKey}`,
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      return response.ok;
    } finally {
      clearTimeout(timer);
    }
  } catch {
    return false;
  }
}
