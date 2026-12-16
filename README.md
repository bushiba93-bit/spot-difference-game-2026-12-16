# spot-difference-game-2026-12-16

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/bushiba93-bit/spot-difference-game-2026-12-16/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/bushiba93-bit/spot-difference-game-2026-12-16/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Double Take — two pictures, one is lying. Six hand-painted scenes (an alpine lake, a café terrace, an autumn park, a night train, a botanical greenhouse and a balloon festival) each appear as near-identical twins; spot 5 to 10 differences per scene before the clock runs out. Found differences ring green on both pictures with a check mark, the counter tracks how many remain, chained finds build a combo bonus, a wrong click costs 5 seconds, and three hints per scene will ring one hiding difference for 150 points. Clear a scene for a star rating and a time bonus, clear all six for a final grade. Each scene tints the frame around the twins to match its light — café cream, greenhouse green, balloon sky, and a starry navy only for the night train. Every scene is drawn in code on canvas — no image or audio assets — finished with a print-like vignette and paper grain, and the sound effects are synthesized live with WebAudio.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — no build step, no network requests, just static files under `game/`.

## How to play

- **Spot** — click or tap a difference on either picture; both twins get a green ring.
- **Counter** — the pill at the top shows found checks, question marks still hiding, and how many are left.
- **Combo** — chain finds within 8 seconds for growing bonus points.
- **Hint** — the Hint button (or **H**) rings one unfound difference, −150 points, 3 per scene.
- **Keyboard** — arrow keys move the ring cursor, **Tab** switches picture, **Enter** guesses, **Shift** moves faster.
- **P** pause (the pictures hide while paused — no studying on a stopped clock) · **R** restart scene · **M** mute. Pick any scene from the title screen.
- A wrong click costs 5 seconds; finishing with no misses and no hints earns a +300 perfect-clear bonus.

---

<sub>Entered on [make.fun](https://make.fun/?ref=fn4vhq0c&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
