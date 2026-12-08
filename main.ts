#!/usr/bin/env node
// Purpose: emit the houseplant review line into a file for the make.fun entry.
// The text is kept verbatim in ENTRY, sanity-checked (code-point length within
// 1..199, one single line, no surrounding whitespace) and then dropped as UTF-8
// into <MAKEFUN_OUTPUT_DIR>/entry.txt (fallback /output) with mode 0644 and no
// trailing newline. Nothing is ever written to the process working directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Buffer } from "node:buffer";

const ENTRY =
  "I watched you carry a full watering can past my brown-edged leaves this morning and set it down at the sink, where you watered the dish rack.";

const MIN_POINTS = 1;
const MAX_POINTS = 199;
const FILE_NAME = "entry.txt";
const DEFAULT_DIR = "/output";

function countCodePoints(s: string): number {
  let total = 0;
  for (const _ of s) total++;
  return total;
}

function assertSingleLine(s: string): void {
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (c === 0x0a || c === 0x0d) {
      throw new Error("ENTRY is not a single line (newline at index " + i + ")");
    }
  }
}

function assertNoEdgeWhitespace(s: string): void {
  if (s !== s.trim()) {
    throw new Error("ENTRY has leading or trailing whitespace");
  }
}

function validate(s: string): number {
  if (s.length === 0) throw new Error("ENTRY is empty");
  const points = countCodePoints(s);
  if (points < MIN_POINTS || points > MAX_POINTS) {
    throw new Error(
      "ENTRY must be " + MIN_POINTS + "-" + MAX_POINTS + " code points, got " + points,
    );
  }
  assertSingleLine(s);
  assertNoEdgeWhitespace(s);
  return points;
}

function resolveOutDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  return configured && configured.length > 0 ? configured : DEFAULT_DIR;
}

function run(): void {
  const points = validate(ENTRY);
  const dir = resolveOutDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, FILE_NAME);
  writeFileSync(target, ENTRY, { encoding: "utf8", mode: 0o644 });
  const bytes = Buffer.byteLength(ENTRY, "utf8");
  process.stdout.write(
    [
      "code points: " + points,
      "bytes: " + bytes,
      "path: " + target,
    ].join("\n") + "\n",
  );
}

run();