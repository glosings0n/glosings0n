const sentKeys = new Set<string>();
const MAX_SENT_PER_SESSION = 10;

export function reportClientError(
  error: unknown,
  options?: { digest?: string; level?: "error" | "fatal" | "warning" },
): void {
  if (typeof window === "undefined") return;
  if (sentKeys.size >= MAX_SENT_PER_SESSION) return;

  const errObj = error instanceof Error ? error : null;
  const name = (errObj?.name ?? "Error").slice(0, 80);
  const message = (errObj?.message ?? String(error)).slice(0, 280);
  const route = window.location.pathname.slice(0, 160);
  const key = `${name}|${message}|${route}`;

  if (sentKeys.has(key)) return;
  sentKeys.add(key);

  const body = JSON.stringify({
    level: options?.level ?? "error",
    name,
    message,
    stack: errObj?.stack?.slice(0, 1500),
    route,
    digest: options?.digest?.slice(0, 80),
  });

  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon("/api/monitor/error", blob)) return;
    }
    void fetch("/api/monitor/error", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Ignore client reporting failures.
  }
}
