"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  Bell,
  CalendarDays,
  Monitor,
  Moon,
  Sun,
  CornerDownLeft,
  FileText,
  LayoutDashboard,
  Search,
  TriangleAlert,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useThemePref } from "@/components/theme/useThemePref";
import type { ThemePref } from "@/lib/theme";
import styles from "./CommandPalette.module.css";

type WeekSummary = { id: string; serviceDate: string; title: string | null; isCancelled: boolean };
type ConflictSummary = {
  id: string;
  memberName: string;
  serviceDate: string;
  serviceWeekTitle: string | null;
};
type PaletteData = { weeks: WeekSummary[]; conflicts: ConflictSummary[] };

const THEMES: Array<{ pref: ThemePref; label: string; icon: LucideIcon }> = [
  { pref: "light", label: "Light theme", icon: Sun },
  { pref: "dark", label: "Dark theme", icon: Moon },
  { pref: "system", label: "Match system theme", icon: Monitor },
];

// GET a { data: { [key]: T[] } } list; anything but a 2xx (a member's 403,
// say) or a malformed body reads as an empty list.
async function fetchList<T>(url: string, key: string): Promise<T[]> {
  try {
    const res = await fetch(url);
    if (!res.ok) return [];
    const list = (await res.json())?.data?.[key];
    return Array.isArray(list) ? (list as T[]) : [];
  } catch {
    return [];
  }
}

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

// ⌘K / Ctrl+K (or "/") jumps anywhere: every top-level page, the most
// recent service weeks and open conflicts, plus theme switching. Weeks and
// conflicts load the first time the palette opens; a list the user can't
// read (403) simply doesn't appear.
export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<PaletteData | null>(null);
  const [theme, setTheme] = useThemePref();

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

  // Load weeks and conflicts the first time the palette opens, however it
  // was opened (shortcut or trigger button).
  useEffect(() => {
    if (!open || data !== null) return;
    let cancelled = false;
    (async () => {
      const [weeks, conflicts] = await Promise.all([
        fetchList<WeekSummary>("/api/service-weeks", "serviceWeeks"),
        fetchList<ConflictSummary>("/api/conflicts", "conflicts"),
      ]);
      if (!cancelled) setData({ weeks: weeks.slice(0, 6), conflicts: conflicts.slice(0, 5) });
    })();
    return () => {
      cancelled = true;
    };
  }, [open, data]);

  const weeks = data?.weeks ?? [];
  const conflicts = data?.conflicts ?? [];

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
          <Command.Input className={styles.input} placeholder="Search pages, weeks, conflicts, themes…" />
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

          {weeks.length > 0 ? (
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
          {conflicts.length > 0 ? (
            <Command.Group heading="Open conflicts" className={styles.group}>
              {conflicts.map((c) => (
                <Command.Item
                  key={c.id}
                  value={`conflict ${c.memberName} ${c.serviceWeekTitle ?? ""} ${c.serviceDate}`}
                  onSelect={() => go(`/conflicts/${c.id}`)}
                  className={styles.item}
                >
                  <span className={`${styles.itemIcon} ${styles.itemIconAlert}`}>
                    <TriangleAlert size={17} aria-hidden="true" />
                  </span>
                  <span className={styles.weekTitle}>{c.memberName}</span>
                  <span className={styles.weekDate}>
                    {c.serviceWeekTitle ?? "Service"} · {formatShort(c.serviceDate)}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>
          ) : null}

          <Command.Group heading="Appearance" className={styles.group}>
            {THEMES.map(({ pref, label, icon: Icon }) => (
              <Command.Item
                key={pref}
                value={label}
                keywords={["theme", "appearance", "mode", pref]}
                onSelect={() => {
                  setTheme(pref);
                  setOpen(false);
                }}
                className={styles.item}
              >
                <span className={styles.itemIcon}>
                  <Icon size={17} aria-hidden="true" />
                </span>
                {label}
                {theme === pref ? <span className={styles.current}>Current</span> : null}
              </Command.Item>
            ))}
          </Command.Group>
        </Command.List>
      </Command.Dialog>
    </>
  );
}
