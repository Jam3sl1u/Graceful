import Link from "next/link";
import { AppNav } from "./AppNav";
import { BrandMark } from "./BrandMark";
import styles from "./AppShell.module.css";

// Sunday Best: a chunky top bar with pill nav (a bottom bar on phones).
// Each screen renders its own <main>, so the content slot is a plain div.
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <header className={styles.sidebar}>
        <div className={styles.bar}>
          <Link href="/dashboard" className={styles.brand}>
            <BrandMark size={34} />
            <span className={styles.brandName}>Graceful</span>
          </Link>
          <AppNav />
        </div>
      </header>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
