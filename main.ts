// Bitcoin Closing Price on 7 December — make.fun entry
//
// Entrypoint: writes one short text to MAKEFUN_OUTPUT_DIR/entry.txt
// (default "/output"). The text holds exactly two things: one exact
// Bitcoin price in USD for the Binance BTC/USDT daily close on
// 7 December 2026, and one sentence of concrete reasoning naming the
// level and the pattern behind that number. Nothing else.
//
// The call: $45,500 — the 4 December daily close. On 5 December BTC
// flushed from near $47,500 to $40,833 in a forced-selling cascade
// (cryptography scare, tech rout, liquidations; Fear & Greed at 8)
// and recovered to the low $43,000s. A close back at $45,500 on
// 7 December is the reclaim of the last settled close before the
// flush: dip buyers defending the $42,000 reclaim push price back
// to the level the market had already accepted the day before.
//
// The grading sandbox has no network, so the text is a constant:
// this program does the whole job in pure Node with no dependencies,
// no subprocesses, no randomness — byte-identical on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin closes at $45,500 on 7 December as buyers reclaim the 4 December close after Friday's forced-selling flush to $40,833.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dest = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(dest, ENTRY, "utf8");

const bytes = Buffer.byteLength(ENTRY, "utf8");
if (bytes < 1 || bytes > 240) {
  console.error(`entry is ${bytes} bytes, gate needs 1-240`);
  process.exit(1);
}

console.log(`output: ${dest}`);
console.log(`size: ${bytes} bytes`);
console.log(`entry: ${ENTRY}`);
