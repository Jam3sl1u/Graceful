/** @jest-environment jsdom */
// Tests for components/layout/CommandPalette.tsx (Chorus makeover): opens on
// Ctrl/⌘+K and "/", lists pages, loads recent service weeks on first open
// (however it was opened), navigates on select, and degrades to pages-only
// when GET /api/service-weeks fails. fetch mocking mirrors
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

let fetchMock: jest.Mock;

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
  fetchMock = jest.fn().mockResolvedValue(jsonResponse(200, { data: { serviceWeeks: WEEKS } }));
  global.fetch = fetchMock as unknown as typeof fetch;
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
    expect(await screen.findByText("Christmas Sunday")).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith("/api/service-weeks");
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
    fireEvent.click(await screen.findByText("Christmas Sunday"));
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

  it("shows pages only when the weeks list is forbidden", async () => {
    fetchMock.mockResolvedValue(jsonResponse(403, { error: "Forbidden" }));
    render(<CommandPalette />);
    act(() => {
      fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    });
    expect(await screen.findByText("Dashboard")).toBeInTheDocument();
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(screen.queryByText("Service weeks")).not.toBeInTheDocument();
  });
});
