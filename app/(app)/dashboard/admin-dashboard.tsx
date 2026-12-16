"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, ListMusic, TriangleAlert, UsersRound } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { localTodayISO, summarizeWeeks } from "@/lib/dashboard/summary";
import styles from "./admin-dashboard.module.css";
import { PageSkeleton, StateMessage } from "@/components/ui/PageState";

// Data shape returned by GET /api/service-weeks/overview, wrapped in { data }
// (types/api.ts). Kept local/minimal rather than importing the handler's
// response type (mirrors the comment at the top of week-view.tsx).
type OverviewWeek = {
  id: string;
  serviceDate: string;
  title: string | null;
  isCancelled: boolean;
  setlistStatus: "draft" | "published" | null;
  confirmedCount: number;
  rosterSize: number;
  openConflictCount: number;
};

type StatusFilter = "all" | "active" | "cancelled";

type ViewState = "loading" | "ready" | "forbidden" | "error";

// Matches formatServiceDate in conflicts-list.tsx / week-view.tsx exactly
// (local-time interpretation of the YYYY-MM-DD string).
function formatServiceDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`);
  return date.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Four at-a-glance figures for the weeks currently shown (cancelled weeks
// excluded). Labels deliberately avoid the badge wording ("Published",
// "Draft", "N open conflicts") so each figure reads as a summary.
function SummaryRow({ weeks }: { weeks: OverviewWeek[] }) {
  const s = summarizeWeeks(weeks, localTodayISO());
  const stats = [
    { icon: CalendarDays, value: String(s.upcoming), label: "Upcoming services", tone: "" },
    {
      icon: UsersRound,
      value: s.confirmedPercent === null ? "—" : `${s.confirmedPercent}%`,
      label: "Team confirmed",
      tone: "",
    },
    {
      icon: TriangleAlert,
      value: String(s.openConflicts),
      label: "Open conflicts to resolve",
      tone: s.openConflicts > 0 ? styles.statAlert : "",
    },
    { icon: ListMusic, value: `${s.published}/${s.active}`, label: "Setlists out", tone: "" },
  ];
  return (
    <section className={styles.stats} aria-label="Summary">
      {stats.map(({ icon: Icon, value, label, tone }) => (
        <div key={label} className={`${styles.stat} ${tone}`}>
          <span className={styles.statIcon} aria-hidden="true">
            <Icon size={18} />
          </span>
          <span className={styles.statValue}>{value}</span>
          <span className={styles.statLabel}>{label}</span>
        </div>
      ))}
    </section>
  );
}

export default function AdminDashboard() {
  const [weeks, setWeeks] = useState<OverviewWeek[]>([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [filterError, setFilterError] = useState<string | null>(null);
  const requestKey = `${status}\0${startDate}\0${endDate}`;
  const [settled, setSettled] = useState<{
    key: string;
    outcome: Exclude<ViewState, "loading">;
  } | null>(null);
  // A new filter key is "loading" until its fetch settles. Deriving that
  // during render avoids a synchronous setState in the effect below.
  const view: ViewState = settled?.key === requestKey ? settled.outcome : "loading";

  useEffect(() => {
    let cancelled = false;
    const key = requestKey;

    async function load() {
      try {
        const params = new URLSearchParams();
        params.set("status", status);
        if (startDate) params.set("startDate", startDate);
        if (endDate) params.set("endDate", endDate);

        const res = await fetch(`/api/service-weeks/overview?${params.toString()}`);
        if (cancelled) return;

        if (res.status === 403) {
          setSettled({ key, outcome: "forbidden" });
          return;
        }
        if (res.status === 400) {
          setWeeks([]);
          setFilterError(
            "Check the date range — the start date must be on or before the end date.",
          );
          setSettled({ key, outcome: "ready" });
          return;
        }
        if (!res.ok) {
          setSettled({ key, outcome: "error" });
          return;
        }

        const body = await res.json();
        if (cancelled) return;

        setWeeks(body.data.serviceWeeks);
        setFilterError(null);
        setSettled({ key, outcome: "ready" });
      } catch {
        if (!cancelled) setSettled({ key, outcome: "error" });
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [requestKey, startDate, endDate, status]);

  if (view === "loading") {
    return (
      <main className={styles.container}>
        <PageSkeleton variant="tiles" />
      </main>
    );
  }

  if (view === "forbidden") {
    return (
      <main className={styles.container}>
        <StateMessage tone="locked" title="You don't have access to this page">
          This screen is available to Set Leaders and Admins only.
        </StateMessage>
      </main>
    );
  }

  if (view === "error") {
    return (
      <main className={styles.container}>
        <StateMessage tone="error" title="Something went wrong">
          Please try again later.
        </StateMessage>
      </main>
    );
  }

  // ready
  return (
    <main className={styles.container}>
      <h1>Global dashboard</h1>

      <div className={styles.filters}>
        <div className={styles.filterField}>
          <label htmlFor="dashboard-from">From</label>
          <input
            id="dashboard-from"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
        <div className={styles.filterField}>
          <label htmlFor="dashboard-to">To</label>
          <input
            id="dashboard-to"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
        <div className={styles.filterField}>
          <label htmlFor="dashboard-status">Status</label>
          <select
            id="dashboard-status"
            value={status}
            onChange={(e) => setStatus(e.target.value as StatusFilter)}
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {filterError ? <p role="alert">{filterError}</p> : null}

      {weeks.length > 0 ? <SummaryRow weeks={weeks} /> : null}

      {weeks.length === 0 ? (
        <p>No service weeks match these filters.</p>
      ) : (
        <ul className={styles.list}>
          {weeks.map((week) => {
            const publishBadge =
              week.setlistStatus === "published"
                ? { tone: "success" as const, text: "Published" }
                : week.setlistStatus === "draft"
                  ? { tone: "neutral" as const, text: "Draft" }
                  : { tone: "neutral" as const, text: "No setlist" };

            return (
              <li key={week.id}>
                <Link href={`/week/${week.id}`} className={styles.card}>
                  <div className={styles.cardHeader}>
                    <span className={styles.weekTitle}>{week.title ?? "Untitled service"}</span>
                    <span className={styles.date}>{formatServiceDate(week.serviceDate)}</span>
                  </div>
                  <div className={styles.cardMeta}>
                    <Badge tone={publishBadge.tone}>{publishBadge.text}</Badge>
                    {week.isCancelled ? <Badge tone="danger">Cancelled</Badge> : null}
                    <span>
                      {week.rosterSize === 0
                        ? "No one invited yet"
                        : `${week.confirmedCount} of ${week.rosterSize} confirmed`}
                    </span>
                    {week.openConflictCount > 0 ? (
                      <Badge tone="danger">
                        {`${week.openConflictCount} open conflict${
                          week.openConflictCount === 1 ? "" : "s"
                        }`}
                      </Badge>
                    ) : null}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
