import type { Instrumentation } from "next";
import { forwardOpsEvent } from "@/lib/monitor";

export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  const error = err instanceof Error ? err : new Error(String(err));
  const digest =
    typeof err === "object" &&
    err !== null &&
    "digest" in err &&
    typeof (err as { digest?: unknown }).digest === "string"
      ? (err as { digest: string }).digest
      : undefined;

  await forwardOpsEvent({
    source: "web-server",
    level: "error",
    name: error.name,
    message: error.message,
    stack: error.stack,
    route: context.routePath ?? request.path,
    digest,
    context: {
      method: request.method,
      routerKind: context.routerKind,
      routeType: context.routeType,
    },
  });
};
