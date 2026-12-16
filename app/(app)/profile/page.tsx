import { currentUser } from "@clerk/nextjs/server";
import { SignOutButton } from "@clerk/nextjs";
import { Command, Keyboard, LogOut, Palette } from "lucide-react";
import { ThemePicker } from "@/components/theme/ThemeToggle";
import styles from "./profile.module.css";

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0 || name === "—") return "?";
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "")).toUpperCase();
}

const SHORTCUTS: Array<{ keys: string[]; label: string }> = [
  { keys: ["⌘", "K"], label: "Jump to any page, week or conflict" },
  { keys: ["/"], label: "Open search when you're not typing" },
  { keys: ["Esc"], label: "Close search" },
];

export default async function ProfilePage() {
  const user = await currentUser();

  const name = user?.fullName || user?.firstName || user?.lastName || "—";
  const email = user?.primaryEmailAddress?.emailAddress ?? "—";

  return (
    <main className={styles.container}>
      <section className={styles.identity}>
        <span className={styles.avatar} aria-hidden="true">
          {initials(name)}
        </span>
        <div>
          <h1>{name}</h1>
          <p className={styles.email}>{email}</p>
        </div>
      </section>

      <section className={styles.card}>
        <h2>
          <Palette size={18} aria-hidden="true" /> Appearance
        </h2>
        <p>Choose how Graceful looks on this device.</p>
        <ThemePicker />
      </section>

      <section className={`${styles.card} ${styles.keyboardOnly}`}>
        <h2>
          <Keyboard size={18} aria-hidden="true" /> Shortcuts
        </h2>
        <ul className={styles.shortcuts}>
          {SHORTCUTS.map(({ keys, label }) => (
            <li key={label}>
              <span className={styles.keys}>
                {keys.map((k) => (
                  <kbd key={k}>{k === "⌘" ? <Command size={13} aria-label="Command" /> : k}</kbd>
                ))}
              </span>
              {label}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.card}>
        <h2>Account</h2>
        <p>Signed in as {email}.</p>
        <SignOutButton>
          <button type="button" className={styles.signOut}>
            <LogOut size={16} aria-hidden="true" /> Sign out
          </button>
        </SignOutButton>
      </section>
    </main>
  );
}
