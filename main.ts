// The pain is not the deploy itself, it is who you spend the
// weekend with afterwards: the rollback button and your own
// earlier confidence, still whispering that the change was tiny.
// Voice check: deadpan inventory, three items, the third one is
// the culprit, so the joke needs no setup and no explanation.
// Gate check: one fixed line plus a trailing newline stays well
// under the 140-character ceiling and is never blank.
// Determinism check: no clock, randomness, network, or input is
// read here, so every run writes exactly the same entry text.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Deploying on Friday: my weekend is now me, a rollback button, and past me whispering 'it's just a tiny change.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
