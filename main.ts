// One Packet, One Genius Upgrade — make.fun entry program.
//
// The whole entry is a single sentence naming one upgrade: tempering an
// egg yolk into the hot broth. It is cheap, takes seconds, needs no extra
// pan, and turns a thin seasoning-water soup into a glossy, golden,
// velvet-thick broth that clings to the noodles — the texture cue that
// makes a bowl read as restaurant ramen rather than a packet.
//
// This program writes that sentence to entry.txt in the output folder the
// harness provides. It uses only the Node standard library and no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Temper an egg yolk with a ladle of hot broth and stir it back in off the heat, " +
  "turning the soup glossy, golden and velvet-thick so it clings silkily to every savoury strand.";

// The gate accepts UTF-8 text of 1 to 180 characters, not only whitespace.
// Fail loudly (nonzero exit) rather than write an entry the gate refuses.
function validateEntry(text: string): void {
  const length = [...text].length;
  if (text.trim().length === 0 || text !== text.trim()) {
    throw new Error("entry is empty, padded, or only whitespace");
  }
  if (length < 1 || length > 180) {
    throw new Error(`entry is ${length} characters; the gate allows 1-180`);
  }
  const sentenceEndings = text.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (sentenceEndings.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a full stop");
  }
}

function outputDirectory(): string {
  return (
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output"
  );
}

function main(): void {
  validateEntry(ENTRY);
  const directory = outputDirectory();
  mkdirSync(directory, { recursive: true });
  const destination = join(directory, "entry.txt");
  writeFileSync(destination, ENTRY, "utf8");
  console.log(`wrote ${[...ENTRY].length} characters to ${destination}`);
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
