// Button & Broom — make.fun hand-in program (Node 22, standard library only).
//
// The entry is the static game under game/ (a single self-contained
// game/index.html: top-down curling against an AI side, no network, no
// build step) plus the screenshots under screenshots/. This program copies
// both into the output directory and writes dossier.json with the vendored
// make.fun library, exactly as the competition requires. Outside the
// grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's own caps, so a local run refuses whatever the scorer would:
// dossier text 160 KiB, at most 4 screenshots of 256 KiB, game/ at most
// 993 entries / 48 MiB with paths of at most 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntry(): void {
  mkdirSync(out, { recursive: true });
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  if (existsSync(join(here, 'screenshots'))) {
    cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
  }
}

function writeDossier(): void {
  try {
    writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  } catch (err) {
    if (!(err instanceof DossierError)) throw err;
    // The grader hides a run's output; a local run is where a refusal
    // (too many screenshots, an oversized file) is meant to be read.
    console.error('main.ts: no dossier.json written: ' + err.message);
    process.exitCode = 1;
  }
}

copyEntry();
writeDossier();
