# Makeover 2 — Nocturne

**Branch:** `claude/makeover-2-nocturne` · **Mood:** evening service, stage lights down, calm and luminous.

A dark-first take: midnight navy under a fixed aurora, frosted-glass panels,
and yellow used as *light*: glows on the active nav item, unread counts, the
publish action and the hero sun. Type is Sora for display and Manrope for UI.

## What changed

| Area | Treatment |
| --- | --- |
| Tokens | `app/globals.css`: dark token set with translucent glass surfaces, `--glass-blur`, glow shadows, dark-aware status colours, `color-scheme: dark`. |
| Shell | Slim frosted **icon rail** (stacked icon + label, glowing active state, pulsing sun); a floating glass dock on phones. The bell takes a visible `label` prop ("Inbox"). |
| Landing | **React Three Fiber** scene: a warm sun inside a refractive glass halo (`MeshTransmissionMaterial`) with floating glass orbs, lit only by in-scene `Lightformer`s (no CDN fetch, CSP-safe). Follows the pointer, stops offscreen, still for reduced motion, CSS sun fallback while loading. Then a glass bento with live-looking previews, role cards and a glowing CTA. |
| Screens | Same structure as the other makeovers, rendered as blurred glass panels; the setlist publish bar is a glass pill with a yellow glow. |
| Auth | Clerk form floats on glass beside a sun. |

## Libraries

- `@react-three/fiber`, `@react-three/drei`, `three`: landing hero only, loaded client-side with `next/dynamic` (`ssr: false`).
- `lucide-react`: icons.

## Screens

| | |
| --- | --- |
| ![Landing](landing-desktop-full.jpg) | ![Dashboard](dashboard-desktop.jpg) |
| ![Week view](week-desktop.jpg) | ![Setlist builder](setlist-desktop.jpg) |
| ![Member week](member-week-desktop.jpg) | ![Notifications](notifications-desktop.jpg) |
| ![Week (mobile)](week-mobile.jpg) | ![Invite (mobile)](invite-public-mobile.jpg) |
