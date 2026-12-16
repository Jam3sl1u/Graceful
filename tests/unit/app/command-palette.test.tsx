/** @jest-environment jsdom */
// Tests for components/layout/CommandPalette.tsx (Chorus makeover): opens on
// Ctrl/⌘+K and "/", lists pages, loads recent service weeks and open
// conflicts on first open (however it was opened), navigates on select,
// switches theme, and degrades to pages-only when the lists are forbidden. fetch mocking mirrors
// tests/unit/app/notification-bell.test.tsx.

import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";

const push = jest.fn();
jest.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

import { CommandPalette } from "@/components/layout/CommandPalette";

function jsonResponse(status: number, body: unknown): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  } as unknown as Response;
}

const WEEKS = [
  { id: "wk-1", serviceDate: "2026-12-20", title: "Christmas Sunday", isCancelled: false },
  { id: "wk-2", serviceDate: "2026-12-13", title: "Advent III", isCancelled: false },
];

const CONFLICTS = [
  { id: "c-9", memberName: "Samuel Reyes", serviceDate: "2026-12-20", serviceWeekTitle: "Christmas Sunday" },
];

let fetchMock: jest.Mock;

function mockLists(weeksStatus = 200, conflictsStatus = 200) {
  fetchMock.mockImplementation((url: string) =>
    Promise.resolve(
      url === "/api/conflicts"
        ? jsonResponse(conflictsStatus, { data: { conflicts: CONFLICTS } })
        : jsonResponse(weeksStatus, { data: { serviceWeeks: WEEKS } }),
    ),
  );
}

beforeAll(() => {
  // cmdk relies on these browser APIs, which jsdom lacks.
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
  Element.prototype.scrollIntoView = jest.fn();
});

beforeEach(() => {
  push.mockReset();
  fetchMock = jest.fn();
  mockLists();
  global.fetch = fetchMock as unknown as typeof fetch;
  delete document.documentElement.dataset.theme;
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe("CommandPalette", () => {
  it("is closed initially and does not fetch until opened", () => {
    render(<CommandPalette />);
    expect(screen.getByRole("button", { name: /jump to/i })).toBeInTheDocument();
    expect(screen.queryByPlaceholderText(/search pages/i)).not.toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("opens with Ctrl+K and loads recent service weeks", async () => {
    render(<CommandPalette />);
    act(() => {
      fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    });

    expect(await screen.findByPlaceholderText(/search pages/i)).toBeInTheDocument();
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(await screen.findByText("Advent III")).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith("/api/service-weeks");
    expect(fetchMock).toHaveBeenCalledWith("/api/conflicts");
  });

  it("opens with '/' when not typing in a field, and with the trigger button", async () => {
    const { unmount } = render(<CommandPalette />);
    act(() => {
      fireEvent.keyDown(window, { key: "/" });
    });
    expect(await screen.findByPlaceholderText(/search pages/i)).toBeInTheDocument();
    unmount();

    render(<CommandPalette />);
    fireEvent.click(screen.getByRole("button", { name: /jump to/i }));
    expect(await screen.findByPlaceholderText(/search pages/i)).toBeInTheDocument();
    expect(await screen.findByText("Advent III")).toBeInTheDocument();
  });

  it("navigates to the selected service week", async () => {
    render(<CommandPalette />);
    act(() => {
      fireEvent.keyDown(window, { key: "k", metaKey: true });
    });
    const week = await screen.findByText("Christmas Sunday", { selector: "span" });
    fireEvent.click(week);
    expect(push).toHaveBeenCalledWith("/week/wk-1");
  });

  it("navigates to a page", async () => {
    render(<CommandPalette />);
    act(() => {
      fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    });
    fireEvent.click(await screen.findByText("Conflicts"));
    expect(push).toHaveBeenCalledWith("/conflicts");
  });

  it("lists open conflicts and opens the resolution screen", async () => {
    render(<CommandPalette />);
    act(() => {
      fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    });
    expect(await screen.findByText("Open conflicts")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Samuel Reyes"));
    expect(push).toHaveBeenCalledWith("/conflicts/c-9");
  });

  it("switches theme from the Appearance group", async () => {
    render(<CommandPalette />);
    act(() => {
      fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    });
    await act(async () => {
      fireEvent.click(await screen.findByText("Dark theme"));
    });
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(push).not.toHaveBeenCalled();
  });

  it("shows pages only when both lists are forbidden", async () => {
    mockLists(403, 403);
    render(<CommandPalette />);
    act(() => {
      fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    });
    expect(await screen.findByText("Dashboard")).toBeInTheDocument();
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    expect(screen.queryByText("Service weeks")).not.toBeInTheDocument();
    expect(screen.queryByText("Open conflicts")).not.toBeInTheDocument();
  });
});
