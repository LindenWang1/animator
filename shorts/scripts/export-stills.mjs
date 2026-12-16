#!/usr/bin/env node
/**
 * Export key storyboard stills for Short #1 (fallback if full render is heavy).
 */
import { execSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.argv[2] || "out/stills";
mkdirSync(outDir, { recursive: true });

const frames = [
  { name: "01-rule", frame: 15 },
  { name: "02-tik", frame: 95 },
  { name: "03-cashier", frame: 200 },
  { name: "04-nan-mailman", frame: 480 },
  { name: "05-kev", frame: 580 },
  { name: "06-grind", frame: 1000 },
  { name: "07-contest", frame: 1400 },
  { name: "08-fifty", frame: 1880 },
  { name: "09-flip", frame: 2280 },
  { name: "10-cursor", frame: 2480 },
];

for (const { name, frame } of frames) {
  const out = join(outDir, `${name}.jpeg`);
  console.log(`Still ${name} @ frame ${frame} → ${out}`);
  execSync(
    `npx remotion still Short01Autocomplete "${out}" --frame=${frame}`,
    { stdio: "inherit" },
  );
}

console.log("Done:", outDir);
