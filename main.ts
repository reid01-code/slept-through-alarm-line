import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "I didn't ignore my alarm; I promoted it to background music and slept through the entire concert like a season-ticket holder.";
const MAX: number = 160;

function assert(condition: boolean, message: string): void {
  if (!condition) throw new Error(`invalid entry: ${message}`);
}

function tally(text: string, mark: string): number {
  return text.split(mark).length - 1;
}

// Basic shape of a one-liner entry.
assert(LINE.length > 0, "empty");
assert(LINE.length <= MAX, `too long (${LINE.length} > ${MAX})`);
assert(!LINE.includes("\n") && !LINE.includes("\r"), "must be a single line");
assert(LINE === LINE.trim(), "leading or trailing whitespace");
assert(!LINE.includes("  "), "double space");
assert([...LINE].every((ch) => ch >= " " && ch <= "~"), "printable ASCII only");
assert(LINE.endsWith("."), "must end with a period");
assert(tally(LINE, ".") === 1, "exactly one sentence");
assert(!/https?:|www\.|@/.test(LINE), "links and handles are not allowed");

// It has to actually be about sleeping through an alarm.
const lower = LINE.toLowerCase();
for (const topic of ["alarm", "slept", "music", "concert"]) {
  assert(lower.includes(topic), `missing topic word: ${topic}`);
}
for (const stock of ["my alarm didn't go off", "as an ai", "lorem ipsum"]) {
  assert(!lower.includes(stock), `banned stock phrase: ${stock}`);
}

// The joke runs denial -> promotion -> concert, in that order.
const denial = LINE.indexOf("didn't ignore my alarm");
const promotion = LINE.indexOf("promoted it to background music");
const finale = LINE.indexOf("season-ticket holder");
assert(denial >= 0 && promotion > denial && finale > promotion, "beats out of order");
assert(tally(LINE, ";") === 1, "exactly one semicolon splits denial from excuse");
assert(LINE.indexOf(";") > denial && LINE.indexOf(";") < promotion, "semicolon must sit between the beats");
assert(tally(LINE, ",") === 0, "no commas: the excuse should roll on uninterrupted");
assert(LINE.startsWith("I didn't ignore"), "must open with the denial");
assert(LINE.endsWith("season-ticket holder."), "must land on the season-ticket holder");
assert(LINE.split(" ").length >= 18, "excuse is too thin");
assert(tally(LINE, " I ") === 1 && LINE.startsWith("I "), "exactly two first-person beats");
assert(!/[!?:]/.test(LINE), "no exclamation, question, or colon: keep it deadpan");
assert(LINE.includes("slept through the entire concert"), "must admit sleeping through the whole concert");

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
assert(typeof outDir === "string" && outDir.length > 0, "MAKEFUN_OUTPUT_DIR is not set");
mkdirSync(outDir as string, { recursive: true });

const payload: string = LINE + "\n";
const entryPath = join(outDir as string, "entry.txt");
writeFileSync(entryPath, payload, "utf8");

const reread = readFileSync(entryPath, "utf8");
assert(reread === payload, "entry.txt round-trip mismatch");
assert(reread.endsWith("\n") && !reread.endsWith("\n\n"), "exactly one trailing newline required");
assert(tally(reread, "\n") === 1, "entry.txt must hold a single line");

process.stdout.write(payload);
