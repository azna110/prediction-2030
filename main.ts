import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 2030, 'my AI was in a meeting for me' will be the new 'traffic was bad': everyone nods, nobody believes you, and your AI backs you up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
