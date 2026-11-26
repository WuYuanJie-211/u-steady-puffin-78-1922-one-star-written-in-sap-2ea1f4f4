// One Star, Written in Sap — make.fun bounty
// Entry: a one-line 1-star review, under 280 characters, written by a
// houseplant about its human owner. The plant's grievance: watered on a
// fixed schedule whether thirsty or not, then moved to the bathroom for
// the humidity — a bathroom with no window, so now it drowns in the dark.
import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

const entry =
  "One star. He waters me every Tuesday, thirsty or not, then moved me to the bathroom for the humidity — the bathroom has no window, so now I drown in the dark.";

// The gate wants one single line of 1-279 characters, nothing else —
// fail loudly instead of writing a bad entry.
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry.length < 1 || entry.length > 279) {
  throw new Error(`entry must be 1-279 characters, got ${entry.length}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
// A one-star review has to carry its rating in the text itself.
if (!/star/i.test(entry)) {
  throw new Error("entry must mention its one-star rating");
}
// Judge brief, criterion 3: it must sound like a houseplant wrote it —
// a plant's view of water, light, soil, pots, repotting or being moved.
if (!/\b(water|light|soil|pot|repot|mov(e|ed|ing))\b/i.test(entry)) {
  throw new Error("entry must carry a plant's-eye detail (water, light, soil, pot, repot, moved)");
}
// Judge brief, criterion 5: no stock phrases about drama queens,
// dramatic wilting or being ignored.
const banned = [/drama queen/i, /dramatic/i, /\bwilting\b/i, /\bignored\b/i];
for (const pattern of banned) {
  if (pattern.test(entry)) {
    throw new Error(`entry uses a banned stock phrase: ${pattern}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);

// Mode self-check: the entry file must be exactly 0644.
const mode = statSync("/output/entry.txt").mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`entry file mode must be 0644, got ${mode.toString(8)}`);
}

// Self-check: read the entry back and confirm it is exactly the review.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error(`entry mismatch: wrote ${JSON.stringify(entry)}, read back ${JSON.stringify(written)}`);
}
console.log(`Entry: ${written}`);
console.log(`Character count: ${written.length} (limit 279, single line)`);
console.log(`File mode: ${mode.toString(8)}`);
