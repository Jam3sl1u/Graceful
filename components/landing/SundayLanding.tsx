"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, motion, MotionConfig, useInView, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowRight, BellRing, CalendarCheck, ListMusic, MessageSquareText, Music2, TriangleAlert } from "lucide-react";
import styles from "@/app/(marketing)/landing.module.css";

// Playful, Motion-driven landing for "Sunday Best". MotionConfig
// reducedMotion="user" turns transforms off for reduced-motion users;
// everything still renders in its final place.

const HEADLINE = ["Sunday's", "sorted.", "Your", "team's", "in", "tune."];

const STICKERS: Array<{ text: string; tone: string; x: string; y: string; r: number }> = [
  { text: "✓ Maria accepted", tone: "mint", x: "6%", y: "10%", r: -6 },
  { text: "Key of G", tone: "blue", x: "58%", y: "6%", r: 5 },
  { text: "Sound check · 8:00 AM", tone: "white", x: "12%", y: "38%", r: -2 },
  { text: "3 of 4 confirmed", tone: "yellow", x: "4%", y: "62%", r: 4 },
  { text: "Setlist published 🎶", tone: "blue", x: "48%", y: "56%", r: -4 },
  { text: "⚠ Conflict caught", tone: "coral", x: "60%", y: "26%", r: 7 },
];

const SONGS = [
  "Joy to the World",
  "Way Maker",
  "Goodness of God",
  "Build My Life",
  "O Come All Ye Faithful",
  "King of Kings",
  "Firm Foundation",
  "Gratitude",
];

const FEATURES = [
  { icon: MessageSquareText, title: "Reply by text", body: "Members accept or decline from SMS or email — no login, no app to install.", tone: "yellow" },
  { icon: CalendarCheck, title: "Who's free?", body: "A 7-day availability grid sits right beside the roster you're building.", tone: "white" },
  { icon: ListMusic, title: "Setlists that sing", body: "Drag songs into order, set keys and notes, publish to everyone who said yes.", tone: "blue" },
  { icon: TriangleAlert, title: "No surprises", body: "If someone's availability changes after a yes, you hear about it first.", tone: "white" },
  { icon: BellRing, title: "Their channel", body: "SMS, email or in-app — every member picks how Graceful reaches them.", tone: "white" },
  { icon: Music2, title: "Synced up", body: "Rehearsals and services land in Google Calendar, or export to iCal.", tone: "yellow" },
];

const STATS: Array<{ value: number; suffix: string; label: string }> = [
  { value: 7, suffix: "", label: "days of availability at a glance" },
  { value: 1, suffix: " tap", label: "to accept an invitation" },
  { value: 4, suffix: "", label: "roles: admin, leader, member, guest" },
  { value: 3, suffix: "", label: "ways to be reminded" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [n, setN] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

function TiltCard({ children, className }: { children: React.ReactNode; className: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 260, damping: 18 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 260, damping: 18 });

  return (
    <motion.article
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ type: "spring", stiffness: 140, damping: 16 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.article>
  );
}

export function SundayLanding() {
  const board = useRef<HTMLDivElement>(null);

  return (
    <MotionConfig reducedMotion="user">
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <motion.p
              className={styles.eyebrow}
              initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: -3 }}
              transition={{ type: "spring", stiffness: 300, damping: 14 }}
            >
              🎹 for worship teams
            </motion.p>
            <h1 className={styles.heroTitle}>
              {HEADLINE.map((word, i) => (
                <motion.span
                  key={`${word}-${i}`}
                  className={i === 1 ? styles.wordHi : i >= 2 ? styles.wordBlue : undefined}
                  initial={{ opacity: 0, y: 60, rotate: i % 2 ? 6 : -6 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 220, damping: 15, delay: 0.08 * i }}
                >
                  {word}{" "}
                </motion.span>
              )).flatMap((el, i) => (i === 1 ? [el, <br key="br" />] : [el]))}
            </h1>
            <motion.p
              className={styles.heroLead}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              Invites, availability, setlists and reminders for the people who lead worship — so Sunday
              morning is about the music, not the scramble.
            </motion.p>
            <motion.div
              className={styles.heroActions}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
            >
              <Link href="/sign-up" className={styles.ctaPrimary}>
                Get started <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/sign-in" className={styles.ctaSecondary}>
                Sign in
              </Link>
            </motion.div>
          </div>

          <div className={styles.board} ref={board}>
            <span className={styles.boardHint} aria-hidden="true">
              drag the stickers ↘
            </span>
            {STICKERS.map((s, i) => (
              <motion.div
                key={s.text}
                className={`${styles.sticker} ${styles[s.tone]}`}
                style={{ left: s.x, top: s.y }}
                drag
                dragConstraints={board}
                dragElastic={0.2}
                initial={{ opacity: 0, scale: 0.3, rotate: s.r * 3 }}
                animate={{ opacity: 1, scale: 1, rotate: s.r }}
                whileHover={{ scale: 1.08, rotate: 0 }}
                whileDrag={{ scale: 1.12, rotate: 0, zIndex: 5, cursor: "grabbing" }}
                transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.5 + i * 0.08 }}
                aria-hidden="true"
              >
                {s.text}
              </motion.div>
            ))}
          </div>
        </section>

        <div className={styles.marquee} aria-hidden="true">
          <motion.div
            className={styles.marqueeTrack}
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 28, ease: "linear", repeat: Infinity }}
          >
            {[...SONGS, ...SONGS].map((song, i) => (
              <span key={i}>
                {song} <b>✦</b>
              </span>
            ))}
          </motion.div>
        </div>

        <section id="features" className={styles.section}>
          <h2 className={styles.sectionTitle}>
            Everything your team needs. <span>Nothing it doesn&apos;t.</span>
          </h2>
          <div className={styles.features}>
            {FEATURES.map(({ icon: Icon, title, body, tone }) => (
              <TiltCard key={title} className={`${styles.feature} ${styles[tone]}`}>
                <span className={styles.featureIcon}>
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{body}</p>
              </TiltCard>
            ))}
          </div>
        </section>

        <section id="how" className={styles.stats}>
          {STATS.map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statNum}>
                <Counter value={s.value} suffix={s.suffix} />
              </span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </section>

        <section className={styles.cta}>
          <motion.span
            className={styles.ctaSun}
            aria-hidden="true"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <h2>Ready when Sunday is.</h2>
          <p>Set up your church group in minutes and invite your team today.</p>
          <Link href="/sign-up" className={styles.ctaPrimaryAlt}>
            Create your team <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>

        <footer className={styles.footer}>
          <span>© {new Date().getFullYear()} Graceful</span>
          <span>Scheduling, setlists, and music coordination for worship teams.</span>
        </footer>
      </main>
    </MotionConfig>
  );
}
