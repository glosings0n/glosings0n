"use client";

import { AppIcon } from "@repo/ui";
import Link from "next/link";
import { useSyncExternalStore } from "react";

interface NotFoundViewProps {
  spaceLabel: string;
  headingEn: string;
  headingFr: string;
  messageEn: string;
  messageFr: string;
  actionLabelEn: string;
  actionLabelFr: string;
}

const subscribeNoop = () => () => {};

export function NotFoundView({
  spaceLabel,
  headingEn,
  headingFr,
  messageEn,
  messageFr,
  actionLabelEn,
  actionLabelFr,
}: NotFoundViewProps) {
  const isFr = useSyncExternalStore(
    subscribeNoop,
    () => document.documentElement.lang.toLowerCase().startsWith("fr"),
    () => false,
  );

  return (
    <main
      id="main-content"
      className="min-h-[100dvh] flex items-center justify-center p-6 bg-[var(--bg-primary)] text-[var(--text-primary)]"
    >
      <section className="w-full max-w-md rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-8 flex flex-col items-center text-center gap-4">
        <span className="font-mono text-xs text-[var(--color-cyan)]">
          404 | {spaceLabel}
        </span>
        <h1 className="text-2xl font-semibold tracking-tight">
          {isFr ? headingFr : headingEn}
        </h1>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          {isFr ? messageFr : messageEn}
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[var(--color-cyan)] text-[var(--text-on-accent)] font-semibold text-sm whitespace-nowrap transition-colors hover:bg-[var(--color-blue-light)]"
        >
          <AppIcon name="arrowLeft" size={16} strokeWidth={2} />
          {isFr ? actionLabelFr : actionLabelEn}
        </Link>
      </section>
    </main>
  );
}
