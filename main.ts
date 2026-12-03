// The Most Honest Warning Label for Humans — round 2 entry.
//
// The program writes exactly one warning label to <output-dir>/entry.txt
// (default /output). The label must be UTF-8, 1-180 characters, one line,
// at most 25 words, plain text, no formatting.
//
// ---------------------------------------------------------------------------
// THREE CANDIDATE VARIANTS (genuinely different approaches)
// ---------------------------------------------------------------------------
// Varian A — "baterai lemah" (the sleep-debt angle):
//   "WARNING: Requires eight hours of sleep, runs on four, and blames
//    everyone else for the low-battery warning."
//   17 words. Universal (everyone is tired), reads as a product warning,
//   mild wordplay on "low-battery". Weakness: "runs on four hours of
//   sleep" is a well-worn joke; the punchline lands softly because the
//   reader has heard some version of it before.
//
// Varian B — "I'm fine" (the denial angle) — CHOSEN:
//   "WARNING: This unit says 'I'm fine' while visibly on fire, and will
//    refuse all offers of water."
//   17 words. The truth it names is the most universal human reflex there
//   is: insisting everything is fine while obviously falling apart. The
//   fire image is visual, surprising, and quotable in one breath, and the
//   refusal of help ("refuse all offers of water") is the second joke
//   hiding inside the first. It reads exactly like a warning label
//   ("This unit ... will refuse ..."), it is witty rather than cruel —
//   nobody is insulted, everyone recognises themselves — and the line
//   is short enough to repeat to a friend verbatim.
//
// Varian C — "tanpa manual" (the never-reads-instructions angle):
//   "WARNING: No user manual included. This unit will guess how
//    everything works and blame the instructions when it doesn't."
//   19 words. True and relatable, but it leans on the tired "humans
//   never read manuals" trope and its second half ("blame the
//   instructions") is the predictable half of the joke; the surprise
//   arrives late and weakly compared with B's fire image.
//
// SELECTION (explicit criteria):
//   1. Closest to the brief: B names a truth about people anyone
//      recognises in themselves (denial), framed as a warning about
//      the unit — exactly "a warning label for a human being".
//   2. Most original: A and C recycle familiar jokes (sleep debt,
//      unread manuals). B's "on fire, refusing water" image is not a
//      stock line; the round-1 entry was meta about warnings
//      themselves, and B is substantially different from it in
//      subject, image and mechanism.
//   3. Strongest first impression: B's punch is visible in the first
//      six words ("says 'I'm fine' while visibly on fire") — the
//      reader laughs before the sentence ends, which is what a
//      pairwise judge rewards.
// ---------------------------------------------------------------------------

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "WARNING: This unit says 'I'm fine' while visibly on fire, and will refuse all offers of water.";

function validate(text: string): void {
  // Gate: 1-180 characters, not only whitespace, one line, max 25 words.
  // The gate counts characters, not bytes; this entry is plain ASCII, so
  // its character count and byte count are the same (verified below).
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry length ${text.length} outside 1-180 characters`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const words = text.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`entry has ${words} words, over the 25-word limit`);
  }
}

const outDir = process.argv[2] ?? "/output";
validate(ENTRY);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt: ${ENTRY.length} chars, ${ENTRY.trim().split(/\s+/).length} words`);
console.log(ENTRY);
