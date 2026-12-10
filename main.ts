// One Line for 2027: Bitcoin and AI — a prediction in two halves.
// The first half names a price Bitcoin must top by the end of
// December 2027; the second names the habit the most-used AI agent
// will need. Check back when December 2027 arrives and mark it right or wrong.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const ENTRY_LINE =
  "Bitcoin will close December 2027 above $150,000, and the year's most-used AI agent will be the one that cites its sources instead of inventing them.";

function writeEntry(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY_LINE, "utf8");
  chmodSync("/output/entry.txt", 0o644);
}

writeEntry();
console.log(ENTRY_LINE);
