import Link from "next/link";
import { AppNav } from "./AppNav";
import { BrandMark } from "./BrandMark";
import styles from "./AppShell.module.css";

// Hymnal: a masthead instead of a sidebar — wordmark over a ruled nav row.
// Each screen renders its own <main>, so the content slot is a plain div.
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <header className={styles.sidebar}>
        <div className={styles.mastTop}>
          <Link href="/dashboard" className={styles.brand}>
            <BrandMark size={30} />
            <span className={styles.brandName}>Graceful</span>
          </Link>
          <span className={styles.sidebarFooter}>Worship team planning</span>
        </div>
        <AppNav />
      </header>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
