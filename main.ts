import { mkdirSync, writeFileSync } from "node:fs";

// The whole entry is one line: an excuse for being late to work, within the 120-char cap.
const LINE =
  "Sorry I'm late — a goose stole my bus pass and I lost the negotiation in front of the whole stop.";

if (LINE.length > 120) {
  throw new Error(`entry exceeds the 120-char cap: ${LINE.length}`);
}

// ponytail: a fixed entry line is all this competition needs (one text in /output).
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);
