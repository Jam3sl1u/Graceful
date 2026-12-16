/** @jest-environment jsdom */
// Tests for components/theme/ThemeToggle.tsx: the toggle cycles
// light -> dark -> system, the picker selects directly, and both keep
// <html data-theme> and the theme cookie in sync.

import { act, fireEvent, render, screen } from "@testing-library/react";
import { ThemePicker, ThemeToggle } from "@/components/theme/ThemeToggle";

function clearCookie() {
  document.cookie = "graceful-theme=; path=/; max-age=0";
}

beforeEach(() => {
  delete document.documentElement.dataset.theme;
  clearCookie();
});

describe("ThemeToggle", () => {
  it("starts from the server-rendered attribute (system when absent)", () => {
    render(<ThemeToggle />);
    expect(screen.getByRole("button", { name: /Theme: System/ })).toBeInTheDocument();
  });

  it("cycles light -> dark -> system and writes the cookie", async () => {
    document.documentElement.dataset.theme = "light";
    render(<ThemeToggle />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Theme: Light/ }));
    });
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(document.cookie).toContain("graceful-theme=dark");
    expect(await screen.findByRole("button", { name: /Theme: Dark/ })).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Theme: Dark/ }));
    });
    expect(document.documentElement.dataset.theme).toBeUndefined();
    expect(document.cookie).toContain("graceful-theme=system");
  });
});

describe("ThemePicker", () => {
  it("marks the current choice and switches on click", async () => {
    render(<ThemePicker />);
    expect(screen.getByRole("radio", { name: "System" })).toHaveAttribute("aria-checked", "true");

    await act(async () => {
      fireEvent.click(screen.getByRole("radio", { name: "Dark" }));
    });
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(await screen.findByRole("radio", { name: "Dark" })).toHaveAttribute("aria-checked", "true");
  });
});
