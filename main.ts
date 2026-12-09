// Funniest "I'm Not a Robot" Proof Wins — entry program.
// It copies the one-line proof of humanity from entry.txt
// into the output directory the grader provides.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Resolve the entry text next to this program, never by relative path:
// the grader runs `node /bot/main.ts` with cwd `/`, never /bot.
const source = new URL("./entry.txt", import.meta.url);
const text = readFileSync(fileURLToPath(source), "utf8");

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text);
