// The Hundred-Play Pitch Jam — make.fun entry.
// Writes the four-line game pitch to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH = [
  "Name: Secondhand Spells",
  "Hook: You run a pawn shop for cursed objects, and every customer's problem can only be solved by bolting two of them together into one improvised spell.",
  "Core loop: A customer arrives with a problem; in 30 seconds you grab two items off the shelves — a weeping teapot, a haunted umbrella — combine them, and watch the spell either fix everything or make it gloriously worse.",
  "Why replay: The shelves restock with random cursed junk every run and each customer brings a new problem, so the winning combinations are never the same twice — and the disasters are half the fun.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH + "\n", "utf8");
console.log(`wrote entry.txt (${PITCH.length} chars)`);
