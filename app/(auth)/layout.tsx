import Link from "next/link";
import { BrandMark } from "@/components/layout/BrandMark";
import styles from "./auth.module.css";

// Split layout: brand panel on the left, the Clerk widget on the right.
// The panel hides on phones so the form is the first thing on screen.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <aside className={styles.panel}>
        <Link href="/" className={styles.brand}>
          <BrandMark size={34} />
          Graceful
        </Link>
        <div className={styles.quote}>
          <p className={styles.quoteText}>
            From a forty-message group chat to a team that <em>simply knows</em> where they&apos;re
            serving.
          </p>
          <p className={styles.quoteBy}>Scheduling · Setlists · Availability</p>
        </div>
        <div className={styles.sun} aria-hidden="true" />
      </aside>
      <div className={styles.formSide}>{children}</div>
    </div>
  );
}
