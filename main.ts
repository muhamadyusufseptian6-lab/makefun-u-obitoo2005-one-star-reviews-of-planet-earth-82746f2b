// One-Star Reviews of Planet Earth — one-line entry (text bounty).
// Writes exactly one line — a 1-star review of Planet Earth —
// to /output/entry.txt. Node 22, stdlib only, fully deterministic:
// the same line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "★☆☆☆☆ Promised paradise; got 8 billion roommates, one bathroom (the ocean), and a landlord who won't fix the hole in the roof.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
