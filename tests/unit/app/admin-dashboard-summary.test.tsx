/** @jest-environment jsdom */
// Tests for the Chorus summary row on the admin dashboard
// (app/(app)/dashboard/admin-dashboard.tsx). fetch is mocked directly, as
// in tests/unit/app/admin-dashboard.test.tsx.

import { render, screen, waitFor, within } from "@testing-library/react";
import AdminDashboard from "@/app/(app)/dashboard/admin-dashboard";

function jsonResponse(status: number, body: unknown): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  } as unknown as Response;
}

const base = { setlistStatus: null, confirmedCount: 0, rosterSize: 0, openConflictCount: 0 };
const weeks = [
  { ...base, id: "a", serviceDate: "2999-01-07", title: "Future A", isCancelled: false, setlistStatus: "published", confirmedCount: 3, rosterSize: 4, openConflictCount: 2 },
  { ...base, id: "b", serviceDate: "2999-01-14", title: "Future B", isCancelled: false, confirmedCount: 1, rosterSize: 4 },
  { ...base, id: "c", serviceDate: "2000-01-02", title: "Past C", isCancelled: false, setlistStatus: "published", confirmedCount: 4, rosterSize: 4 },
  { ...base, id: "d", serviceDate: "2999-02-01", title: "Cancelled D", isCancelled: true, rosterSize: 9, openConflictCount: 5 },
];

afterEach(() => {
  jest.restoreAllMocks();
});

function stat(label: string): HTMLElement {
  return screen.getByText(label).parentElement as HTMLElement;
}

describe("AdminDashboard summary row", () => {
  it("summarises the shown weeks, leaving cancelled weeks out", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve(jsonResponse(200, { data: { serviceWeeks: weeks } })),
    ) as unknown as typeof fetch;

    render(<AdminDashboard />);
    await waitFor(() => expect(screen.getByRole("region", { name: "Summary" })).toBeInTheDocument());

    expect(within(stat("Upcoming services")).getByText("2")).toBeInTheDocument();
    expect(within(stat("Team confirmed")).getByText("67%")).toBeInTheDocument();
    expect(within(stat("Open conflicts to resolve")).getByText("2")).toBeInTheDocument();
    expect(within(stat("Setlists out")).getByText("2/3")).toBeInTheDocument();
  });

  it("is hidden when no weeks match the filters", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve(jsonResponse(200, { data: { serviceWeeks: [] } })),
    ) as unknown as typeof fetch;

    render(<AdminDashboard />);
    await waitFor(() =>
      expect(screen.getByText("No service weeks match these filters.")).toBeInTheDocument(),
    );
    expect(screen.queryByRole("region", { name: "Summary" })).not.toBeInTheDocument();
  });
});
