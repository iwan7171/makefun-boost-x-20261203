// Entry for make.fun bounty boost-x-daily-20261203-0800 (Node 22, standard
// library only). The entry is the X posts themselves: up to 4 quote posts by
// @iwan7171, each answering a different post by @makefunai, with make.fun and
// the entrant's play code in each post's own words. This program only copies
// POSTS.json from the repository root to /output/POSTS.json and exits 0;
// nothing it writes is scored — the house reads POSTS.json from the repo and
// the posts' reposts, quotes and likes from X.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
