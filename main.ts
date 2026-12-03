import { mkdirSync, writeFileSync } from "node:fs";

// One-star review, written by the cat, of its owner's work-from-home setup.
// 21 words. Grievance: muted on calls, fed late, warm keyboard stolen.
// Punchline: the computer mouse is now a hostage.
const REVIEW =
  "One star. He mutes me on calls, feeds me late, and stole my warm keyboard. The mouse is now my hostage.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
