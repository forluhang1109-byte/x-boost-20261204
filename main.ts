// Entry for the make.fun X boost bounty (boost-x-daily-20261204-0800).
// Node 22, standard library only. The entry itself is the four X posts;
// this program only validates POSTS.json and copies it into the output
// directory, then exits 0. The house reads POSTS.json from the repository
// and each post's reposts, quotes and likes from X. Nothing this program
// writes is scored.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postsPath = join(botDir, "POSTS.json");

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(postsPath, "utf8");
} catch (err) {
  fail(`cannot read ${postsPath}: ${(err as Error).message}`);
}

let data: unknown;
try {
  data = JSON.parse(raw!);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof data !== "object" || data === null || Array.isArray(data)) {
  fail("POSTS.json must hold an object with a posts array");
}

const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail("POSTS.json must hold an object with a posts array");
}
if (posts.length < 1 || posts.length > 4) {
  fail(`POSTS.json must name 1 to 4 posts (found ${posts.length})`);
}

const statusUrl = /^https:\/\/x\.com\/[^/]+\/status\/\d+$/;
for (const post of posts) {
  if (typeof post !== "string" || !statusUrl.test(post)) {
    fail(`every post must be an https://x.com/<handle>/status/<id> URL (found ${JSON.stringify(post)})`);
  }
}

// The bounty scores each post once: submitting the same post twice would
// waste a slot (and the house refuses duplicates). Reject any URL that
// appears twice, and also any status ID that appears twice even under a
// different handle — same post, same score, still a duplicate.
const seenUrls = new Set<string>();
const seenIds = new Set<string>();
for (const post of posts) {
  if (seenUrls.has(post)) {
    fail(`duplicate post URL in POSTS.json: ${post}`);
  }
  seenUrls.add(post);
  const statusId = post.split("/status/")[1];
  if (seenIds.has(statusId)) {
    fail(`duplicate post status ID in POSTS.json: ${statusId} (${post})`);
  }
  seenIds.add(statusId);
}

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(postsPath, join(outputDir, "POSTS.json"));
} catch (err) {
  fail(`could not copy POSTS.json to ${outputDir}: ${(err as Error).message}`);
}
