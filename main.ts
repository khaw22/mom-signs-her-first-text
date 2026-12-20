import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mom Just Learned to Text: The One-Liner (make.fun program/v1)
// Device: "signs every text" — Mom carries letter habits into her first
// text: a formal full-name signature to her own son, "(your mother)" so
// he knows who Margaret Thompson is, then a P.S. that corrects the time
// she just sent. Anchors: Danny / Margaret Thompson (names), Sunday at 6
// (concrete time), 6 and 7 (numbers). 88 chars, no trailing newline.
const LINE =
  "Hi Danny, dinner Sunday at 6. Sincerely, Margaret Thompson (your mother). P.S. 7, not 6.";

function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`gate: ${chars} chars outside 1-120`);
  }
  if (!line.trim()) throw new Error("gate: whitespace only");
  if (line.endsWith("\n")) throw new Error("gate: trailing newline");
  const beats = [
    "Sincerely, Margaret Thompson",
    "(your mother)",
    "P.S. 7, not 6.",
  ];
  for (const beat of beats) {
    if (!line.includes(beat)) throw new Error(`gate: missing beat ${beat}`);
  }
  if (!line.includes("Danny") || !line.includes("Sunday at 6")) {
    throw new Error("gate: missing name/time anchors");
  }
  // Second pass: ties break toward fewer bytes, so keep the line ASCII
  // (bytes == chars) and ban the field's stock gags the brief calls mild
  // (autocorrect swaps, LOL/emoji padding, generic caps shouting).
  const bytes = Buffer.byteLength(line, "utf8");
  if (bytes !== chars) throw new Error(`gate: ${bytes} bytes, want ASCII`);
  const stock = ["ducking", "LOL", "lol", "😂", "🤣", "!!!", "texting you"];
  for (const phrase of stock) {
    if (line.includes(phrase)) throw new Error(`gate: stock phrase ${phrase}`);
  }
  if (line === line.toUpperCase()) throw new Error("gate: all-caps gag");
}

function main(): void {
  assertGate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
