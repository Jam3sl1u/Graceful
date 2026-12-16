"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, LayoutDashboard, TriangleAlert, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { NotificationBell } from "./NotificationBell";
import styles from "./AppShell.module.css";

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  // Extra path prefixes that should light this item up (the week view and
  // setlist builder are reached from the dashboard).
  alsoActiveOn?: string[];
};

const PLAN_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, alsoActiveOn: ["/week", "/setlists"] },
  { href: "/conflicts", label: "Conflicts", icon: TriangleAlert },
];

const YOU_ITEMS: NavItem[] = [
  { href: "/documents", label: "Library", icon: FileText },
  { href: "/profile", label: "Profile", icon: UserRound },
];

function isActive(pathname: string, item: NavItem): boolean {
  return [item.href, ...(item.alsoActiveOn ?? [])].some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

function NavLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const active = isActive(pathname, item);
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      className={`${styles.navItem} ${active ? styles.navItemActive : ""}`}
      aria-current={active ? "page" : undefined}
    >
      <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
      <span className={styles.navLabel}>{item.label}</span>
    </Link>
  );
}

// One <nav> for every breakpoint: a labelled sidebar on desktop, a bottom
// tab bar on phones (AppShell.module.css) — so the notification bell is
// mounted exactly once.
export function AppNav() {
  const pathname = usePathname() ?? "";
  const inboxActive = pathname.startsWith("/notifications") || pathname.startsWith("/invitations");

  return (
    <nav className={styles.nav} aria-label="Main">
      <p className={styles.navGroup}>Plan</p>
      {PLAN_ITEMS.map((item) => (
        <NavLink key={item.href} item={item} pathname={pathname} />
      ))}
      <div className={`${styles.navBell} ${inboxActive ? styles.navItemActive : ""}`}>
        <NotificationBell label="Inbox" />
      </div>
      <p className={styles.navGroup}>You</p>
      {YOU_ITEMS.map((item) => (
        <NavLink key={item.href} item={item} pathname={pathname} />
      ))}
    </nav>
  );
}
