// The Funniest Thing Your Phone Would Say — make.fun entry (Node 22, standard library only).
// The program writes one line, in the phone's own voice, to /output/entry.txt.
// The judge compares entries two at a time on the strength of the joke and the truth of the voice.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You check me 150 times a day and still ask where your time went. I know. I was there. I counted.";
// 96 characters: inside the gate's 1-200 characters, no trailing newline.

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
