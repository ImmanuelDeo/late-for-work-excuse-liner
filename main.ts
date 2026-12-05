import { mkdirSync, writeFileSync } from "node:fs";

// ponytail: a fixed entry line is all this competition needs (one text in /output).
mkdirSync("/output", { recursive: true });
writeFileSync(
  "/output/entry.txt",
  "Sorry I'm late — a goose stole my bus pass and I lost the negotiation in front of the whole stop.",
);
