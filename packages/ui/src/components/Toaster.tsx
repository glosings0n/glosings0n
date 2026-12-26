"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { AppIcon, type AppIconName } from "./AppIcon";
import { toastStore, type ToastItem, type ToastKind } from "../toast/toast-store";

const VISIBLE = 3;
const GAP = 8;
const PEEK = 9;
const LIFETIME = 5000;

const ICON_BY_KIND: Record<ToastKind, AppIconName> = {
  info: "info",
  success: "success",
  warning: "warning",
  error: "danger",
};

/** Stacked toastbar anchored top-right (16px). Mount once per root layout. */
export function Toaster() {
  const items = useSyncExternalStore(
    toastStore.subscribe,
    toastStore.get,
    toastStore.getServer,
  );
  const region = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [heights, setHeights] = useState<Record<number, number>>({});

  const visible = items.slice(0, VISIBLE);
  const front = visible[0];

  useEffect(() => {
    const el = region.current as
      | (HTMLDivElement & {
          showPopover?: () => void;
          hidePopover?: () => void;
        })
      | null;
    if (!el?.showPopover || !el.isConnected) return;
    try {
      if (el.matches(":popover-open")) el.hidePopover?.();
      if (front) el.showPopover();
      else setOpen(false);
    } catch {
      // Fallback to fixed z-index positioning on browsers without Popover API
    }
  }, [front]);

  const measure = useCallback((id: number, height: number) => {
    setHeights((h) => (h[id] === height ? h : { ...h, [id]: height }));
  }, []);

  const heightOf = (t: ToastItem) => heights[t.id] ?? 0;
  const frontHeight = front ? heightOf(front) : 0;
  const total = open
    ? visible.reduce((sum, t) => sum + heightOf(t) + GAP, -GAP)
    : frontHeight + PEEK * Math.max(visible.length - 1, 0);

  const dismiss = useCallback((id: number) => {
    const focused = region.current?.contains(document.activeElement);
    toastStore.dismiss(id);
    if (focused) {
      requestAnimationFrame(() =>
        region.current?.querySelector<HTMLElement>("button")?.focus(),
      );
    }
  }, []);

  if (visible.length === 0) {
    return (
      <div
        ref={region}
        popover="manual"
        role="region"
        aria-label="Notifications"
        className="app-toast-region"
        style={{ height: 0 }}
      />
    );
  }

  return (
    <div
      ref={region}
      popover="manual"
      role="region"
      aria-label="Notifications"
      className="app-toast-region"
      style={{ height: Math.max(total, 0) }}
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setOpen(false);
      }}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      {visible.map((item, rank) => (
        <ToastCard
          key={item.id}
          item={item}
          paused={open}
          covered={rank > 0 && !open}
          onHeight={measure}
          onClose={dismiss}
          style={{
            zIndex: VISIBLE - rank,
            height: open ? heightOf(item) || undefined : frontHeight || undefined,
            insetInline: open ? 0 : rank * 10,
            transform: `translateY(${
              open
                ? visible
                    .slice(0, rank)
                    .reduce((y, t) => y + heightOf(t) + GAP, 0)
                : rank * PEEK
            }px)`,
          }}
        />
      ))}
    </div>
  );
}

function ToastCard({
  item,
  paused,
  covered,
  onHeight,
  onClose,
  style,
}: {
  item: ToastItem;
  paused: boolean;
  covered: boolean;
  onHeight: (id: number, height: number) => void;
  onClose: (id: number) => void;
  style: CSSProperties;
}) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const { id, kind, message, action } = item;
  const stays = Boolean(action) || kind === "error";

  useLayoutEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    const report = () => onHeight(id, el.offsetHeight + 2);
    report();
    const observer = new ResizeObserver(report);
    observer.observe(el);
    return () => observer.disconnect();
  }, [id, onHeight]);

  useEffect(() => {
    if (stays || paused) return;
    const timer = setTimeout(() => toastStore.dismiss(id), LIFETIME);
    return () => clearTimeout(timer);
  }, [item, id, stays, paused]);

  return (
    <div
      className="app-toast-card"
      role={kind === "error" ? "alert" : "status"}
      data-kind={kind}
      style={style}
    >
      <div
        ref={bodyRef}
        className="app-toast-body"
        data-covered={covered ? "true" : undefined}
        inert={covered}
      >
        <span className="app-toast-icon" data-kind={kind} aria-hidden="true">
          <AppIcon name={ICON_BY_KIND[kind]} size={18} strokeWidth={1.9} />
        </span>
        <div className="app-toast-content">
          <p className="app-toast-message">{message}</p>
          {action ? (
            <button
              type="button"
              className="app-toast-action"
              onClick={() => {
                onClose(id);
                action.onClick();
              }}
            >
              {action.label}
            </button>
          ) : null}
        </div>
        <button
          type="button"
          className="app-toast-close"
          aria-label="Close"
          onClick={() => onClose(id)}
        >
          <AppIcon name="close" size={14} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
