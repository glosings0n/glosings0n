import { MONITOR_APP_ID } from "@/lib/monitor";

export async function GET(): Promise<Response> {
  const startedAt = Date.now();
  const version = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local";

  return Response.json(
    {
      ok: true,
      appId: MONITOR_APP_ID,
      status: "healthy",
      version,
      latencyMs: Date.now() - startedAt,
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store, max-age=0",
        "X-Robots-Tag": "noindex, nofollow",
      },
    },
  );
}
