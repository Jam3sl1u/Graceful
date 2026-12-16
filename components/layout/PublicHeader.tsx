import Link from "next/link";
import { BrandMark } from "./BrandMark";
import styles from "./PublicHeader.module.css";

export function PublicHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <BrandMark size={30} />
          Graceful
        </Link>
        <nav className={styles.links} aria-label="Site">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
        </nav>
        <div className={styles.actions}>
          <Link href="/sign-in" className={styles.signIn}>
            Sign in
          </Link>
          <Link href="/sign-up" className={styles.getStarted}>
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}
