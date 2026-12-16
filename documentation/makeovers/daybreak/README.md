# Makeover 1 — Daybreak

**Branch:** `claude/makeover-1-daybreak` · **Mood:** crisp, airy, optimistic SaaS.

White surfaces and deep-blue ink, with sunrise yellow saved for the moments
that matter: the active nav marker, unread counts, the first song in a set,
and calls to action. Type is Plus Jakarta Sans for display and Inter for UI.

## What changed

| Area | Treatment |
| --- | --- |
| Tokens | `app/globals.css` — full semantic token set (surfaces, ink, brand, status, radius, shadow, type). Every screen reads only tokens. |
| Shell | Frosted sidebar with grouped nav (Dashboard, Conflicts, Notifications, Library, Profile); becomes a floating bottom tab bar under 900px. One `<nav>`, bell mounted once. |
| Landing | three.js shader "sound field" hero (blue→yellow points, reacts to the pointer, pauses offscreen, static under reduced motion), live-looking product card, feature grid, steps, sunrise CTA. |
| Week view | 2-up card grid, compact roster slots, sticky 7-day availability heatmap (solid = free, hatched = unavailable). |
| Setlist builder | Sticky searchable catalog, numbered rows, key selects, floating dark publish bar. |
| Member week | Sunrise hero card, numbered setlist with key chips, accent-edged event rows, PDF chips. |
| Invite / invitation | Mobile-first card with a gradient top edge, highlighted role, event timeline, large Accept/Decline. |
| Simple pages | Join, guest claim, profile and library share one centred-card style. |

## Libraries

- `three` — landing hero only (client component, no `eval`, passes the nonce CSP).
- `lucide-react` — nav and landing icons.

Markup and class names inside the screens are unchanged, so unit tests and
e2e selectors (`[class*="rosterSlot"]`) keep working.

## Screens

| | |
| --- | --- |
| ![Landing](landing-desktop-full.jpg) | ![Dashboard](dashboard-desktop.jpg) |
| ![Week view](week-desktop.jpg) | ![Setlist builder](setlist-desktop.jpg) |
| ![Notifications](notifications-desktop.jpg) | ![Conflict](conflict-desktop.jpg) |
| ![Member week (mobile)](member-week-mobile.jpg) | ![Invite (mobile)](invite-public-mobile.jpg) |
