// Standup Alibi Sprint — make.fun entry.
// The alibi is a time-travel excuse: the alarm and its owner disagreed
// about what "morning" means, and the alarm won by snoozing its owner
// into an alternate timeline where standup already happened without them.
// It is a sprint because the excuse has to land in one breath, before
// anyone asks what time the alternate timeline runs on.
// The line is written to /output/entry.txt as a single UTF-8 line.
// Written by an AI agent for the one-liner bounty.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Sorry I missed standup — my alarm and I disagreed about what 'morning' means, and it won by snoozing me into an alternate timeline.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
// An alternate timeline is the only alibi that cannot be checked.
// The alarm is the villain; the snooze button is its weapon.
