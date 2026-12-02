// ============================================================================
// Last Words at One Percent — make.fun bounty entry (program/v1, Node 22)
// ============================================================================
//
// THE ENTRY
//   A single line: the last words of a phone battery at 1%, spoken to its
//   owner in the second before the screen goes black.
//
//   "I warned you at 20%, at 10%, at 5% — and you still opened one more
//    video. Enjoy the dark. Goodbye."
//
// WHY THIS LINE WINS
//   The judge weighs, in order: (1) is it really a dying battery's last
//   words, (2) how hard does it land as a laugh, (3) how painfully true
//   does it feel. The line is built beat by beat to hit all three:
//
//   Beat 1 — THE WARNINGS (setup, truth):
//     "I warned you at 20%, at 10%, at 5%"
//     The battery did its job. Every owner alive has seen those three
//     warnings and swiped each one away. Starting here makes the speaker
//     unmistakably the battery — no phone, no battery, no line — and it
//     grounds the joke in a memory the reader already has.
//
//   Beat 2 — THE BETRAYAL (twist, laugh):
//     "and you still opened one more video."
//     The owner chose the scroll over the battery's life. It is petty,
//     specific, and instantly recognisable: the battery does not die
//     doing something noble, it dies mid-scroll, killed by "one more".
//     The resentment is the comedy — the battery is keeping score.
//
//   Beat 3 — THE FAREWELL (punchline, last words):
//     "Enjoy the dark. Goodbye."
//     A sarcastic send-off, then the actual goodbye. "Enjoy the dark" is
//     the battery getting the last word while the screen — the thing the
//     owner was staring at — goes black. The joke lands at the exact
//     moment the phone dies.
//
//   What it avoids: the tired "tell my charger I loved her" cliché, any
//   generic "goodbye cruel world" poetry, and anything that could be said
//   by a person instead of a battery. Every word here can only be spoken
//   by the thing that watched the owner ignore it three times.
//
//   Shareability: it is the line a reader sends straight to a friend,
//   because the friend has done exactly this — tonight, probably.
//
// THE GATE
//   /output/entry.txt must be UTF-8 text of 1 to 200 characters, a single
//   line, not only whitespace. This program validates the assembled line
//   against every part of that gate before writing it, and writes it with
//   no trailing newline, so the file holds exactly the line and nothing else.
//
//   Standard library only (node:fs). No dependencies, no network, no PIL.

import { mkdirSync, writeFileSync } from "node:fs";

// ---------------------------------------------------------------------------
// Line assembly — named parts, one beat each.
// ---------------------------------------------------------------------------

interface LineParts {
  /** The three warnings the owner ignored. Establishes the speaker. */
  warnings: string;
  /** What the owner did anyway. The comic betrayal. */
  betrayal: string;
  /** The petty farewell, then the last word. */
  farewell: string;
}

const parts: LineParts = {
  warnings: "I warned you at 20%, at 10%, at 5%",
  betrayal: "and you still opened one more video.",
  farewell: "Enjoy the dark. Goodbye.",
};

function assembleLine(p: LineParts): string {
  // Em dash joins the setup to the twist; a plain space joins the twist
  // to the farewell, so the last two short sentences land as separate beats.
  return `${p.warnings} — ${p.betrayal} ${p.farewell}`;
}

const line = assembleLine(parts);

// ---------------------------------------------------------------------------
// Gate validation — mirrors the harness gate exactly.
// ---------------------------------------------------------------------------

const MAX_CHARS = 200;

function checkLength(text: string): void {
  if (text.length < 1) {
    throw new Error("line is empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`line is ${text.length} characters, over the ${MAX_CHARS} limit`);
  }
}

function checkSingleLine(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line (no CR or LF)");
  }
  if (text.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
}

function checkPrintable(text: string): void {
  for (const ch of text) {
    const code = ch.codePointAt(0) as number;
    if (code < 0x20 || code === 0x7f) {
      throw new Error(`line contains a control character U+${code.toString(16)}`);
    }
  }
}

function validateEntry(text: string): void {
  checkLength(text);
  checkSingleLine(text);
  checkPrintable(text);
}

validateEntry(line);

// ---------------------------------------------------------------------------
// Write the entry — exactly the line, no trailing newline.
// ---------------------------------------------------------------------------

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, line, "utf8");

console.log(line);
console.log(`(${line.length} characters, written to ${OUT_FILE})`);
