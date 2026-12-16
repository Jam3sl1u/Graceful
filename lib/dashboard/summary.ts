// Pure summary of the admin dashboard's service-week overview rows, for the
// stats row above the week tiles. Cancelled weeks are left out of every
// figure: they have no team to confirm and no setlist to publish.

export type OverviewWeekLike = {
  serviceDate: string; // "YYYY-MM-DD"
  isCancelled: boolean;
  setlistStatus: "draft" | "published" | null;
  confirmedCount: number;
  rosterSize: number;
  openConflictCount: number;
};

export type DashboardSummary = {
  upcoming: number;
  confirmedPercent: number | null; // null when nobody has been invited
  openConflicts: number;
  published: number;
  active: number;
};

export function summarizeWeeks(weeks: OverviewWeekLike[], todayISO: string): DashboardSummary {
  const active = weeks.filter((w) => !w.isCancelled);
  const confirmed = active.reduce((n, w) => n + w.confirmedCount, 0);
  const roster = active.reduce((n, w) => n + w.rosterSize, 0);
  return {
    upcoming: active.filter((w) => w.serviceDate >= todayISO).length,
    confirmedPercent: roster === 0 ? null : Math.round((confirmed / roster) * 100),
    openConflicts: active.reduce((n, w) => n + w.openConflictCount, 0),
    published: active.filter((w) => w.setlistStatus === "published").length,
    active: active.length,
  };
}

// Today's date as YYYY-MM-DD in the viewer's local time zone, matching how
// the screens interpret service dates.
export function localTodayISO(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
