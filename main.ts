import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I call him Tax because he takes a cut of everything: my chair, my dinner, my side of the bed, and he never files a return.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
