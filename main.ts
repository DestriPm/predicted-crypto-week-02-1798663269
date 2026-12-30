// Sandbox entrypoint for predicted-crypto-week-02 (program/v1, Node 22, standard library only).
// Copies PREDICTED.json from the repository root (/bot) to /output/PREDICTED.json.
// Live trading runs on your own infrastructure using starter/node/bot.mjs or starter/python/main.py;
// this sandbox runs with no network and env_secrets: false.

import { copyFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

console.log(`Starting predicted-crypto-week-02 sandbox entrypoint...`);
console.log(`BOT_DIR: ${BOT_DIR}, OUTPUT_DIR: ${OUTPUT_DIR}`);

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  const src = join(BOT_DIR, 'PREDICTED.json');
  const dest = join(OUTPUT_DIR, 'PREDICTED.json');
  if (!existsSync(src)) {
    console.error(`Error: PREDICTED.json does not exist at ${src}`);
    process.exit(1);
  }
  const content = readFileSync(src, 'utf8');
  console.log(`Verified PREDICTED.json content length: ${content.length} bytes`);
  copyFileSync(src, dest);
  console.log(`Successfully copied PREDICTED.json to ${dest}`);
} catch (err) {
  console.error(`PREDICTED.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
