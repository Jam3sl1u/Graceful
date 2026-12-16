import Link from "next/link";
import { AppNav } from "./AppNav";
import { BrandMark } from "./BrandMark";
import { CommandPalette } from "./CommandPalette";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import styles from "./AppShell.module.css";

// Chorus: a quiet top bar (brand, ⌘K, theme) and a floating dock for navigation
// on every screen size. Each screen renders its own <main>.
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <header className={styles.topbar}>
        <Link href="/dashboard" className={styles.brand}>
          <BrandMark size={32} />
          <span className={styles.brandName}>Graceful</span>
        </Link>
        <div className={styles.topActions}>
          <CommandPalette />
          <ThemeToggle />
        </div>
      </header>
      <div className={styles.content}>{children}</div>
      <div className={styles.dockWrap}>
        <AppNav />
      </div>
    </div>
  );
}
