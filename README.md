# Button & Broom — Curling

[![make.fun](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/c/best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/0xsolsepatu/curling-jan1/rank.svg)](https://make.fun/c/best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/0xsolsepatu/curling-jan1/reward.svg)](https://make.fun/c/best-curling-game-20261228-2125)

An original top-down curling game for the browser, built for the
[make.fun best curling game competition](https://make.fun/c/best-curling-game-20261228-2125).

You throw **CRIMSON** against the computer's **AZURE** over four ends, six
stones a side per end. The sheet is seen from above: hack, hog line, guards,
the house and the button. Stones curl as they slow, collide like granite,
and the hammer (last stone) passes to whichever side did not score.

## How to play

- **Mouse** aims; hold to charge the weight, release to deliver.
- **Arrow keys** aim and set weight, **Enter** delivers — full keyboard play.
- **Q / E** or the mouse wheel chooses the curl direction.
- **Hold mouse / Shift / S** while your stone slides to **sweep**: the brush
  melts a glossy trail that carries the stone farther and straighter.
- A stone that stops short of the hog line untouched is hogged and removed.
- Closest stone to the button scores; every stone nearer than the
  opponent's best counts. **M** mutes the synthesized sound.

Draws, guards and takeouts all matter: Azure guards its shot rock, draws to
the button, and calls the takeout when you sit counting.

## Running it

The game is one static file with no network requests and no build step:

- Open `game/index.html` in desktop Chrome, or serve `game/` with any
  static HTTP server.
- `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` writes the
  competition hand-in (`game/`, `screenshots/`, `dossier.json`) to `out/`.
- Add `?test=1` to the page URL to run the built-in physics/scoring
  self-test; add `?shot=cover|aim|takeout|end` for the staged scenes the
  screenshots were taken from.

## Layout

- `game/index.html` — the whole game: canvas rink, physics, AI, WebAudio
  sound (all synthesized, no audio files).
- `main.ts` — the hand-in program; copies `game/` and `screenshots/` to
  the output directory and builds `dossier.json`.
- `vendor/makefun-game.ts` — the competition kit's dossier library, unchanged.
- `screenshots/` — real renders of the game, cover first.
- `LICENSE` — MIT.
