// Theme preference shared by the server (root layout reads the cookie and
// stamps <html data-theme>) and the client toggle (writes the cookie and the
// attribute). "system" means no data-theme attribute: CSS then follows
// prefers-color-scheme. Edge/server/client safe — no Node or DOM imports.

export const THEME_COOKIE = "graceful-theme";

export type ThemePref = "light" | "dark" | "system";

export const THEME_PREFS: readonly ThemePref[] = ["light", "dark", "system"];

export function parseThemePref(value: string | undefined | null): ThemePref {
  return value === "light" || value === "dark" ? value : "system";
}

// The value for <html data-theme>: undefined lets CSS follow the OS.
export function themeAttribute(pref: ThemePref): "light" | "dark" | undefined {
  return pref === "system" ? undefined : pref;
}
