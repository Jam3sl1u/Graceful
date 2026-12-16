import { CircleAlert, Lock, SearchX } from "lucide-react";
import styles from "./PageState.module.css";

type SkeletonVariant = "tiles" | "week" | "split" | "list" | "card";

// Shimmering placeholder in the shape of the screen that's loading. The
// visually hidden "Loading…" keeps the state announced to screen readers.
export function PageSkeleton({ variant }: { variant: SkeletonVariant }) {
  const blocks: Record<SkeletonVariant, string[]> = {
    tiles: ["title", "bar", "tileWide", "tile", "tile", "tile", "tile"],
    week: ["title", "panelWide", "panel", "panel", "side"],
    split: ["title", "side", "panelTall"],
    list: ["title", "row", "row", "row", "row"],
    card: ["cardTall", "button"],
  };
  return (
    <div className={`${styles.skeleton} ${styles[variant]}`} aria-busy="true">
      <span className={styles.srOnly} role="status">
        Loading…
      </span>
      {blocks[variant].map((b, i) => (
        <span key={i} className={`${styles.block} ${styles[b]}`} aria-hidden="true" />
      ))}
    </div>
  );
}

type Tone = "locked" | "missing" | "error";

const ICONS = { locked: Lock, missing: SearchX, error: CircleAlert } as const;

// A calm, centred message for forbidden / not-found / error states. Keeps
// the heading and body as plain <h1>/<p> so the copy reads the same.
export function StateMessage({
  tone,
  title,
  children,
}: {
  tone: Tone;
  title: string;
  children?: React.ReactNode;
}) {
  const Icon = ICONS[tone];
  return (
    <div className={`${styles.state} ${styles[tone]}`}>
      <span className={styles.icon} aria-hidden="true">
        <Icon size={26} strokeWidth={1.8} />
      </span>
      <h1>{title}</h1>
      {children ? <p>{children}</p> : null}
    </div>
  );
}
