import { mkdirSync, writeFileSync } from "node:fs";

// Entry line: must be UTF-8, 1-280 chars, a single line, no trailing newline.
const ENTRY_LINE =
  "I call him Tax because he takes a cut of everything: my chair, my dinner, my side of the bed, and he never files a return.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_LINE, "utf8");
