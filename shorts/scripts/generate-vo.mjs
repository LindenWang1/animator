#!/usr/bin/env node
/**
 * Generate Short #1 VO with edge-tts (no API key).
 * Voice: en-US-GuyNeural @ +25% ≈ 1.25× deadpan young-male.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "../public/audio");
mkdirSync(outDir, { recursive: true });

const VO = `In this town, everyone trusts the autocomplete… except me.

Tik, tik, tik.

The cashier taps “the usual??” — and the machine invents a wedding cake… for a stranger. The bus flips the destination to “YOUR EX’S HOUSE,” and the whole row nods. Nan’s texts propose to the mailman. On the second send, it adds a date.

Kev’s breakup ends mid-word — “I never meant to—” and the bubble slams “leave.” Linda’s doorbell doesn’t chime. It announces: “come in, felon.” Nan types “love you.” Autocomplete posts “leave you.” Seen by twelve.

So every night I fill my notebook. No bubbles. Just ink. Tik, tik, tik. Day by day. Full sentences only.

Then the Town Speech Contest. Wi-Fi dies. Contestants freeze mid-suggestion. The crowd laughs at the kid with the pencil.

I open the notebook. Fifty words. Out loud. Perfect. No bubbles. Just paper.

Fifty.

The judge whispers, “How?” I say: while you were out trusting autocomplete.

Now the whole town buys notebooks. Shop signs rewrite themselves: “SOLD OUT OF PAPER.” Windows glow — every house going tik, tik, tik.

I throw a victory party. Streamers. Snacks. Only guest… the autocomplete cursor, blinking on an empty chair, still trying to finish my sentence.`;

const textPath = join(outDir, "short-01-vo.txt");
const mp3Path = join(outDir, "short-01-vo.mp3");
writeFileSync(textPath, VO);

const edge = `${process.env.HOME}/.local/bin/edge-tts`;
execFileSync(
  edge,
  [
    "--voice",
    "en-US-GuyNeural",
    "--rate",
    "+25%",
    "--write-media",
    mp3Path,
    "--write-subtitles",
    join(outDir, "short-01-vo.vtt"),
    "-f",
    textPath,
  ],
  { stdio: "inherit" },
);

console.log("Wrote", mp3Path);
