"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import {
  ArrowRight,
  Bell,
  BellRing,
  CalendarDays,
  CalendarSync,
  FileText,
  LayoutDashboard,
  ListMusic,
  Search,
  TriangleAlert,
  UserRound,
  Users,
} from "lucide-react";
import { SunriseEqualizer } from "./SunriseEqualizer";
import styles from "@/app/(marketing)/landing.module.css";

const HEAT = [
  [1, 1, 0, 1, 1, 1, 1],
  [1, 0, 1, 1, 1, 0, 1],
  [0, 1, 1, 1, 0, 1, 1],
  [1, 1, 1, 0, 1, 1, 1],
];

export function ChorusLanding() {
  const root = useRef<HTMLDivElement>(null);

  // Lenis smooth scrolling (skipped for reduced motion) + quiet reveals.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    let raf = 0;
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.1, anchors: true });
      const tick = (t: number) => {
        lenis?.raf(t);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-shown", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    root.current?.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      io.disconnect();
    };
  }, []);

  return (
    <div ref={root} className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>
          <span className={styles.dot} aria-hidden="true" /> Graceful for worship teams
        </p>
        <h1 className={styles.heroTitle}>
          Plan worship together,
          <br />
          <span>in harmony.</span>
        </h1>
        <p className={styles.heroLead}>
          Rosters, availability, setlists and reminders in one calm place — so every voice and
          instrument knows exactly where to be on Sunday.
        </p>
        <div className={styles.heroActions}>
          <Link href="/sign-up" className={styles.ctaPrimary}>
            Get started <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link href="/sign-in" className={styles.ctaSoft}>
            Sign in
          </Link>
        </div>
        <SunriseEqualizer className={styles.equalizer} />
      </section>

      {/* A faithful sketch of the app: top bar, bento week, floating dock. */}
      <section className={styles.preview} data-reveal aria-label="Graceful app preview">
        <div className={styles.window} aria-hidden="true">
          <div className={styles.winBar}>
            <span className={styles.winBrand}>Graceful</span>
            <span className={styles.winSearch}>
              <Search size={14} /> Jump to… <kbd>⌘K</kbd>
            </span>
          </div>
          <div className={styles.winGrid}>
            <div className={`${styles.winCard} ${styles.winLead}`}>
              <small>Sun, Dec 20</small>
              <strong>Christmas Sunday</strong>
              <div className={styles.winChips}>
                <span className={styles.chipOk}>6 of 7 confirmed</span>
                <span className={styles.chipBad}>1 conflict</span>
              </div>
            </div>
            <div className={styles.winCard}>
              <small>Availability</small>
              <div className={styles.heat}>
                {HEAT.map((row, r) => (
                  <div key={r}>
                    {row.map((v, c) => (
                      <span key={c} className={v ? styles.on : styles.off} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.winCard}>
              <small>Setlist</small>
              <ol className={styles.winSet}>
                <li>
                  Joy to the World <b>D</b>
                </li>
                <li>
                  Way Maker <b>E</b>
                </li>
                <li>
                  Goodness of God <b>A</b>
                </li>
              </ol>
            </div>
            <div className={`${styles.winCard} ${styles.winWide}`}>
              <small>Roster</small>
              <div className={styles.winRoster}>
                {["GK", "DO", "MS", "JP", "SR"].map((x, i) => (
                  <span key={x} className={i === 2 ? styles.avWait : i === 4 ? styles.avBad : styles.avOk}>
                    {x}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className={styles.winDock}>
            <span className={styles.winDockOn}>
              <LayoutDashboard size={16} />
            </span>
            <span>
              <TriangleAlert size={16} />
            </span>
            <span>
              <Bell size={16} />
            </span>
            <span>
              <FileText size={16} />
            </span>
            <span>
              <UserRound size={16} />
            </span>
          </div>
        </div>
      </section>

      <section id="features" className={styles.section}>
        <h2 className={styles.sectionTitle} data-reveal>
          Everything the week needs, <span>nothing it doesn&apos;t.</span>
        </h2>
        <div className={styles.bento}>
          <article className={`${styles.tile} ${styles.tileBig}`} data-reveal>
            <span className={styles.tileIcon}>
              <BellRing size={20} aria-hidden="true" />
            </span>
            <h3>Invitations people answer</h3>
            <p>
              A set invitation lands by text or email. One tap to accept or decline — no login, no
              app to install.
            </p>
            <div className={styles.bubbles} aria-hidden="true">
              <span className={styles.bubbleIn}>Play keys Sun 12/20? Tap to reply</span>
              <span className={styles.bubbleOut}>Accepted ✓</span>
            </div>
          </article>
          <article className={styles.tile} data-reveal>
            <span className={styles.tileIcon}>
              <CalendarDays size={20} aria-hidden="true" />
            </span>
            <h3>Availability at a glance</h3>
            <p>Seven days before every service, right beside the roster.</p>
          </article>
          <article className={styles.tile} data-reveal>
            <span className={`${styles.tileIcon} ${styles.warm}`}>
              <ListMusic size={20} aria-hidden="true" />
            </span>
            <h3>Setlists in the right key</h3>
            <p>Reorder, override keys, add notes, publish to the team.</p>
          </article>
          <article className={styles.tile} data-reveal>
            <span className={`${styles.tileIcon} ${styles.alert}`}>
              <TriangleAlert size={20} aria-hidden="true" />
            </span>
            <h3>Conflicts surfaced</h3>
            <p>When a yes turns into a can&apos;t, you&apos;re the first to know.</p>
          </article>
          <article className={styles.tile} data-reveal>
            <span className={styles.tileIcon}>
              <CalendarSync size={20} aria-hidden="true" />
            </span>
            <h3>In their calendar</h3>
            <p>Google Calendar sync and an iCal export for everyone else.</p>
          </article>
          <article className={`${styles.tile} ${styles.tileWide}`} data-reveal>
            <span className={`${styles.tileIcon} ${styles.warm}`}>
              <Users size={20} aria-hidden="true" />
            </span>
            <h3>Room for every role</h3>
            <p>Admins see every week, set leaders build them, members just show up ready — and guest musicians join for one Sunday with a link.</p>
          </article>
        </div>
      </section>

      <section id="how" className={styles.kbdSection} data-reveal>
        <div>
          <h2 className={styles.sectionTitle}>
            Press <kbd className={styles.bigKbd}>⌘</kbd>
            <kbd className={styles.bigKbd}>K</kbd> <span>and you&apos;re there.</span>
          </h2>
          <p className={styles.kbdLead}>
            Jump to any page or service week from anywhere in the app. Your keyboard is the fastest way
            to Sunday.
          </p>
        </div>
        <div className={styles.palette} aria-hidden="true">
          <div className={styles.paletteInput}>
            <Search size={16} /> christ
          </div>
          <span className={styles.paletteHead}>Service weeks</span>
          <span className={`${styles.paletteItem} ${styles.paletteOn}`}>
            <CalendarDays size={15} /> Christmas Sunday <em>Sun, Dec 20</em>
          </span>
          <span className={styles.paletteItem}>
            <CalendarDays size={15} /> Christmas Eve Candlelight <em>Thu, Dec 24</em>
          </span>
          <span className={styles.paletteHead}>Go to</span>
          <span className={styles.paletteItem}>
            <LayoutDashboard size={15} /> Dashboard
          </span>
        </div>
      </section>

      <section className={styles.cta} data-reveal>
        <h2>Your team, in tune by Sunday.</h2>
        <Link href="/sign-up" className={styles.ctaPrimary}>
          Create your team <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>

      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Graceful</span>
        <span>Scheduling, setlists, and music coordination for worship teams.</span>
      </footer>
    </div>
  );
}
