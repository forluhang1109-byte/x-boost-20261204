import * as fs from "fs";
import * as path from "path";

const inputDir =
  process.env.MAKEFUN_BOT_DIR ??
  process.env.MAKEFUN_INPUT_DIR ??
  (process.argv[1] ? path.dirname(path.resolve(process.argv[1])) : process.cwd());
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
const inputPath = path.join(inputDir, "POSTS.json");

function fail(message: string): never {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = fs.readFileSync(inputPath, "utf8");
} catch {
  fail(`cannot read POSTS.json at ${inputPath}`);
}

let data: unknown;
try {
  data = JSON.parse(raw);
} catch (err) {
  fail(`invalid JSON in POSTS.json: ${(err as Error).message}`);
}

if (typeof data !== "object" || data === null || Array.isArray(data)) {
  fail(`POSTS.json must be a JSON object, got: ${JSON.stringify(data)}`);
}

const posts = (data as { posts?: unknown }).posts;
if (posts === undefined) {
  fail(`POSTS.json is missing the "posts" field`);
}
if (!Array.isArray(posts)) {
  fail(`"posts" must be an array, got: ${JSON.stringify(posts)}`);
}
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must contain 1 to 4 entries, got ${posts.length}`);
}

const urlPattern = /^https:\/\/x\.com\/([^/]+)\/status\/(\d+)$/;
const seenUrls = new Set<string>();
const seenIds = new Set<string>();

for (const post of posts) {
  if (typeof post !== "string") {
    fail(`every post must be a string, got: ${JSON.stringify(post)}`);
  }
  const match = urlPattern.exec(post);
  if (!match) {
    fail(`invalid X post URL (expected https://x.com/<handle>/status/<digits>): ${post}`);
  }
  const statusId = match[2];
  if (seenUrls.has(post)) {
    fail(`duplicate URL: ${post}`);
  }
  if (seenIds.has(statusId)) {
    fail(`duplicate status ID ${statusId} (already used): ${post}`);
  }
  seenUrls.add(post);
  seenIds.add(statusId);
}

const outputPath = path.join(outputDir, "POSTS.json");
try {
  fs.mkdirSync(outputDir, { recursive: true });
  if (path.resolve(outputPath) !== path.resolve(inputPath)) {
    fs.copyFileSync(inputPath, outputPath);
  }
} catch (err) {
  fail(`cannot write POSTS.json to ${outputPath}: ${(err as Error).message}`);
}

process.exit(0);
