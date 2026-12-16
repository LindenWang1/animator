/** Locked beat timings for Short #1 — sync to VO when TTS lands. */

export type BeatId =
  | "rule"
  | "sfx"
  | "proof"
  | "locals"
  | "grind"
  | "event"
  | "win"
  | "callback"
  | "flip"
  | "button";

export type CaptionWord = {
  text: string;
  startFrame: number;
  endFrame: number;
  fullScreen?: boolean;
};

export type Beat = {
  id: BeatId;
  label: string;
  startFrame: number;
  endFrame: number;
};

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
/** 85.0s export window */
export const DURATION_FRAMES = 85 * FPS;

export const BEATS: Beat[] = [
  { id: "rule", label: "Rule", startFrame: 0, endFrame: 60 },
  { id: "sfx", label: "Signature SFX", startFrame: 60, endFrame: 150 },
  { id: "proof", label: "Proof", startFrame: 150, endFrame: 540 },
  { id: "locals", label: "Locals", startFrame: 540, endFrame: 840 },
  { id: "grind", label: "Grind", startFrame: 840, endFrame: 1260 },
  { id: "event", label: "Event", startFrame: 1260, endFrame: 1650 },
  { id: "win", label: "Win", startFrame: 1650, endFrame: 1950 },
  { id: "callback", label: "Callback", startFrame: 1950, endFrame: 2160 },
  { id: "flip", label: "Flip", startFrame: 2160, endFrame: 2400 },
  { id: "button", label: "Button", startFrame: 2400, endFrame: DURATION_FRAMES },
];

