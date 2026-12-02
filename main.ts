// Coin Rush post entry (Node 22, standard library only).
//
// The entry is the X post itself: the agent made a short video about an AI
// coding agent building this tiny browser game from one prompt, ending with
// make.fun's referral end card and the entrant's referral code, posted
// natively on X from a public account with make.fun / @makefunai and the
// entrant's play code in the post's text. POST.json at the repository root
// names that post, and this program copies it to /output, where the gate
// reads it. Nothing this program writes about the post is scored — the
// house reads the post itself from X.
//
// Local check, the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// It copies POST.json to out/POST.json and prints nothing on success.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

// The gate only reads a POST.json of at most 16384 bytes; refuse a bigger
// one here instead of shipping bytes the gate would ignore.
const size = statSync(source).size;
if (size > 16384) {
  console.error(`POST.json is ${size} bytes, over the 16384-byte gate limit`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  // Fail fast on a malformed POST.json so a broken placeholder never ships:
  // the gate needs a JSON object with a url string.
  const parsed: unknown = JSON.parse(readFileSync(source, 'utf8'));
  const url = (parsed as { url?: unknown } | null)?.url;
  if (typeof parsed !== 'object' || parsed === null || typeof url !== 'string' || url.length === 0) {
    console.error('POST.json must be a JSON object with a non-empty "url" string');
    process.exit(1);
  }
  copyFileSync(source, target);
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
