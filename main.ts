// DealBoard — handover program for the make.fun black-friday-deal-finder-01 entry.
// The site is the static app/ folder beside this file (no build step, no network loads; its deals
// live in app/data.js). This program copies app/ and screenshots/ into the output directory and
// writes dossier.json with the vendored make.fun frontend library, byte for byte as the gate
// rebuilds it. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// Summarise the hand-in so a local run shows the entry's shape at a glance.
const appFiles = readdirSync(join(out, 'app'));
const shots = existsSync(join(out, 'screenshots')) ? readdirSync(join(out, 'screenshots')) : [];
const dossierBytes = statSync(join(out, 'dossier.json')).size;
console.log(`DealBoard handed in: dossier.json ${dossierBytes} bytes, ${appFiles.length} app files, ${shots.length} screenshots -> ${out}`);
