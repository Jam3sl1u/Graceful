import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  CalendarCheck,
  CalendarDays,
  ListMusic,
  MessageSquareText,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import { WaveField } from "@/components/landing/WaveField";
import styles from "./landing.module.css";

const FEATURES = [
  {
    icon: MessageSquareText,
    title: "Invites people actually answer",
    body: "Send a set invitation and your team accepts or declines straight from a text or email — no login, no app download.",
  },
  {
    icon: CalendarDays,
    title: "Availability at a glance",
    body: "A seven-day heatmap of who's free before every service, right next to the roster you're building.",
  },
  {
    icon: ListMusic,
    title: "Setlists with the right keys",
    body: "Search your song catalog, drag to reorder, set per-song key overrides and notes, then publish to the confirmed team.",
  },
  {
    icon: TriangleAlert,
    title: "Conflicts caught early",
    body: "When someone's availability changes after they've said yes, Graceful flags it so you can find a replacement in time.",
  },
  {
    icon: BellRing,
    title: "Reminders on their channel",
    body: "SMS, email, or in-app — each member picks how they hear about invitations, rehearsals, and released setlists.",
  },
  {
    icon: CalendarCheck,
    title: "Lives in their calendar",
    body: "Rehearsals, sound checks, and services sync to Google Calendar, with an iCal export for everyone else.",
  },
];

const STEPS = [
  { n: "01", title: "Open a service week", body: "Title it, date it, add rehearsal and service times." },
  { n: "02", title: "Invite your team", body: "Tap + Invite on open roster slots. Guests get a link." },
  { n: "03", title: "Publish the setlist", body: "Keys and notes go out to everyone who said yes." },
];

const ROSTER = [
  { initials: "GK", name: "Grace Kim", role: "Keys · Lead", status: "Confirmed", tone: "ok" },
  { initials: "DO", name: "Daniel Okafor", role: "Acoustic", status: "Confirmed", tone: "ok" },
  { initials: "MS", name: "Maria Santos", role: "Vocals", status: "Pending", tone: "wait" },
  { initials: "SR", name: "Samuel Reyes", role: "Bass", status: "Conflict", tone: "bad" },
];

export default function MarketingPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <WaveField className={styles.heroCanvas} />
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              Built for worship teams
            </p>
            <h1 className={styles.heroTitle}>
              Plan Sunday in minutes, <span className={styles.highlight}>not midweek group texts.</span>
            </h1>
            <p className={styles.heroLead}>
              Graceful brings scheduling, setlists, and team availability into one calm place — so your
              team can spend the week preparing to lead, not chasing replies.
            </p>
            <div className={styles.heroActions}>
              <Link href="/sign-up" className={styles.ctaPrimary}>
                Get started free <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/sign-in" className={styles.ctaGhost}>
                Sign in
              </Link>
            </div>
            <p className={styles.heroNote}>
              <ShieldCheck size={16} aria-hidden="true" /> Members respond from their phone — no account
              needed.
            </p>
          </div>

          <div className={styles.mock} aria-hidden="true">
            <div className={styles.mockHeader}>
              <div>
                <p className={styles.mockKicker}>Sun, Dec 20</p>
                <p className={styles.mockTitle}>Christmas Sunday</p>
              </div>
              <span className={styles.mockPill}>3 of 4 set</span>
            </div>
            <ul className={styles.mockRoster}>
              {ROSTER.map((m) => (
                <li key={m.name}>
                  <span className={styles.mockAvatar}>{m.initials}</span>
                  <span className={styles.mockName}>
                    {m.name}
                    <small>{m.role}</small>
                  </span>
                  <span className={`${styles.mockStatus} ${styles[m.tone]}`}>{m.status}</span>
                </li>
              ))}
            </ul>
            <div className={styles.mockSetlist}>
              <span>Setlist</span>
              <ol>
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
            <div className={styles.mockToast}>
              <BellRing size={16} aria-hidden="true" />
              Maria accepted via SMS
            </div>
          </div>
        </div>
      </section>

      <section id="features" className={styles.section}>
        <p className={styles.sectionKicker}>Everything in one place</p>
        <h2 className={styles.sectionTitle}>The whole week of worship, organized.</h2>
        <div className={styles.featureGrid}>
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <article key={title} className={styles.feature}>
              <span className={styles.featureIcon}>
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how" className={`${styles.section} ${styles.steps}`}>
        <p className={styles.sectionKicker}>How it works</p>
        <h2 className={styles.sectionTitle}>Three steps to a ready team.</h2>
        <ol className={styles.stepList}>
          {STEPS.map((s) => (
            <li key={s.n}>
              <span className={styles.stepNum}>{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.cta}>
        <h2>Your next Sunday, sorted.</h2>
        <p>Set up your church group in a few minutes and invite your team today.</p>
        <Link href="/sign-up" className={styles.ctaDark}>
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
