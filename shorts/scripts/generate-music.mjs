#!/usr/bin/env node
/**
 * Soft procedural lo-fi bed via ffmpeg (cleared / original — not Content ID viral beds).
 * Quiet pad under VO; duck handled in Remotion volume curve.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "../public/audio");
mkdirSync(outDir, { recursive: true });
const out = join(outDir, "short-01-bed.mp3");

// Soft sine chord pad + gentle noise tick — ~85s, low level
const filter = [
  "sine=frequency=110:duration=85",
  "sine=frequency=164.81:duration=85",
  "sine=frequency=220:duration=85",
  "anoisesrc=color=pink:amplitude=0.015:duration=85",
].join(",");

execFileSync(
  "ffmpeg",
  [
    "-y",
    "-f",
    "lavfi",
    "-i",
    "sine=frequency=110:duration=85",
    "-f",
    "lavfi",
    "-i",
    "sine=frequency=164.81:duration=85",
    "-f",
    "lavfi",
    "-i",
    "sine=frequency=220:duration=85",
    "-f",
    "lavfi",
    "-i",
    "anoisesrc=color=pink:amplitude=0.02:duration=85",
    "-filter_complex",
    "[0][1][2][3]amix=inputs=4:normalize=0,volume=0.12,afade=t=in:st=0:d=1.5,afade=t=out:st=82:d=3",
    "-c:a",
    "libmp3lame",
    "-q:a",
    "5",
    out,
  ],
  { stdio: "inherit" },
);

console.log("Wrote", out);
