import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Out of office: currently asleep on the warm laptop you needed. Replies resume after snacks, a sunbeam, and exactly zero meetings.";

// The cat has set this auto-reply while its owner is on vacation.
console.log(line);
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {}
