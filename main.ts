// FLOODLIGHT FIVE — entry program (Node 22, standard library only).
// The playable game is game/index.html: one static file a desktop browser
// opens offline, no library and no network request. This program hands
// the entry in: it copies game/ and screenshots/ beside this file into
// the output directory and writes dossier.json there with the vendored
// make.fun library, under the same caps the scorer applies.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Then open game/index.html in a browser to play.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log('FLOODLIGHT FIVE: game/, screenshots/ and dossier.json written to ' + out);
