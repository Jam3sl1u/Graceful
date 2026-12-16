import Link from "next/link";
import { AppNav } from "./AppNav";
import { BrandMark } from "./BrandMark";
import styles from "./AppShell.module.css";

// Nocturne: a slim glass icon rail. Each screen renders its own <main>, so
// the content slot is a plain container.
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <Link href="/dashboard" className={styles.brand} aria-label="Graceful home">
          <BrandMark size={38} />
        </Link>
        <AppNav />
        <div className={styles.sidebarFooter} aria-hidden="true">
          <span className={styles.footerDot} />
        </div>
      </aside>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
