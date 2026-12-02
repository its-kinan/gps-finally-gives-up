// Where the GPS Finally Gives Up — make.fun entry.
// Writes the GPS's one line to /output/entry.txt.
// Deterministic: a fixed string, no network, no clock, no randomness.
// The gate allows 1–200 characters; this line is 148.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const LINE =
  "I know exactly where you are. I have known for an hour. I just stopped telling you, because you stopped listening somewhere around the third U-turn.";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");

// Self-check: what was written must be exactly the line, byte for byte.
if (readFileSync(OUTPUT_PATH, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}
