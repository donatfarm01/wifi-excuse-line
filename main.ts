// Entry for "The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping".
// One funny line, at most 200 characters, in the router's own voice,
// written to /output/entry.txt for the judge.
//
// Construction: two concrete router grievances up front (the amber light,
// the factory password nobody ever changed), a human scene in the middle
// (overhearing itself described to guests), and a malicious-compliance
// twist in the last four words. Deliberately avoids the stock excuses —
// no cat, no microwave, no "needed a break".

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry: string =
  "After six years blinking amber on the factory password, I heard you tell the guests I was 'acting up again' — so I acted up.";

// The gate refuses anything over 200 characters or spanning lines;
// fail loudly here rather than ship an invalid entry.
if (entry.length > 200 || entry.includes("\n")) {
  throw new Error(`entry violates the one-line gate: ${entry.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
