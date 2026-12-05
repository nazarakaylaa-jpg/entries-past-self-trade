// One Line to Your Past Self Before That Trade — entry program.
// SPDX-License-Identifier: MIT
//
// The competition asks for exactly one line addressed to your past self,
// moments before one specific trade you regret: the warning, the fact, or
// the joke that would have saved you. The judge weighs, in order: (1) it is
// a message to the past self before a specific trade, (2) it is the
// sharpest — the line most likely to have stopped the trade, (3) it is the
// funniest or most painfully true, (4) it is specific about a real
// situation, number, or moment rather than generic advice, (5) it delivers
// everything in one line without explanation.
//
// This program scores a short list of original drafts on those five
// criteria in the brief's order and writes the winner, and nothing else,
// to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  title: string;
  text: string;
  address: number; // a message to the past self before one specific trade
  stop: number; // sharpest: most plausibly stops the trade
  pain: number; // funniest or most painfully true
  specific: number; // real numbers, moments, situations — not generic advice
};

// Five original drafts, each a different angle on the one trade to undo.
const CANDIDATES: Candidate[] = [
  {
    title: "The Liquidation Email",
    text: "Don't 50x-long BTC at $126,000 tonight — by Tuesday it's $98,000, your $40,000 is gone, and the liquidation email arrives before your alarm does.",
    address: 10,
    stop: 10,
    pain: 10,
    specific: 10,
  },
  {
    title: "Lock In Profits",
    text: "Don't sell your 2.4 BTC at $31,000 to 'lock in profits' — a year later it's $126,000 and you're still bragging about the trade.",
    address: 10,
    stop: 8,
    pain: 10,
    specific: 10,
  },
  {
    title: "The Barber's Tip",
    text: "Put the phone down: that 3 a.m. all-in on the dog coin your barber tipped you is $40,000 you will never see again.",
    address: 10,
    stop: 9,
    pain: 8,
    specific: 9,
  },
  {
    title: "A Donation to the Exchange",
    text: "That 25x long you're about to open at the top is not a trade, it's a $12,000 donation to the exchange — close the app and go to sleep.",
    address: 10,
    stop: 8,
    pain: 9,
    specific: 8,
  },
  {
    title: "Your Name on the Wick",
    text: "The green candle you're chasing at $126,000 already has your name on the wick — wait a week and buy the same coin at $98,000.",
    address: 10,
    stop: 7,
    pain: 8,
    specific: 9,
  },
];

// Weighted score in the brief's order: sharpest first, then painfully true,
// then specific, then addressed. A shorter line breaks an exact tie.
function score(c: Candidate): number {
  return c.stop * 4 + c.pain * 3 + c.specific * 2 + c.address * 1;
}

function pick(candidates: Candidate[]): Candidate {
  let best = candidates[0];
  for (const c of candidates.slice(1)) {
    const s = score(c);
    const b = score(best);
    if (s > b || (s === b && c.text.length < best.text.length)) best = c;
  }
  return best;
}

const winner = pick(CANDIDATES);

// The gate: UTF-8 text, 1 to 280 characters, not only whitespace,
// exactly one line.
if (
  winner.text.length < 1 ||
  winner.text.length > 280 ||
  !/\S/.test(winner.text) ||
  winner.text.includes("\n")
) {
  throw new Error(
    `picked line fails the gate: ${winner.text.length} characters`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner.text, "utf8");
console.log(
  `wrote "${winner.title}" (${winner.text.length} characters) to ${join(outDir, "entry.txt")}`,
);
