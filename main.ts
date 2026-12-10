import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// One Line for 2027: a two-part prediction you can grade at year's
// end — one price Bitcoin has to beat, one habit the most-used AI
// agent must have — with no hedging, no "maybe", and nowhere to hide
// when December comes.
const LINE =
  "Bitcoin will close December 2027 above $150,000, and the year's most-used AI agent will be the one that cites its sources instead of inventing them.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
