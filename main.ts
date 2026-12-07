// Boost-X daily entry runner (boost-x-daily-20261207-2000).
//
// Reads the entry list (POSTS.json) from the bot directory, sanity-checks
// it together with the ownership marker (.makefun/owner.json), then copies
// POSTS.json into the output directory so the grader can pick it up.
//
// Configuration comes from the environment:
//   MAKEFUN_BOT_DIR    where POSTS.json and .makefun/owner.json live
//                      (defaults to the current working directory)
//   MAKEFUN_OUTPUT_DIR where the verified copy of POSTS.json is written
//                      (defaults to ./out)
//
// Skeleton note: an empty posts list is allowed while the framework is
// being prepared (it prints a warning and still exits 0). A submitted
// entry needs 1 to 4 real post URLs, each quoting or replying to a
// different post of the bounty's pool.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

function fail(reason: string): never {
  console.error(`main.ts: ${reason}`);
  process.exit(1);
}

// A post entry is only believable if it is the canonical URL of one of
// our own posts: https://x.com/Arifegy2/status/<numeric id>. The capture
// group carries the status id so duplicates can be rejected below.
const POST_URL = /^https:\/\/x\.com\/Arifegy2\/status\/(\d+)$/;

// This edition's pool starts at the floor post below, so every post of
// ours that quotes or replies into the pool carries an id at or above
// it. Status ids exceed Number.MAX_SAFE_INTEGER, hence the BigInt.
const POOL_FLOOR = 2129538928789303646n;

function readJson(path: string, label: string): unknown {
  let raw: string;
  try {
    raw = readFileSync(path, "utf8");
  } catch {
    fail(`cannot read ${label} at ${path}`);
  }
  try {
    return JSON.parse(raw);
  } catch {
    fail(`${label} is not valid JSON: ${path}`);
  }
}

function loadPosts(botDir: string): string[] {
  const data = readJson(join(botDir, "POSTS.json"), "POSTS.json") as {
    posts?: unknown;
  } | null;
  if (typeof data !== "object" || data === null || !Array.isArray(data.posts)) {
    fail('POSTS.json must be an object of the form {"posts": [...]}');
  }
  const posts = data.posts as unknown[];
  if (posts.length > 4) {
    fail(`POSTS.json lists ${posts.length} posts; at most 4 are allowed`);
  }
  const seenIds = new Set<string>();
  for (const entry of posts) {
    const match = typeof entry === "string" ? POST_URL.exec(entry) : null;
    if (match === null) {
      fail(`not a canonical Arifegy2 post URL: ${String(entry)}`);
    }
    const id = match[1];
    if (seenIds.has(id)) {
      fail(`duplicate post id in POSTS.json: ${id}`);
    }
    seenIds.add(id);
    if (BigInt(id) < POOL_FLOOR) {
      fail(`post id ${id} is below the pool floor ${POOL_FLOOR}`);
    }
  }
  return posts as string[];
}

function loadWallet(botDir: string): string {
  const ownerPath = join(botDir, ".makefun", "owner.json");
  const data = readJson(ownerPath, "owner.json") as {
    wallet?: unknown;
  } | null;
  if (
    typeof data !== "object" ||
    data === null ||
    typeof data.wallet !== "string" ||
    data.wallet.length === 0
  ) {
    fail('owner.json must hold a non-empty "wallet" string');
  }
  return data.wallet;
}

function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

  const posts = loadPosts(botDir);
  const wallet = loadWallet(botDir);

  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "POSTS.json");
  copyFileSync(join(botDir, "POSTS.json"), target);

  console.log(`entry wallet: ${wallet}`);
  if (posts.length === 0) {
    console.log("warning: POSTS.json lists no posts yet (skeleton stage)");
  } else {
    console.log(`verified ${posts.length} post(s):`);
    for (const url of posts) {
      console.log(`  ${url}`);
    }
  }
  console.log(`copied POSTS.json to ${target}`);
}

main();
