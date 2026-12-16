# Makeover 4 — Sunday Best

**Branch:** `claude/makeover-4-sunday-best` · **Mood:** joyful, bold, a little bit fun.

Playful neo-brutalism. Electric blue and sunshine yellow with navy-ink
outlines, hard offset shadows, chunky rounded shapes and springy motion,
on a dotted "paper" backdrop. Buttons lift on hover and press flat when
clicked. Type is **Bricolage Grotesque** for display and **DM Sans** for UI.

## What changed

| Area | Treatment |
| --- | --- |
| Tokens | `app/globals.css`: `--stroke` outlines, `--shadow*` as hard offsets, springy `--ease`, bold status chips (mint / yellow / coral). |
| Shell | An outlined, shadowed **top bar** with pill nav and a yellow active pill; an outlined **bottom bar** on phones. Coral unread count. |
| Landing | **Motion** (framer-motion): headline springs in word by word with a hand-drawn underline; a **draggable sticker board** (accepted, key of G, sound check, conflict, setlist published); a tilted song-title **marquee**; feature cards that spring in and **tilt toward the pointer**; stat **counters** that count up in view. `MotionConfig reducedMotion="user"`. |
| Screens | Ink-outlined cards with offset shadows, ink-ringed section dots, dashboard tiles alternating white / yellow / blue that tilt on hover, a striped invitation edge on a yellow page, a yellow-shadowed publish bar. |
| Primitives | Pill buttons with lift/press, outlined chip badges, a modal that pops over a blue wash. |

## Libraries

- `motion`: landing interactions and animation.
- `lucide-react`: icons.

## Screens

| | |
| --- | --- |
| ![Landing](landing-desktop.jpg) | ![Landing (full)](landing-desktop-full.jpg) |
| ![Dashboard](dashboard-desktop.jpg) | ![Week view](week-desktop.jpg) |
| ![Setlist builder](setlist-desktop.jpg) | ![Conflict](conflict-desktop.jpg) |
| ![Member week (mobile)](member-week-mobile.jpg) | ![Invite (mobile)](invite-public-mobile.jpg) |
