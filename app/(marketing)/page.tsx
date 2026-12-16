import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  CalendarCheck,
  Crown,
  ListMusic,
  Mic2,
  TriangleAlert,
  UserPlus,
  Users,
} from "lucide-react";
import { GlassSceneLazy } from "@/components/landing/GlassSceneLazy";
import styles from "./landing.module.css";

// 7 members x 7 days of availability for the bento preview (1 = free).
const HEAT = [
  [1, 1, 0, 1, 1, 1, 1],
  [1, 0, 1, 1, 1, 0, 1],
  [0, 1, 1, 1, 0, 1, 1],
  [1, 1, 1, 0, 1, 1, 1],
  [1, 1, 0, 1, 1, 1, 0],
];

const ROLES = [
  { icon: Crown, title: "Admins", body: "See every service week, open conflicts and confirmations at a glance." },
  { icon: Mic2, title: "Set leaders", body: "Build the roster and the setlist, publish when the team is set." },
  { icon: Users, title: "Members", body: "Accept from a text, see your songs, keys, rehearsals and charts." },
  { icon: UserPlus, title: "Guests", body: "Invite a guest musician by email for a single Sunday." },
];

export default function MarketingPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.sceneWrap}>
          <div className={styles.sunFallback} aria-hidden="true" />
          <GlassSceneLazy />
        </div>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Worship team planning</p>
          <h1 className={styles.heroTitle}>
            Every Sunday,
            <br />
            <span className={styles.glowText}>in harmony.</span>
          </h1>
          <p className={styles.heroLead}>
            Rosters, setlists, availability and reminders — one quiet, beautiful place for the people
            who lead your church in worship.
          </p>
          <div className={styles.heroActions}>
            <Link href="/sign-up" className={styles.ctaPrimary}>
              Start planning <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/sign-in" className={styles.ctaGlass}>
              Sign in
            </Link>
          </div>
        </div>
      </section>

      <section id="features" className={styles.section}>
        <h2 className={styles.sectionTitle}>
          Built around the week <span>that leads to Sunday.</span>
        </h2>

        <div className={styles.bento}>
          <article className={`${styles.tile} ${styles.tileWide}`}>
            <div className={styles.tileText}>
              <span className={styles.tileIcon}>
                <CalendarCheck size={20} aria-hidden="true" />
              </span>
              <h3>Availability, before you ask</h3>
              <p>A seven-day heatmap beside the roster shows who&apos;s free leading up to every service.</p>
            </div>
            <div className={styles.heat} aria-hidden="true">
              {HEAT.map((row, r) => (
                <div key={r} className={styles.heatRow}>
                  {row.map((v, c) => (
                    <span key={c} className={v ? styles.heatOn : styles.heatOff} />
                  ))}
                </div>
              ))}
            </div>
          </article>

          <article className={`${styles.tile} ${styles.tileTall}`}>
            <span className={styles.tileIcon}>
              <ListMusic size={20} aria-hidden="true" />
            </span>
            <h3>Setlists in the right key</h3>
            <p>Drag to reorder, override keys per song, add notes, publish to the team.</p>
            <ol className={styles.miniSet} aria-hidden="true">
              <li>
                Joy to the World <b>D</b>
              </li>
              <li>
                Way Maker <b>E</b>
              </li>
              <li>
                Goodness of God <b>A</b>
              </li>
              <li>
                O Come All Ye Faithful <b>G</b>
              </li>
            </ol>
          </article>

          <article className={styles.tile}>
            <span className={styles.tileIcon}>
              <BellRing size={20} aria-hidden="true" />
            </span>
            <h3>Yes or no, by text</h3>
            <p>Invitations land by SMS or email. Members answer without logging in.</p>
            <div className={styles.sms} aria-hidden="true">
              <span className={styles.smsIn}>You&apos;re invited to play keys Sun 12/20. Reply here →</span>
              <span className={styles.smsOut}>Accepted ✓</span>
            </div>
          </article>

          <article className={styles.tile}>
            <span className={`${styles.tileIcon} ${styles.tileIconWarn}`}>
              <TriangleAlert size={20} aria-hidden="true" />
            </span>
            <h3>Conflicts, caught</h3>
            <p>If availability changes after a yes, you&apos;ll know — with a path to a replacement.</p>
          </article>

          <article className={`${styles.tile} ${styles.tileAccent}`}>
            <h3>Google Calendar + iCal</h3>
            <p>Rehearsals, sound checks and services land where your team already looks.</p>
            <span className={styles.bigNum} aria-hidden="true">
              20
            </span>
          </article>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          One app, <span>four kinds of people.</span>
        </h2>
        <div className={styles.roles}>
          {ROLES.map(({ icon: Icon, title, body }) => (
            <article key={title} className={styles.role}>
              <Icon size={22} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.ctaOrb} aria-hidden="true" />
        <h2>Let the music be the hard part.</h2>
        <Link href="/sign-up" className={styles.ctaPrimary}>
          Create your team <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>

      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Graceful</span>
        <span>Scheduling, setlists, and music coordination for worship teams.</span>
      </footer>
    </main>
  );
}
