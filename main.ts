// PROMPT RUSH entry — Boost X Daily 20261207 on make.fun.
// The entry is the posts on X: up to 4 quotes of @makefunai pool posts,
// listed in POSTS.json. This program only copies POSTS.json to the output
// directory and exits 0. The house reads POSTS.json from the repository and
// the posts' reposts, quotes and likes from X. Standard library only:
// no network, no clock, no files outside the repository.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate only accepts a list of 1 to 4 post addresses, so fail loudly
// on a malformed list instead of copying a file the house would refuse.
const postsPath = join(BOT_DIR, 'POSTS.json');
const parsed = JSON.parse(readFileSync(postsPath, 'utf8')) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error('POSTS.json must list 1 to 4 post addresses');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
