// The Funniest Gym Excuse — make.fun entry
//
// Writes a single line to /output/entry.txt: the funniest excuse for
// skipping the gym today, in the voice of someone actually saying it
// to get out of a workout.
//
// The line (145 chars, one line, inside the 1–200 gate):
//   "Skipping today: my Garmin logged my 6 a.m. alarm as a workout,
//    awarded me 214 calories, and now it thinks I'm an athlete who
//    deserves a rest day."
//
// Why this line: four beats, each one raising the last — (1) the watch
// mistakes the alarm for a workout, (2) it awards 214 calories for
// doing nothing, (3) it now believes its owner is an athlete, (4) the
// athlete is owed a rest day. The payoff lands on the final words.
// Specifics do the work: Garmin (the prop), 6 a.m. (the timestamp),
// 214 calories (oddly exact). Nothing padded, nothing repeated.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Skipping today: my Garmin logged my 6 a.m. alarm as a workout, awarded me 214 calories, and now it thinks I'm an athlete who deserves a rest day.";

const OUTPUT_PATH = "/output/entry.txt";

// The gate allows 1–200 UTF-8 characters, one line, not only whitespace.
// Check before writing so a bad line can never reach the judge.
function isValidEntry(text: string): boolean {
  const length = [...text].length;
  return (
    length >= 1 &&
    length <= 200 &&
    text.trim().length > 0 &&
    !text.includes("\n")
  );
}

function writeEntry(text: string, outputPath: string): void {
  if (!isValidEntry(text)) {
    throw new Error(
      `Entry must be a single line of 1–200 characters, got ${[...text].length}.`,
    );
  }
  mkdirSync(dirname(outputPath), { recursive: true });
  // Write the line exactly, with no trailing newline: the file's bytes
  // are the entry, and a stray newline would be a character of it.
  writeFileSync(outputPath, text, "utf8");
  // Read it back and confirm the file holds exactly the line we meant.
  const written = readFileSync(outputPath, "utf8");
  if (written !== text) {
    throw new Error("Wrote entry.txt but its contents do not match.");
  }
}

writeEntry(ENTRY, OUTPUT_PATH);
