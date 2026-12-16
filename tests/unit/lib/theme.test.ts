// Tests for lib/theme.ts: cookie parsing and the <html data-theme> value.
import { THEME_COOKIE, parseThemePref, themeAttribute } from "@/lib/theme";

describe("theme preference", () => {
  it("uses a stable cookie name", () => {
    expect(THEME_COOKIE).toBe("graceful-theme");
  });

  it("parses light and dark, and treats anything else as system", () => {
    expect(parseThemePref("light")).toBe("light");
    expect(parseThemePref("dark")).toBe("dark");
    expect(parseThemePref("system")).toBe("system");
    expect(parseThemePref(undefined)).toBe("system");
    expect(parseThemePref(null)).toBe("system");
    expect(parseThemePref("DARK")).toBe("system");
    expect(parseThemePref("<script>")).toBe("system");
  });

  it("only stamps an attribute for an explicit choice", () => {
    expect(themeAttribute("light")).toBe("light");
    expect(themeAttribute("dark")).toBe("dark");
    expect(themeAttribute("system")).toBeUndefined();
  });
});
