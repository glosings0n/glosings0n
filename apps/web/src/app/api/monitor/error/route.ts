import { forwardOpsEvent, type MonitorLevel } from "@/lib/monitor";

const VALID_LEVELS = new Set<MonitorLevel>(["error", "fatal", "warning"]);
const MAX_PER_MINUTE = 30;
let windowStart = Date.now();
let countInWindow = 0;

export async function POST(request: Request): Promise<Response> {
  const now = Date.now();
  if (now - windowStart >= 60_000) {
    windowStart = now;
    countInWindow = 0;
  }
  if (countInWindow >= MAX_PER_MINUTE) {
    return new Response(null, { status: 429 });
  }
  countInWindow += 1;

  const rawText = await request.text();
  if (!rawText || rawText.length > 8192) {
    return new Response(null, { status: 400 });
  }

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(rawText) as Record<string, unknown>;
  } catch {
    return new Response(null, { status: 400 });
  }

  const message = typeof parsed.message === "string" ? parsed.message.trim() : "";
  if (!message) {
    return new Response(null, { status: 400 });
  }

  const level: MonitorLevel =
    typeof parsed.level === "string" && VALID_LEVELS.has(parsed.level as MonitorLevel)
      ? (parsed.level as MonitorLevel)
      : "error";

  await forwardOpsEvent({
    source: "web-client",
    level,
    name: typeof parsed.name === "string" ? parsed.name : "ClientError",
    message,
    stack: typeof parsed.stack === "string" ? parsed.stack : undefined,
    route: typeof parsed.route === "string" ? parsed.route : undefined,
    digest: typeof parsed.digest === "string" ? parsed.digest : undefined,
  });

  return new Response(null, { status: 204 });
}
