import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// One Line for 2027: Bitcoin and AI — an honest, checkable call:
// a price level Bitcoin must reach, and the trait the winning AI
// agent will have, both provable by the end of 2027.
const LINE =
  "Bitcoin will close December 2027 above $150,000, and the year's most-used AI agent will be the one that cites its sources instead of inventing them.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
