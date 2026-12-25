// Funniest One-Line World Prediction for 2030
//
// Reasoning — three candidate directions considered:
//   A. A smart fridge / calendar agents bickering on your behalf.
//      Rejected: already crowded in this field, and the joke is about
//      the gadget rather than about a recognisable human moment.
//   B. A bathroom scale reporting your weight to your doctor, your gym,
//      and a forgotten group chat. Plausible, but health-data jokes are
//      familiar and there is no scene — just a list of recipients.
//   C. A doorbell betraying someone who is pretending not to be home.
//      Winner: pretending to be out is a universal, slightly shameful
//      everyday ritual; the doorbell is already a camera with a speaker
//      in 2026, so an assistant that answers visitors is a small, eerie
//      step; and the specific detail (hiding in the kitchen) gives the
//      reader a picture instead of an abstraction.
//
// Edit passes on the winning direction:
//   1. Dropped the word "smart" before doorbell — by 2030 it is implied,
//      and saying it makes the line sound like a product pitch.
//   2. Added "politely": the contrast between the doorbell's good manners
//      and its total betrayal is where the laugh lives.
//   3. Moved the punchline into quoted speech at the very end, so the
//      twist lands in the back half and nothing follows it to soften it.
//   4. Used "they're" instead of a gendered pronoun so anyone who has
//      ever frozen mid-hallway at an unexpected knock sees themselves.
//   5. Trimmed to a single sentence well under the 180-character cap;
//      the spare room is deliberate — a tight line reads as confident.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "In 2030 you'll pretend not to be home, and your doorbell will politely " +
  'tell the visitor, "They\'re hiding in the kitchen again."';

const MAX_CHARS = 180;

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("prediction must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("prediction must not be empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `prediction is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  // Plain printable ASCII only, so the output is unambiguous plain text.
  if (!/^[\x20-\x7e]+$/.test(line)) {
    throw new Error("prediction must be plain ASCII text");
  }
}

function main(): void {
  validate(LINE);

  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, LINE + "\n", "utf8");

  console.log(LINE);
  console.log(`(${LINE.length}/${MAX_CHARS} characters, written to ${outputPath})`);
}

main();
