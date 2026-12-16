"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import type { ThemePref } from "@/lib/theme";
import { useThemePref } from "./useThemePref";
import styles from "./ThemeToggle.module.css";

const NEXT: Record<ThemePref, ThemePref> = { light: "dark", dark: "system", system: "light" };
const LABEL: Record<ThemePref, string> = { light: "Light", dark: "Dark", system: "System" };
const ICON = { light: Sun, dark: Moon, system: Monitor } as const;

// A round button that cycles light → dark → system.
export function ThemeToggle() {
  const [pref, setPref] = useThemePref();
  const Icon = ICON[pref];
  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={() => setPref(NEXT[pref])}
      aria-label={`Theme: ${LABEL[pref]}. Switch to ${LABEL[NEXT[pref]]}.`}
      title={`Theme: ${LABEL[pref]}`}
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  );
}

// A three-way segmented control, used on the profile page.
export function ThemePicker() {
  const [pref, setPref] = useThemePref();
  return (
    <div className={styles.picker} role="radiogroup" aria-label="Appearance">
      {(["light", "dark", "system"] as const).map((p) => {
        const Icon = ICON[p];
        return (
          <button
            key={p}
            type="button"
            role="radio"
            aria-checked={pref === p}
            className={`${styles.option} ${pref === p ? styles.optionOn : ""}`}
            onClick={() => setPref(p)}
          >
            <Icon size={16} aria-hidden="true" />
            {LABEL[p]}
          </button>
        );
      })}
    </div>
  );
}
