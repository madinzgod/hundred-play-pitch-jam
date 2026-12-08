// The Hundred-Play Pitch Jam — make.fun entry.
// Writes the four-line game pitch to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH = [
  "Name: Ghost Lap",
  "Hook: A one-minute obstacle race where the rival trying to knock you off the perfect line is you — your previous run, replayed as a ghost.",
  "Core loop: Sprint, wall-jump and dash through a tiny course in 30 seconds, dodging your ghost as it retraces your last run's exact moves and bumps you wide whenever you touch it.",
  "Why replay: The rival is never the same twice, because it is always your last run; beat it and the ghost gets faster and the course grows a new trap, so every slip you make today becomes tomorrow's opponent.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH + "\n", "utf8");
console.log(`wrote entry.txt (${PITCH.length} chars)`);
