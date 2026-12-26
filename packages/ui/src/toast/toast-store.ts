export type ToastKind = "info" | "success" | "warning" | "error";

export interface ToastAction {
  /** One or two words: "Retry", "Undo", "Open"... */
  label: string;
  onClick: () => void;
}

export interface ToastItem {
  id: number;
  kind: ToastKind;
  message: string;
  action?: ToastAction;
}

let items: ToastItem[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const NONE: ToastItem[] = [];

function set(next: ToastItem[]) {
  items = next;
  listeners.forEach((notify) => notify());
}

/** Ordered from newest to oldest. */
export const toastStore = {
  subscribe(notify: () => void) {
    listeners.add(notify);
    return () => {
      listeners.delete(notify);
    };
  },
  get: () => items,
  getServer: () => NONE,
  dismiss: (id: number) => set(items.filter((t) => t.id !== id)),
  clearErrors: () => set(items.filter((t) => t.kind !== "error")),
};

/** Duplicate kind+message updates the existing toast and brings it to front. */
const show =
  (kind: ToastKind) =>
  (message: string, action?: ToastAction): number => {
    const clean = message.trim();
    if (!clean) return -1;
    const same = items.find((t) => t.kind === kind && t.message === clean);
    const item: ToastItem = {
      id: same?.id ?? nextId++,
      kind,
      message: clean,
      action,
    };
    set([item, ...items.filter((t) => t !== same)]);
    return item.id;
  };

/** Single entry point for all user feedback messages across the platform. */
export const toast = {
  info: show("info"),
  success: show("success"),
  warning: show("warning"),
  error: show("error"),
  dismiss: toastStore.dismiss,
  clearErrors: toastStore.clearErrors,
};
