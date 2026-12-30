"use client";

import { useEffect } from "react";
import { reportClientError } from "@/lib/monitor-client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled application error:", error);
    reportClientError(error, { digest: error.digest, level: "fatal" });
  }, [error]);

  return (
    <html lang="en" data-theme="dark">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          backgroundColor: "#070a13",
          color: "#f8fafc",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <main
          style={{
            width: "100%",
            maxWidth: "440px",
            borderRadius: "16px",
            border: "1px solid #202b46",
            backgroundColor: "#0f1424",
            padding: "32px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              margin: "0 0 8px",
              fontSize: "12px",
              fontFamily: "monospace",
              color: "#00B0FF",
            }}
          >
            500 | glosings0n
          </p>
          <h1 style={{ margin: "0 0 12px", fontSize: "22px", fontWeight: 600 }}>
            Something went wrong
          </h1>
          <p
            style={{
              margin: "0 0 20px",
              fontSize: "14px",
              lineHeight: 1.6,
              color: "#cbd5e1",
            }}
          >
            An unexpected error interrupted this page. Try reloading.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              height: "44px",
              padding: "0 20px",
              borderRadius: "10px",
              border: "1px solid #00B0FF",
              backgroundColor: "#00B0FF",
              color: "#040711",
              fontWeight: 600,
              fontSize: "14px",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            Retry
          </button>
        </main>
      </body>
    </html>
  );
}