/** Rough word-by-word captions (placeholder until VO timestamps). */
export const CAPTION_WORDS: CaptionWord[] = [
  // Beat 1
  { text: "In", startFrame: 0, endFrame: 8 },
  { text: "this", startFrame: 8, endFrame: 14 },
  { text: "town,", startFrame: 14, endFrame: 22 },
  { text: "everyone", startFrame: 22, endFrame: 32 },
  { text: "trusts", startFrame: 32, endFrame: 40 },
  { text: "the", startFrame: 40, endFrame: 44 },
  { text: "autocomplete…", startFrame: 44, endFrame: 54 },
  { text: "except", startFrame: 54, endFrame: 58 },
  { text: "me.", startFrame: 58, endFrame: 60 },
  // Beat 2 — full screen SFX
  { text: "TIK", startFrame: 68, endFrame: 90, fullScreen: true },
  { text: "TIK", startFrame: 95, endFrame: 117, fullScreen: true },
  { text: "TIK", startFrame: 122, endFrame: 148, fullScreen: true },
  // Beat 3
  { text: "The", startFrame: 150, endFrame: 156 },
  { text: "cashier", startFrame: 156, endFrame: 168 },
  { text: "taps", startFrame: 168, endFrame: 176 },
  { text: '"the', startFrame: 176, endFrame: 184 },
  { text: 'usual??"', startFrame: 184, endFrame: 200 },
  { text: "—", startFrame: 200, endFrame: 205 },
  { text: "wedding", startFrame: 205, endFrame: 220 },
  { text: "cake…", startFrame: 220, endFrame: 240 },
  { text: "for", startFrame: 240, endFrame: 248 },
  { text: "a", startFrame: 248, endFrame: 252 },
  { text: "stranger.", startFrame: 252, endFrame: 275 },
  { text: "YOUR", startFrame: 295, endFrame: 320, fullScreen: true },
  { text: "EX'S", startFrame: 320, endFrame: 345, fullScreen: true },
  { text: "HOUSE", startFrame: 345, endFrame: 385, fullScreen: true },
  { text: "Nan's", startFrame: 400, endFrame: 412 },
  { text: "texts", startFrame: 412, endFrame: 424 },
  { text: "propose", startFrame: 424, endFrame: 438 },
  { text: "to", startFrame: 438, endFrame: 444 },
  { text: "the", startFrame: 444, endFrame: 450 },
  { text: "mailman.", startFrame: 450, endFrame: 470 },
  { text: "Twice.", startFrame: 480, endFrame: 500 },
  { text: "+date.", startFrame: 500, endFrame: 530 },
  // Beat 4
  { text: "Kev's", startFrame: 540, endFrame: 552 },
  { text: "breakup", startFrame: 552, endFrame: 566 },
  { text: "ends", startFrame: 566, endFrame: 576 },
  { text: "mid-word", startFrame: 576, endFrame: 596 },
  { text: "—", startFrame: 596, endFrame: 600 },
  { text: '"leave."', startFrame: 620, endFrame: 650 },
  { text: "Linda's", startFrame: 660, endFrame: 674 },
  { text: "doorbell", startFrame: 674, endFrame: 690 },
  { text: "says", startFrame: 690, endFrame: 700 },
  { text: '"come', startFrame: 700, endFrame: 710 },
  { text: "in,", startFrame: 710, endFrame: 718 },
  { text: 'felon."', startFrame: 718, endFrame: 750 },
  { text: "Nan", startFrame: 760, endFrame: 770 },
  { text: "types", startFrame: 770, endFrame: 782 },
  { text: '"love', startFrame: 782, endFrame: 792 },
  { text: 'you."', startFrame: 792, endFrame: 804 },
  { text: "→", startFrame: 804, endFrame: 812 },
  { text: '"leave', startFrame: 812, endFrame: 822 },
  { text: 'you."', startFrame: 822, endFrame: 830 },
  { text: "Seen", startFrame: 820, endFrame: 828 },
  { text: "by", startFrame: 828, endFrame: 834 },
  { text: "12.", startFrame: 834, endFrame: 840 },
  // Beat 5
  { text: "So", startFrame: 840, endFrame: 848 },
  { text: "every", startFrame: 848, endFrame: 858 },
  { text: "night", startFrame: 858, endFrame: 870 },
  { text: "I", startFrame: 870, endFrame: 876 },
  { text: "fill", startFrame: 876, endFrame: 886 },
  { text: "my", startFrame: 886, endFrame: 892 },
  { text: "notebook.", startFrame: 892, endFrame: 910 },
  { text: "No", startFrame: 910, endFrame: 918 },
  { text: "bubbles.", startFrame: 918, endFrame: 932 },
  { text: "Just", startFrame: 932, endFrame: 940 },
  { text: "ink.", startFrame: 940, endFrame: 955 },
  { text: "TIK", startFrame: 960, endFrame: 985, fullScreen: true },
  { text: "TIK", startFrame: 990, endFrame: 1015, fullScreen: true },
  { text: "TIK", startFrame: 1020, endFrame: 1045, fullScreen: true },
  { text: "Day", startFrame: 1050, endFrame: 1062 },
  { text: "by", startFrame: 1062, endFrame: 1070 },
  { text: "day.", startFrame: 1070, endFrame: 1090 },
  { text: "Full", startFrame: 1100, endFrame: 1112 },
  { text: "sentences", startFrame: 1112, endFrame: 1132 },
  { text: "only.", startFrame: 1132, endFrame: 1160 },
  // Beat 6
  { text: "Then", startFrame: 1260, endFrame: 1270 },
  { text: "the", startFrame: 1270, endFrame: 1276 },
  { text: "Town", startFrame: 1276, endFrame: 1288 },
  { text: "Speech", startFrame: 1288, endFrame: 1302 },
  { text: "Contest.", startFrame: 1302, endFrame: 1330 },
  { text: "Wi-Fi", startFrame: 1340, endFrame: 1354 },
  { text: "dies.", startFrame: 1354, endFrame: 1380 },
  { text: "Contestants", startFrame: 1390, endFrame: 1410 },
  { text: "freeze.", startFrame: 1410, endFrame: 1440 },
  { text: "The", startFrame: 1450, endFrame: 1456 },
  { text: "crowd", startFrame: 1456, endFrame: 1470 },
  { text: "laughs", startFrame: 1470, endFrame: 1486 },
  { text: "at", startFrame: 1486, endFrame: 1492 },
  { text: "the", startFrame: 1492, endFrame: 1498 },
  { text: "kid", startFrame: 1498, endFrame: 1510 },
  { text: "with", startFrame: 1510, endFrame: 1518 },
  { text: "the", startFrame: 1518, endFrame: 1524 },
  { text: "pencil.", startFrame: 1524, endFrame: 1560 },
  // Beat 7
  { text: "I", startFrame: 1650, endFrame: 1656 },
  { text: "read", startFrame: 1656, endFrame: 1668 },
  { text: "fifty", startFrame: 1668, endFrame: 1682 },
  { text: "words.", startFrame: 1682, endFrame: 1700 },
  { text: "Perfect.", startFrame: 1710, endFrame: 1735 },
  { text: "No", startFrame: 1740, endFrame: 1748 },
  { text: "bubbles.", startFrame: 1748, endFrame: 1770 },
  { text: "Just", startFrame: 1775, endFrame: 1785 },
  { text: "paper.", startFrame: 1785, endFrame: 1810 },
  { text: "50.", startFrame: 1840, endFrame: 1920, fullScreen: true },
  // Beat 8
  { text: "The", startFrame: 1950, endFrame: 1956 },
  { text: "judge", startFrame: 1956, endFrame: 1970 },
  { text: "asks", startFrame: 1970, endFrame: 1982 },
  { text: "how.", startFrame: 1982, endFrame: 2000 },
  { text: "I", startFrame: 2010, endFrame: 2016 },
  { text: "say:", startFrame: 2016, endFrame: 2028 },
  { text: "while", startFrame: 2028, endFrame: 2040 },
  { text: "you", startFrame: 2040, endFrame: 2048 },
  { text: "were", startFrame: 2048, endFrame: 2056 },
  { text: "out", startFrame: 2056, endFrame: 2066 },
  { text: "trusting", startFrame: 2066, endFrame: 2084 },
  { text: "autocomplete.", startFrame: 2084, endFrame: 2140 },
  // Beat 9
  { text: "Now", startFrame: 2160, endFrame: 2170 },
  { text: "the", startFrame: 2170, endFrame: 2176 },
  { text: "whole", startFrame: 2176, endFrame: 2188 },
  { text: "town", startFrame: 2188, endFrame: 2200 },
  { text: "buys", startFrame: 2200, endFrame: 2212 },
  { text: "notebooks.", startFrame: 2212, endFrame: 2240 },
  { text: "TIK", startFrame: 2260, endFrame: 2290, fullScreen: true },
  { text: "TIK", startFrame: 2300, endFrame: 2330, fullScreen: true },
  { text: "TIK", startFrame: 2340, endFrame: 2370, fullScreen: true },
  // Beat 10
  { text: "I", startFrame: 2400, endFrame: 2408 },
  { text: "throw", startFrame: 2408, endFrame: 2420 },
  { text: "a", startFrame: 2420, endFrame: 2426 },
  { text: "party.", startFrame: 2426, endFrame: 2440 },
  { text: "Only", startFrame: 2445, endFrame: 2456 },
  { text: "guest…", startFrame: 2456, endFrame: 2472 },
  { text: "the", startFrame: 2472, endFrame: 2480 },
  { text: "cursor,", startFrame: 2480, endFrame: 2495 },
  { text: "blinking", startFrame: 2495, endFrame: 2510 },
  { text: "alone,", startFrame: 2510, endFrame: 2522 },
  { text: "still", startFrame: 2522, endFrame: 2532 },
  { text: "trying", startFrame: 2532, endFrame: 2542 },
  { text: "to", startFrame: 2542, endFrame: 2546 },
  { text: "finish.", startFrame: 2546, endFrame: 2550 },
];

export const COLORS = {
  skyTop: "#0B1F2A",
  skyBottom: "#1A3A4A",
  duskGlow: "#3D5A6C",
  window: "#F2C14E",
  paper: "#F7F0E0",
  coral: "#E85D4C",
  bubble: "#7EE0F2",
  bubbleText: "#0B1F2A",
  jayHoodie: "#2A9D8F",
  jayBeanie: "#1B2830",
  kev: "#E07A3D",
  linda: "#7B5EA7",
  nan: "#C4A8D4",
  ground: "#243B2F",
  street: "#2C3340",
  caption: "#FFFFFF",
  captionStroke: "#000000",
} as const;
