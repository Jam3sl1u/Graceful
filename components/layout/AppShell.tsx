import Link from "next/link";
import { AppNav } from "./AppNav";
import { BrandMark } from "./BrandMark";
import styles from "./AppShell.module.css";

// Each screen renders its own <main> landmark, so the shell's content slot
// is a plain container (nesting <main> inside <main> is invalid).
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <Link href="/dashboard" className={styles.brand}>
          <BrandMark size={30} />
          <span className={styles.brandName}>Graceful</span>
        </Link>
        <AppNav />
        <div className={styles.sidebarFooter}>
          <span className={styles.footerDot} aria-hidden="true" />
          Worship team planning
        </div>
      </aside>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
