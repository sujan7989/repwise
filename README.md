# Repwise

**A fitness app friends use together, for people who are just starting.**
Every rep moves you forward.

Round 2 challenge submission — AI Product Development & Agentic AI Internship, SKG Real Estate Developers LLP.

**Live app:** https://repwise-sujan.netlify.app/ — opens in any browser, no login, works on a phone.

---

## What it is

Most fitness apps assume you already have a routine. Repwise assumes you have ten minutes and no idea where to start.

- **One rep a day.** Not a workout plan, not a programme. One small movement, sized to the time you actually have.
- **A shared line.** Your squad of friends pushes one progress line forward together. There is no leaderboard and no individual streak to break.
- **"Not today" is a button.** Saying no is logged, not punished, and tomorrow comes back smaller instead of resetting.
- **The coach shows its reasoning.** Every suggested rep has a "Why this?" that names the rule it came from.

Mobile-first. No login, no install, no account, no network calls after load. Data lives in the browser on the device.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

Requires Node 18+.

## Deploy it

`dist-single/index.html` is the whole app in one file (CSS and JS inlined, no asset folder). Put that file on any static host — Netlify Drop, GitHub Pages, Vercel, a shared folder — and it opens in any browser. It also opens directly from disk by double-clicking it.

`npm run build` writes the normal multi-file build to `dist/` if you prefer that.

## How it works

There is no backend. The app is three ideas in code:

### 1. State (`src/store.js`)

One object in `localStorage` under the key `repwise.v1`:

```
{ onboarded, profile: { name, goal, minutes, level },
  logs:   [{ date, activity, minutes, at }],
  skips:  ['YYYY-MM-DD'],
  cheers: [{ date, friendId }],
  squad:  [{ id, name, initial }] }
```

Dates are local calendar days (`YYYY-MM-DD`), not UTC, so a rep logged at 1am counts for that day. The squad's sample friends are generated deterministically from a friend id plus the date, so the squad looks alive but never flickers between renders.

### 2. The coach (`src/coach.js`)

Five ordered rules. The first one that matches wins, and the rule's `reason` string is what the "Why this?" panel shows.

| # | When | What it gives you |
|---|------|-------------------|
| 1 | No history at all | The exact time you said you have, in the gentlest movement for your goal |
| 2 | 3+ days since the last rep | A shorter re-entry rep (60% of base), because coming back is the hard part |
| 3 | You said "not today" yesterday | 5 minutes smaller, not a reset |
| 4 | You logged yesterday and the day before | 5 minutes bigger, capped at 30 |
| 5 | Anything else | Same time, next movement in the rotation |

The `Plan` screen projects the next days by running the same function against a simulated log, so the plan you see is the plan the code will actually produce.

### 3. Screens (`src/screens/`)

`Onboarding` (four steps) → `Today` (one decision) → `Session` (a plain count-up timer) → `Squad` (the line, friends, cheers) → `Plan` (the week and the rules) → `You` (what it knows, and the delete button).

## File map

```
index.html              shell, viewport, font
src/main.jsx            mounts the app
src/App.jsx             state, tab routing, session overlay, toasts
src/store.js            persistence, date helpers, squad maths, stats
src/coach.js            the five rules, and the week projection
src/data.js             goals, movements, demo squad, copy constants
src/screens/            Onboarding, Today, Session, Squad, Plan, You
src/components/         shared UI (card, avatar, the line) and the tab bar
src/styles.css          design tokens and every layout rule
tools/shots.cjs         screenshot harness used to check the build (dev only)
tools/inline.cjs        builds the single-file app (dev only)
```

About 1,100 lines of JavaScript and JSX, plus 990 lines of CSS. Every screen below is the build in this repo.

![Today screen](docs/screenshots/today.png)
![Squad screen](docs/screenshots/squad.png)

## Design

The tokens are the ones the guide specifies, in `src/styles.css`:

| | |
|---|---|
| Background | `#050706` |
| Glow from the top | `#101A10` |
| Cards | `#0E1410` to `#151F16` |
| Accent | `#B7FF00` |
| Main text | `#F4F7F2` |
| Secondary text | `#A4AEA5` |
| Font | Manrope (free stand-in for Gilroy) |
| Main button | solid lime, `#101800` text, 14px corners, full width |
| Second button | near-transparent dark, thin light border |
| Cards | 18px corners, 1px white at 9% |
| Bottom bar | floating, blurred, selected item in lime |

On a screen wider than 900px the app sits inside a phone frame, so it still looks like a phone on a laptop.

## Limits, honestly

- **The squad is sample data.** There is no server, so friends' reps are generated on the device. Real multi-phone sync needs a backend; that is the next build, not something this prototype pretends to have.
- **The coach is rules, not a language model.** It needs no API key and it never phones home, which is why every suggestion can be explained on screen. A model would be the right tool for turning "did 20 pushups and walked 15 min" into a log entry; the rules would stay as the fallback.
- **One device, one person.** Clearing browser data clears the app. That is the trade for having no accounts.

## Credits

Built with React and Vite. Manrope by Mikhail Sharanda, SIL Open Font License, via Google Fonts. No other libraries, no borrowed templates, no third-party code in the app itself.
