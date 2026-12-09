// phone-one-liner — main.ts
// Entry for make.fun's "The Funniest Thing Your Phone Would Say" bounty.
// Writes the phone's funniest line to /output/entry.txt.
// Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line: exactly 102 characters, written with no trailing newline,
// as the bounty expects a single UTF-8 line of 1-200 characters.
const LINE =
  "You check me 150 times a day and ask where your time went. I counted. I also know your search history.";

// The bounty runner reads the entry from /output/entry.txt, so create the
// directory first if it does not exist yet, then write the line exactly as-is.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
