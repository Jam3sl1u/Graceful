# Makeover 3 — Hymnal

**Branch:** `claude/makeover-3-hymnal` · **Mood:** a beautifully typeset order of service.

Editorial and print-inspired. Paper-white canvas, navy ink, and yellow used
the way a highlighter is used on paper: on the current nav section, pending
states, the first song, and the line that matters. Structure comes from
rules (hairlines, ink card-tops, double rules), not shadows. Type is
**Instrument Serif** for headlines, **Instrument Sans** for UI, and
**JetBrains Mono** for keys, dates and counts.

## What changed

| Area | Treatment |
| --- | --- |
| Tokens | `app/globals.css`: print token set, small-caps `h2` running heads, underlined form fields that highlight yellow on focus, no shadows. |
| Shell | A **newspaper masthead** (serif wordmark over a ruled small-caps nav row, closed by a double rule). The active section gets a skewed highlighter stroke; on phones the row scrolls sideways (no bottom bar). |
| Landing | **GSAP + ScrollTrigger**: a music staff draws itself and notes drop onto it as the headline rises; "A week with Graceful" **pins and scrolls sideways** Monday→Sunday, one feature per day; "The order of service" is a contents page with dotted leaders; a highlighter sweeps the closing line. `gsap.matchMedia` disables motion for reduced-motion users and unpins on phones. |
| Screens | Ink-ruled card tops, serif titles with italic dates, mono keys, outlined avatars and set numbers, a centred member-week masthead with a small sun, highlighter unread marks. |
| Primitives | Solid-ink / hairline buttons, outlined small-caps badges, a ruled modal sheet with a yellow offset shadow. |

## Libraries

- `gsap`, `@gsap/react`: landing animation (client component, `useGSAP` scoped cleanup).
- `lucide-react`: icons.

## Screens

| | |
| --- | --- |
| ![Landing hero](landing-desktop.jpg) | ![A week with Graceful (pinned)](landing-desktop-s2.jpg) |
| ![Order of service](landing-desktop-s4.jpg) | ![Dashboard](dashboard-desktop.jpg) |
| ![Week view](week-desktop.jpg) | ![Setlist builder](setlist-desktop.jpg) |
| ![Member week](member-week-desktop.jpg) | ![Notifications](notifications-desktop.jpg) |
| ![Week (mobile)](week-mobile.jpg) | ![Invite (mobile)](invite-public-mobile.jpg) |
