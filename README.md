[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?ref=w8dfntsk)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/lucaslml0/makefun-best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?ref=w8dfntsk)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/lucaslml0/makefun-best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?ref=w8dfntsk)

# The Twin Conservatories

Restore three paired paintings — a glasshouse at dawn, a harbor market, an observatory library — by spotting every difference between the ORIGINAL and its TWIN before the clock runs out: 8, 10 and 12 hand-designed differences, combo scoring, quadrant hints and a found log that names each change.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 and pick a set. No build step, no network requests: `game/index.html` is plain canvas and ES modules, and every sound is synthesised with WebAudio.

## How to play

- **Click either picture** on a difference — a ring marker lands on **both** panels, the big **REMAINING** counter drops, and the **FOUND LOG** names what changed ("The red lantern turned blue").
- **Arrow keys** move the crosshair (mirrored on the other panel), **Tab** switches panel, **Enter/Space** marks. **H** hint, **P** pause, **R** restart, **1/2/3** pick set, **M** mute.
- Quick successive finds build a **combo multiplier**; a wrong click flashes a red X, costs **5 seconds** and breaks the combo.
- **3 hints per set**: a glowing quarter of both pictures, at a cost of points and time.
- Find them all for a star rating and time bonus; run out of clock and the set tells you how many are still hiding.

Screenshots are staged deterministically with `?shot=play|start|harbor|end&seed=1` (see `shots.json`); `?shot=observatory` stages set 3 mid-hunt.

## Structure

`game/src/` splits the game by job: `config.js` (layout, sets, tuning), `rng.js` (seeded scatter), `paint.js` (storybook primitives), `differences.js` (the 30 designed differences), `scenes-glasshouse.js` / `scenes-harbor.js` / `scenes-observatory.js` (one painter per scene; a twin flag toggles its differences so both panels stay near-identical), `hunt.js` (marking, combo, hints, win/lose), `hud.js` (remaining counter, pips, timer, log), `render.js` (framed panels, markers, screens), `input.js`, `audio.js` (synthesised chimes), `game.js` (orchestration + staged `?shot=` scenes), `main.js` (bootstrap).

---

Built for [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?ref=w8dfntsk).
