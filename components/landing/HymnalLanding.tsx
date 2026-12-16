"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import styles from "@/app/(marketing)/landing.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Notes that land on the hero staff: [x position %, staff step (0 = bottom
// line, 8 = top line; each step is half a line gap), filled?]. Loosely the
// descending opening of "Joy to the World".
const NOTES: Array<[number, number, boolean]> = [
  [14, 8, true],
  [22, 7, true],
  [29, 6, true],
  [35, 5, false],
  [46, 4, true],
  [53, 3, true],
  [60, 2, true],
  [67, 1, false],
  [78, 5, true],
  [86, 6, true],
];

const WEEK = [
  { day: "Mon", title: "Open the week", body: "Create Christmas Sunday, add rehearsal and service times." },
  { day: "Tue", title: "Invitations go out", body: "Tap + Invite. Each member gets a text or email with a one-tap reply." },
  { day: "Wed", title: "Replies roll in", body: "Confirmed, pending, declined — the roster fills itself in, beside a 7-day availability grid." },
  { day: "Thu", title: "Rehearsal", body: "Already in everyone's Google Calendar, with a reminder on their channel of choice." },
  { day: "Fri", title: "A conflict, caught", body: "Samuel marks Sunday unavailable. You're told right away, with a path to a replacement." },
  { day: "Sat", title: "Setlist published", body: "Keys, order and notes go out to everyone who said yes. Charts are attached." },
  { day: "Sun", title: "Lead worship", body: "Nobody asks “what key?”. The only thing left to do is the part that matters." },
];

const CONTENTS = [
  ["Set invitations by text and email", "no login needed"],
  ["Team availability grid", "7 days before every service"],
  ["Setlist builder", "keys, notes, drag to reorder"],
  ["Conflict detection", "when a yes becomes a no"],
  ["Notifications", "SMS · email · in-app"],
  ["Calendar sync", "Google Calendar & iCal"],
  ["Guest musicians", "one Sunday, one link"],
  ["Admin dashboard", "every week at a glance"],
];

export function HymnalLanding() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          wide: "(min-width: 761px)",
        },
        (ctx) => {
          const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean };
          if (!motion) return;

          // Hero: the staff draws, the headline rises, notes drop on.
          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
          tl.from("[data-staff-line]", {
            strokeDashoffset: 1200,
            duration: 1.4,
            stagger: 0.08,
            ease: "power2.inOut",
          })
            .from("[data-hero-line]", { yPercent: 110, duration: 0.9, stagger: 0.12 }, 0.2)
            .from("[data-note]", { y: -40, opacity: 0, duration: 0.5, stagger: 0.07, ease: "back.out(2)" }, 0.9)
            .from("[data-hero-fade]", { opacity: 0, y: 16, duration: 0.7, stagger: 0.1 }, 0.9);

          // A week with Graceful: pin and scroll sideways on wide screens.
          if (wide) {
            const track = root.current?.querySelector<HTMLElement>("[data-week-track]");
            if (track) {
              gsap.to(track, {
                x: () => -(track.scrollWidth - window.innerWidth + 48),
                ease: "none",
                scrollTrigger: {
                  trigger: "[data-week]",
                  start: "top top",
                  end: () => `+=${track.scrollWidth - window.innerWidth}`,
                  pin: true,
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                },
              });
            }
          }

          // Contents rows ink in as they enter.
          gsap.utils.toArray<HTMLElement>("[data-toc-row]").forEach((row) => {
            gsap.from(row, {
              opacity: 0,
              x: -24,
              duration: 0.6,
              scrollTrigger: { trigger: row, start: "top 88%" },
            });
          });

          // Highlighter sweep across the closing line.
          gsap.fromTo(
            "[data-highlight]",
            { backgroundSize: "0% 100%" },
            {
              backgroundSize: "100% 100%",
              duration: 1,
              ease: "power2.inOut",
              scrollTrigger: { trigger: "[data-highlight]", start: "top 80%" },
            },
          );
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.issue} data-hero-fade>
          <span>Vol. I</span>
          <span>Scheduling · Setlists · Availability</span>
          <span>For worship teams</span>
        </p>

        <h1 className={styles.heroTitle}>
          <span className={styles.lineMask}>
            <span data-hero-line>Make a joyful noise.</span>
          </span>
          <span className={styles.lineMask}>
            <em data-hero-line>We&apos;ll keep the schedule.</em>
          </span>
        </h1>

        <svg className={styles.staff} viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={i}
              data-staff-line
              x1="0"
              x2="1000"
              y1={20 + i * 20}
              y2={20 + i * 20}
              strokeDasharray="1200"
              strokeDashoffset="0"
            />
          ))}
        </svg>
        <div className={styles.notes} aria-hidden="true">
          {NOTES.map(([x, step, filled], i) => (
            <span
              key={i}
              data-note
              className={`${styles.note} ${filled ? styles.noteFilled : ""} ${i % 4 === 1 ? styles.noteGold : ""}`}
              style={{ left: `${x}%`, bottom: `${((20 + step * 10) / 120) * 100}%` }}
            />
          ))}
        </div>

        <div className={styles.heroFoot}>
          <p className={styles.heroLead} data-hero-fade>
            Graceful gathers your rosters, setlists, availability and reminders into one calm,
            well-ordered place — so the week before Sunday reads like a plan, not a group chat.
          </p>
          <div className={styles.heroActions} data-hero-fade>
            <Link href="/sign-up" className={styles.ctaPrimary}>
              Begin <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/sign-in" className={styles.ctaLink}>
              Sign in
            </Link>
          </div>
        </div>
      </section>

      <section id="how" className={styles.week} data-week>
        <header className={styles.weekHead}>
          <h2>A week with Graceful</h2>
          <p className={styles.weekKicker}>
            <em>Monday to Sunday,</em> in seven short verses.
          </p>
        </header>
        <ol className={styles.weekTrack} data-week-track>
          {WEEK.map((d, i) => (
            <li key={d.day} className={`${styles.day} ${i === WEEK.length - 1 ? styles.daySunday : ""}`}>
              <span className={styles.dayName}>{d.day}</span>
              <h3>{d.title}</h3>
              <p>{d.body}</p>
              <span className={styles.dayNum}>{String(i + 1).padStart(2, "0")}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="features" className={styles.toc}>
        <h2>The order of service</h2>
        <ol className={styles.tocList}>
          {CONTENTS.map(([title, note], i) => (
            <li key={title} data-toc-row>
              <span className={styles.tocTitle}>{title}</span>
              <span className={styles.tocDots} aria-hidden="true" />
              <span className={styles.tocNote}>{note}</span>
              <span className={styles.tocNum}>{i + 1}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.cta}>
        <p className={styles.ctaLine}>
          Let the music be the hard part. <span data-highlight>We&apos;ll do the rest.</span>
        </p>
        <Link href="/sign-up" className={styles.ctaPrimary}>
          Create your team <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>

      <footer className={styles.footer}>
        <span>Graceful</span>
        <span>
          <em>Scheduling, setlists, and music coordination for worship teams.</em>
        </span>
      </footer>
    </div>
  );
}
