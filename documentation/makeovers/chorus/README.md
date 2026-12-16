# Makeover 5 — Chorus

**Branch:** `claude/makeover-5-chorus` · **Mood:** calm, spatial, effortless, a modern "command center".

Soft cool surfaces and large 28px-radius bento panels with layered soft
shadows instead of borders. Blue is for action, yellow for warmth, both used
sparingly. Navigation is a **floating dock** on every screen size, and a
**⌘K command palette** jumps anywhere. Type is **Outfit** for display and
**Geist** for UI.

## What changed

| Area | Treatment |
| --- | --- |
| Tokens | `app/globals.css`: soft layered shadows, big radii, soft filled form fields, `--dock-space` so floating UI clears the dock. |
| Shell | A quiet top bar (brand + "Jump to… ⌘K") and a frosted **floating dock** (Dashboard, Conflicts, Inbox, Library, Profile) with a lifted tile and a warm dot for the current page, on desktop and phones alike. |
| ⌘K palette | `components/layout/CommandPalette.tsx` (**cmdk**): opens with ⌘K / Ctrl+K, `/` or the trigger; jumps to any page and lists the six most recent service weeks from `GET /api/service-weeks` (pages-only if that list isn't readable). Covered by `tests/unit/app/command-palette.test.tsx`. |
| Landing | A live 2D-canvas **sunrise equalizer** (blue audio bars fanned around a rising sun; pauses offscreen, still for reduced motion), **Lenis** smooth scroll, fade-up reveals, a faithful sketch of the app, a feature bento, a "Press ⌘K" showcase. |
| Screens | Inner rows become soft inset tiles, the dashboard gets a wide warm lead tile, and the publish bar / chat button / install prompt float above the dock. |

## Libraries

- `cmdk`: command palette.
- `lenis`: landing smooth scroll.
- `lucide-react`: icons.

## Screens

| | |
| --- | --- |
| ![Landing](landing-desktop.jpg) | ![Landing (full)](landing-desktop-full.jpg) |
| ![Dashboard](dashboard-desktop.jpg) | ![⌘K palette](palette-desktop.jpg) |
| ![Week view](week-desktop.jpg) | ![Setlist builder](setlist-desktop.jpg) |
| ![Member week](member-week-desktop.jpg) | ![Week (mobile)](week-mobile.jpg) |
