---
title: Current Progress
tags: [roboteam-web, progress]
updated: 2026-11-26
last_device: "COCONUT (windows)"
---

# 📍 Current Progress: continue from here

Back to [[00 Index]] · History: [[Session Log]]

> [!important] For Claude on any device
> Read this **first**. At the end of each session, **overwrite** it (history goes in [[Session Log]]).

## Latest (2026-11-26)
**The front page is a merge of this site and roboteam-ten.vercel.app.** Not committed yet.

Top to bottom: `RoverHero` (night scene, Cydonia drives, three facts draw in on scroll) →
`MeetCydonia` (pick a subteam, its part lights up, link to `/team/<slug>`) → Statement → Stats
(on a purple field) → About (now with the real Cydonia photo) → Competitions → the older sections.

- Words: `data/hero.js`, `data/cydonia.js`. The hero's "{members}" comes from the stats content.
- Drawing: `components/CydoniaDrawing/cydoniaDrawing.js` (four wheels), used by both sections.
- Motion: `sections/RoverHero/HeroDirector.js`. Pinned only above 900px with motion allowed.
- Colours: `styles/tokens.css` now holds the Vercel palette, for every page in both themes.
- Photos copied from the Vercel site: `public/images/cydonia/` (crew + gripper; the gripper one is not used yet).
- ScrollStory and the rover pet are **not on the front page** any more; code kept (see [[Decisions]]).
- Design checks (taste-skill) live in `.taste-skill/` (gitignored).
- **Alumni, Partners and Join are now the Vercel designs too.** Six alumni (photos in
  `public/images/alumni/`, from the old Vue project), 19 partners with logos in
  `public/images/partners/` and websites, a `size: 'Main'` field for the big top row.
  Join is a waiting-list form that opens a mail to the contact address (`data/waitingList.js`);
  the clip is `public/media/curiosity-wheels.webm` (NASA, public domain, credited in the footer).
- ⚠️ A laptop whose `server/storage/` already holds saved alumni or partners keeps its saved
  list: the new defaults only show where nothing was saved yet. Re-enter them in the admin there,
  or delete those two stored files so the defaults come back.

## Waiting on Ethan
- Is dropping the planet story + rover pet OK, or should one of them come back (e.g. the pet on the new hero)?
- The Vercel site's facts ("Every wheel has its own motor", "The arm closes with four jaws", the subteam lines) were taken as they are. Confirm with the team.
- The waiting list says "Applications are closed right now", but `/join` still lists open positions (Geologist, Secretary, …). One of the two is out of date.
- The waiting-list form only opens a mail; the /join page's waiting lists are Google Forms. Pick one route?
- Older sections (Team, Events, Contact) still have mono labels, 01–09 numbers on the subteam cards and outlined cards.

## Still open from before
- Google login: Ethan's real login test; the other laptop needs the GOOGLE_ values.
- Planet outline gap (only matters if ScrollStory comes back).
- Next big items: history/restore panel, team access page, partner logos, deployment (see [[Session Log]]).

## Traps worth knowing first
- The hero slides under the navbar with `margin-top: -64px`; the navbar is see-through only on `/` at `scrollY < 40`. If the navbar height changes, change both.
- Scene markup is set with `dangerouslySetInnerHTML` and then moved by `HeroDirector` directly (attributes, not React state), so the scroll loop never re-renders React.
- An `<img>` with `width`/`height` attributes ignores CSS `aspect-ratio` unless the CSS also says `height: auto`.
- Vite's proxy rewrites the Host header to 3000 unless `changeOrigin: false`. The `/auth` proxy in
  `vite.config.js` has it off, so the Google login returns to 5173.
- The admin shares the site's `global.css`, where every `<section>` has 120px of padding. Any
  `<section>` inside the admin needs `padding: 0`.
- A grid item will not shrink below its content without `min-width: 0`.
- Never declare a React component inside another component's body (focus loss while typing).
- `src/data/*.js` stays the built-in content: the fallback when the content server is unreachable.
  A new editable type needs its default in `shared/contentDefaults.js`.
- The error shape on the wire is flat: `{ index, field, message }`, nested fields as `steps[1].title`.

## ⚠️ Two things to do before this goes on a real domain
1. **`AUTH_MODE=google`** on the office machine.
2. **Back up `server/storage/`**: content, history, uploads and the access list are not in git.
