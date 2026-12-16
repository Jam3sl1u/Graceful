// Tests for lib/dashboard/summary.ts (Chorus dashboard stats row).
import { localTodayISO, summarizeWeeks, type OverviewWeekLike } from "@/lib/dashboard/summary";

const week = (o: Partial<OverviewWeekLike>): OverviewWeekLike => ({
  serviceDate: "2026-12-20",
  isCancelled: false,
  setlistStatus: null,
  confirmedCount: 0,
  rosterSize: 0,
  openConflictCount: 0,
  ...o,
});

describe("summarizeWeeks", () => {
  it("counts upcoming, confirmation, conflicts and published setlists", () => {
    const s = summarizeWeeks(
      [
        week({ serviceDate: "2026-12-27", setlistStatus: "draft", confirmedCount: 3, rosterSize: 7, openConflictCount: 1 }),
        week({ serviceDate: "2026-12-20", setlistStatus: "published", confirmedCount: 6, rosterSize: 7, openConflictCount: 1 }),
        week({ serviceDate: "2026-12-13", setlistStatus: "published", confirmedCount: 7, rosterSize: 7 }),
      ],
      "2026-12-16",
    );
    expect(s).toEqual({ upcoming: 2, confirmedPercent: 76, openConflicts: 2, published: 2, active: 3 });
  });

  it("leaves cancelled weeks out of every figure", () => {
    const s = summarizeWeeks(
      [
        week({ serviceDate: "2026-12-27", setlistStatus: "published", confirmedCount: 4, rosterSize: 4 }),
        week({ serviceDate: "2026-12-30", isCancelled: true, setlistStatus: "published", confirmedCount: 0, rosterSize: 9, openConflictCount: 3 }),
      ],
      "2026-12-16",
    );
    expect(s).toEqual({ upcoming: 1, confirmedPercent: 100, openConflicts: 0, published: 1, active: 1 });
  });

  it("counts a service today as upcoming", () => {
    expect(summarizeWeeks([week({ serviceDate: "2026-12-16" })], "2026-12-16").upcoming).toBe(1);
  });

  it("reports no confirmation rate when nobody has been invited", () => {
    expect(summarizeWeeks([week({})], "2026-12-16").confirmedPercent).toBeNull();
    expect(summarizeWeeks([], "2026-12-16")).toEqual({
      upcoming: 0,
      confirmedPercent: null,
      openConflicts: 0,
      published: 0,
      active: 0,
    });
  });
});

describe("localTodayISO", () => {
  it("formats the local date with zero padding", () => {
    expect(localTodayISO(new Date(2026, 0, 5, 23, 59))).toBe("2026-01-05");
  });
});
