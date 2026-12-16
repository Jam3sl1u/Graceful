"use client";

import { useCallback, useSyncExternalStore } from "react";
import { THEME_COOKIE, parseThemePref, themeAttribute, type ThemePref } from "@/lib/theme";

// The source of truth is <html data-theme> (set on the server from the
// cookie), so every toggle on the page stays in sync by observing it.
function subscribe(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function getSnapshot(): ThemePref {
  return parseThemePref(document.documentElement.dataset.theme);
}

function getServerSnapshot(): ThemePref {
  return "system";
}

export function useThemePref(): [ThemePref, (next: ThemePref) => void] {
  const pref = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setPref = useCallback((next: ThemePref) => {
    const attr = themeAttribute(next);
    if (attr) document.documentElement.dataset.theme = attr;
    else delete document.documentElement.dataset.theme;
    // One year; Lax is enough for a purely presentational preference.
    document.cookie = `${THEME_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
  }, []);

  return [pref, setPref];
}
