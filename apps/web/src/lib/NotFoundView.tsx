import { AppIcon } from "@repo/ui";
import Link from "next/link";

interface NotFoundViewProps {
  spaceLabel: string;
  heading: string;
  message: string;
  actionLabel: string;
}

export function NotFoundView({
  spaceLabel,
  heading,
  message,
  actionLabel,
}: NotFoundViewProps) {
  return (
    <main className="min-h-[100dvh] flex items-center justify-center p-6 bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <section className="w-full max-w-md rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-8 flex flex-col items-center text-center gap-4">
        <span className="font-mono text-xs text-[var(--color-cyan)]">
          404 | {spaceLabel}
        </span>
        <h1 className="text-2xl font-semibold tracking-tight">{heading}</h1>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          {message}
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[var(--color-cyan)] text-[var(--text-on-accent)] font-semibold text-sm whitespace-nowrap transition-colors hover:bg-[var(--color-blue-light)]"
        >
          <AppIcon name="arrowLeft" size={16} strokeWidth={2} />
          {actionLabel}
        </Link>
      </section>
    </main>
  );
}
