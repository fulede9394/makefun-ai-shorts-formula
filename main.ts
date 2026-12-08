// Best AI Shorts Formula — Lock Hook, Caption & Retention
//
// A compact, repeatable formula for AI Shorts: the first-two-seconds hook,
// the caption system, and the retention beat map, applied to the example
// 30-second faceless Short "I Let My AI Farm a Testnet While I Slept".
// The program renders the formula text and writes it to /output/entry.txt.
// Deterministic: same fragments, same bytes, every run.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// ---------------------------------------------------------------------------
// Formula definition
// ---------------------------------------------------------------------------
interface BeatMap {
  hook: string;
  captions: string;
  beats: string;
  series: string;
}

const FORMULA: BeatMap = {
  hook: 'Hook 0-2s: alarm 06:00, balance moved; "My AI traded while I slept."',
  captions: "Caps: word-by-word, bold yellow on verbs.",
  beats:
    'Beats 2-10s: 02:00/03:30/05:00 moves; 10-25s: the failure; 25-30s: balance now + "Tomorrow: did it sell?"',
  series: "Series: same hook + caption lock, new overnight question daily.",
};

const GATE = { min: 1, max: 280 };
const OUT_DIR = "/output";
const OUT_FILE = "entry.txt";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function render(formula: BeatMap): string {
  return [formula.hook, formula.captions, formula.beats, formula.series].join(" ");
}

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.length < GATE.min || text.length > GATE.max) {
    throw new Error(
      `entry is ${text.length} chars, outside the gate ${GATE.min}-${GATE.max}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    // A formula that needs a second line is a lecture, not a Short.
    throw new Error("entry must be a single line of text");
  }
}

async function persist(text: string): Promise<string> {
  await mkdir(OUT_DIR, { recursive: true });
  const destination = join(OUT_DIR, OUT_FILE);
  await writeFile(destination, text, "utf8");
  return destination;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main(): Promise<void> {
  const entry = render(FORMULA);
  validateEntry(entry);
  const destination = await persist(entry);
  console.log(`wrote ${entry.length} characters to ${destination}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
