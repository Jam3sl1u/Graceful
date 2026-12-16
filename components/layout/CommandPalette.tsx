"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  Bell,
  CalendarDays,
  CornerDownLeft,
  FileText,
  LayoutDashboard,
  Search,
  TriangleAlert,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import styles from "./CommandPalette.module.css";

type WeekSummary = { id: string; serviceDate: string; title: string | null; isCancelled: boolean };

const PAGES: Array<{ href: string; label: string; icon: LucideIcon; keywords: string[] }> = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, keywords: ["home", "weeks", "overview"] },
  { href: "/conflicts", label: "Conflicts", icon: TriangleAlert, keywords: ["availability", "replace"] },
  { href: "/notifications", label: "Notifications", icon: Bell, keywords: ["inbox", "unread"] },
  { href: "/documents", label: "Library", icon: FileText, keywords: ["documents", "charts", "files"] },
  { href: "/profile", label: "Profile", icon: UserRound, keywords: ["account", "me"] },
];

function formatShort(dateStr: string): string {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

// ⌘K / Ctrl+K (or "/") jumps anywhere: every top-level page plus the most
// recent service weeks. Weeks come from GET /api/service-weeks the first
// time the palette opens; members who can't read that list (403) simply
// don't see the group.
export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [weeks, setWeeks] = useState<WeekSummary[] | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      // The target can be the window or document (no .closest) when nothing
      // is focused, so only Elements count as "typing in a field".
      const target = e.target;
      const typing =
        target instanceof Element &&
        target.closest("input, textarea, select, [contenteditable='true']") !== null;
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Load recent weeks the first time the palette opens, however it was
  // opened (shortcut or trigger button).
  useEffect(() => {
    if (!open || weeks !== null) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/service-weeks");
        const list: WeekSummary[] = res.ok ? (await res.json()).data.serviceWeeks : [];
        if (!cancelled) setWeeks(list.slice(0, 6));
      } catch {
        if (!cancelled) setWeeks([]);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open, weeks]);

  function go(href: string) {
    setOpen(false);
    router.push(href);
  }

  return (
    <>
      <button type="button" className={styles.trigger} onClick={() => setOpen(true)}>
        <Search size={16} aria-hidden="true" />
        <span className={styles.triggerLabel}>Jump to…</span>
        <kbd className={styles.kbd}>⌘K</kbd>
      </button>

      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Command menu"
        overlayClassName={styles.overlay}
        contentClassName={styles.dialog}
      >
        <div className={styles.inputRow}>
          <Search size={18} aria-hidden="true" />
          <Command.Input className={styles.input} placeholder="Search pages and service weeks…" />
          <kbd className={styles.kbd}>esc</kbd>
        </div>
        <Command.List className={styles.list}>
          <Command.Empty className={styles.empty}>Nothing matches that.</Command.Empty>

          <Command.Group heading="Go to" className={styles.group}>
            {PAGES.map(({ href, label, icon: Icon, keywords }) => (
              <Command.Item key={href} value={label} keywords={keywords} onSelect={() => go(href)} className={styles.item}>
                <span className={styles.itemIcon}>
                  <Icon size={17} aria-hidden="true" />
                </span>
                {label}
                <CornerDownLeft size={14} className={styles.enter} aria-hidden="true" />
              </Command.Item>
            ))}
          </Command.Group>

          {weeks && weeks.length > 0 ? (
            <Command.Group heading="Service weeks" className={styles.group}>
              {weeks.map((w) => (
                <Command.Item
                  key={w.id}
                  value={`${w.title ?? "Untitled service"} ${w.serviceDate}`}
                  onSelect={() => go(`/week/${w.id}`)}
                  className={styles.item}
                >
                  <span className={`${styles.itemIcon} ${styles.itemIconWeek}`}>
                    <CalendarDays size={17} aria-hidden="true" />
                  </span>
                  <span className={styles.weekTitle}>{w.title ?? "Untitled service"}</span>
                  <span className={styles.weekDate}>
                    {w.isCancelled ? "Cancelled · " : ""}
                    {formatShort(w.serviceDate)}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>
          ) : null}
        </Command.List>
      </Command.Dialog>
    </>
  );
}
