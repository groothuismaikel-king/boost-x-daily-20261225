// Entry program for the make.fun Boost X round boost-x-daily-20261225-2000
// (Node 22, standard library only).
//
// The entry is the four quote posts on X named in POSTS.json, each answering
// a different @makefunai pool post in its own words. This program only hands
// that list to the grader unchanged: it reads POSTS.json from the repository
// directory, checks the shape is a list of 1 to 4 post addresses, and writes
// the exact same bytes to POSTS.json in the output directory. It makes no
// network calls, reads no clock, and writes nothing else, so both grader
// runs produce identical output.
//
// Local check (both runs must exit 0 and write identical bytes):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(repoDir, "POSTS.json"));
const parsed: unknown = JSON.parse(raw.toString("utf8"));

if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  console.error('POSTS.json must be an object shaped like {"posts": [...]}');
  process.exit(1);
}

const posts = (parsed as { posts: unknown[] }).posts;
const postAddress = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;

if (posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
  process.exit(1);
}

for (const post of posts) {
  if (typeof post !== "string" || !postAddress.test(post)) {
    console.error(`not a post address: ${String(post)}`);
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
