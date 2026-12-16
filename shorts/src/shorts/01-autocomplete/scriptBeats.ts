/** VO-synced beat timings for Short #1 (edge-tts GuyNeural +25%, ~83s). */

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
/** 85.0s export — VO ~83s + button hold */
export const DURATION_FRAMES = 85 * FPS;

const f = (sec: number) => Math.round(sec * FPS);

export const BEATS: Beat[] = [
  { id: "rule", label: "Rule", startFrame: f(0), endFrame: f(3.5) },
  { id: "sfx", label: "Signature SFX", startFrame: f(3.5), endFrame: f(5.3) },
  { id: "proof", label: "Proof", startFrame: f(5.3), endFrame: f(19.0) },
  { id: "locals", label: "Locals", startFrame: f(19.0), endFrame: f(32.3) },
  { id: "grind", label: "Grind", startFrame: f(32.3), endFrame: f(42.3) },
  { id: "event", label: "Event", startFrame: f(42.3), endFrame: f(50.7) },
  { id: "win", label: "Win", startFrame: f(50.7), endFrame: f(60.5) },
  { id: "callback", label: "Callback", startFrame: f(60.5), endFrame: f(65.2) },
  { id: "flip", label: "Flip", startFrame: f(65.2), endFrame: f(73.4) },
  { id: "button", label: "Button", startFrame: f(73.4), endFrame: DURATION_FRAMES },
];

/** Word-by-word captions aligned to VO VTT (approximate syllable splits). */
export const CAPTION_WORDS: CaptionWord[] = [
  // Rule 0.1–3.51
  { text: "In", startFrame: f(0.1), endFrame: f(0.35) },
  { text: "this", startFrame: f(0.35), endFrame: f(0.6) },
  { text: "town,", startFrame: f(0.6), endFrame: f(0.95) },
  { text: "everyone", startFrame: f(0.95), endFrame: f(1.45) },
  { text: "trusts", startFrame: f(1.45), endFrame: f(1.9) },
  { text: "the", startFrame: f(1.9), endFrame: f(2.1) },
  { text: "autocomplete…", startFrame: f(2.1), endFrame: f(2.9) },
  { text: "except", startFrame: f(2.9), endFrame: f(3.25) },
  { text: "me.", startFrame: f(3.25), endFrame: f(3.5) },
  // SFX
  { text: "TIK", startFrame: f(3.55), endFrame: f(4.1), fullScreen: true },
  { text: "TIK", startFrame: f(4.15), endFrame: f(4.7), fullScreen: true },
  { text: "TIK", startFrame: f(4.75), endFrame: f(5.25), fullScreen: true },
  // Proof
  { text: "The", startFrame: f(5.3), endFrame: f(5.5) },
  { text: "cashier", startFrame: f(5.5), endFrame: f(6.0) },
  { text: "taps", startFrame: f(6.0), endFrame: f(6.4) },
  { text: '"the', startFrame: f(6.4), endFrame: f(6.7) },
  { text: 'usual??"', startFrame: f(6.7), endFrame: f(7.35) },
  { text: "wedding", startFrame: f(7.6), endFrame: f(8.2) },
  { text: "cake…", startFrame: f(8.2), endFrame: f(8.8) },
  { text: "for", startFrame: f(8.8), endFrame: f(9.1) },
  { text: "a", startFrame: f(9.1), endFrame: f(9.25) },
  { text: "stranger.", startFrame: f(9.25), endFrame: f(10.2) },
  { text: "YOUR", startFrame: f(10.5), endFrame: f(11.2), fullScreen: true },
  { text: "EX'S", startFrame: f(11.2), endFrame: f(12.0), fullScreen: true },
  { text: "HOUSE", startFrame: f(12.0), endFrame: f(13.2), fullScreen: true },
  { text: "nods.", startFrame: f(13.4), endFrame: f(14.1) },
  { text: "Nan's", startFrame: f(14.2), endFrame: f(14.7) },
  { text: "texts", startFrame: f(14.7), endFrame: f(15.2) },
  { text: "propose", startFrame: f(15.2), endFrame: f(15.8) },
  { text: "mailman.", startFrame: f(15.9), endFrame: f(16.6) },
  { text: "adds", startFrame: f(17.0), endFrame: f(17.4) },
  { text: "a", startFrame: f(17.4), endFrame: f(17.55) },
  { text: "date.", startFrame: f(17.55), endFrame: f(19.0) },
  // Locals
  { text: "Kev's", startFrame: f(19.0), endFrame: f(19.4) },
  { text: "breakup", startFrame: f(19.4), endFrame: f(20.0) },
  { text: "mid-word", startFrame: f(20.2), endFrame: f(20.9) },
  { text: '"leave."', startFrame: f(21.5), endFrame: f(22.6) },
  { text: "doorbell", startFrame: f(22.8), endFrame: f(23.5) },
  { text: "doesn't", startFrame: f(23.5), endFrame: f(24.0) },
  { text: "chime.", startFrame: f(24.0), endFrame: f(24.6) },
  { text: '"come', startFrame: f(24.9), endFrame: f(25.3) },
  { text: "in,", startFrame: f(25.3), endFrame: f(25.6) },
  { text: 'felon."', startFrame: f(25.6), endFrame: f(26.9) },
  { text: '"love', startFrame: f(27.1), endFrame: f(27.5) },
  { text: 'you."', startFrame: f(27.5), endFrame: f(28.5) },
  { text: '"leave', startFrame: f(28.7), endFrame: f(29.3) },
  { text: 'you."', startFrame: f(29.3), endFrame: f(30.6) },
  { text: "Seen", startFrame: f(30.7), endFrame: f(31.1) },
  { text: "by", startFrame: f(31.1), endFrame: f(31.4) },
  { text: "12.", startFrame: f(31.4), endFrame: f(32.3) },
  // Grind
  { text: "every", startFrame: f(32.5), endFrame: f(32.9) },
  { text: "night", startFrame: f(32.9), endFrame: f(33.4) },
  { text: "notebook.", startFrame: f(33.7), endFrame: f(34.4) },
  { text: "No", startFrame: f(34.5), endFrame: f(34.8) },
  { text: "bubbles.", startFrame: f(34.8), endFrame: f(35.9) },
  { text: "Just", startFrame: f(35.95), endFrame: f(36.3) },
  { text: "ink.", startFrame: f(36.3), endFrame: f(37.1) },
  { text: "TIK", startFrame: f(37.2), endFrame: f(37.7), fullScreen: true },
  { text: "TIK", startFrame: f(37.75), endFrame: f(38.3), fullScreen: true },
  { text: "TIK", startFrame: f(38.35), endFrame: f(38.95), fullScreen: true },
  { text: "Day", startFrame: f(39.0), endFrame: f(39.4) },
  { text: "by", startFrame: f(39.4), endFrame: f(39.7) },
  { text: "day.", startFrame: f(39.7), endFrame: f(40.4) },
  { text: "Full", startFrame: f(40.45), endFrame: f(40.8) },
  { text: "sentences", startFrame: f(40.8), endFrame: f(41.5) },
  { text: "only.", startFrame: f(41.5), endFrame: f(42.3) },
  // Event
  { text: "Town", startFrame: f(42.5), endFrame: f(42.9) },
  { text: "Speech", startFrame: f(42.9), endFrame: f(43.4) },
  { text: "Contest.", startFrame: f(43.4), endFrame: f(44.4) },
  { text: "Wi-Fi", startFrame: f(44.5), endFrame: f(45.1) },
  { text: "dies.", startFrame: f(45.1), endFrame: f(45.95) },
  { text: "freeze", startFrame: f(46.4), endFrame: f(47.0) },
  { text: "mid-suggestion.", startFrame: f(47.0), endFrame: f(48.2) },
  { text: "crowd", startFrame: f(48.4), endFrame: f(48.8) },
  { text: "laughs", startFrame: f(48.8), endFrame: f(49.3) },
  { text: "pencil.", startFrame: f(49.8), endFrame: f(50.6) },
  // Win
  { text: "open", startFrame: f(50.8), endFrame: f(51.2) },
  { text: "the", startFrame: f(51.2), endFrame: f(51.4) },
  { text: "notebook.", startFrame: f(51.4), endFrame: f(52.3) },
  { text: "Fifty", startFrame: f(52.4), endFrame: f(52.9) },
  { text: "words.", startFrame: f(52.9), endFrame: f(53.8) },
  { text: "Out", startFrame: f(53.9), endFrame: f(54.3) },
  { text: "loud.", startFrame: f(54.3), endFrame: f(55.2) },
  { text: "Perfect.", startFrame: f(55.25), endFrame: f(56.4) },
  { text: "No", startFrame: f(56.5), endFrame: f(56.8) },
  { text: "bubbles.", startFrame: f(56.8), endFrame: f(57.85) },
  { text: "Just", startFrame: f(57.95), endFrame: f(58.3) },
  { text: "paper.", startFrame: f(58.3), endFrame: f(59.25) },
  { text: "50.", startFrame: f(59.35), endFrame: f(60.5), fullScreen: true },
  // Callback
  { text: "How?", startFrame: f(60.8), endFrame: f(62.4) },
  { text: "while", startFrame: f(62.7), endFrame: f(63.1) },
  { text: "you", startFrame: f(63.1), endFrame: f(63.35) },
  { text: "were", startFrame: f(63.35), endFrame: f(63.6) },
  { text: "out", startFrame: f(63.6), endFrame: f(63.95) },
  { text: "trusting", startFrame: f(63.95), endFrame: f(64.5) },
  { text: "autocomplete.", startFrame: f(64.5), endFrame: f(65.2) },
  // Flip
  { text: "whole", startFrame: f(65.5), endFrame: f(65.9) },
  { text: "town", startFrame: f(65.9), endFrame: f(66.3) },
  { text: "buys", startFrame: f(66.3), endFrame: f(66.7) },
  { text: "notebooks.", startFrame: f(66.7), endFrame: f(67.3) },
  { text: "SOLD", startFrame: f(67.8), endFrame: f(68.4), fullScreen: true },
  { text: "OUT", startFrame: f(68.4), endFrame: f(69.0), fullScreen: true },
  { text: "OF", startFrame: f(69.0), endFrame: f(69.4), fullScreen: true },
  { text: "PAPER", startFrame: f(69.4), endFrame: f(70.3), fullScreen: true },
  { text: "TIK", startFrame: f(71.0), endFrame: f(71.6), fullScreen: true },
  { text: "TIK", startFrame: f(71.7), endFrame: f(72.3), fullScreen: true },
  { text: "TIK", startFrame: f(72.4), endFrame: f(73.3), fullScreen: true },
  // Button
  { text: "victory", startFrame: f(73.6), endFrame: f(74.2) },
  { text: "party.", startFrame: f(74.2), endFrame: f(75.3) },
  { text: "Streamers.", startFrame: f(75.4), endFrame: f(76.7) },
  { text: "Snacks.", startFrame: f(76.8), endFrame: f(78.0) },
  { text: "Only", startFrame: f(78.1), endFrame: f(78.5) },
  { text: "guest…", startFrame: f(78.5), endFrame: f(79.2) },
  { text: "cursor,", startFrame: f(79.6), endFrame: f(80.4) },
  { text: "blinking", startFrame: f(80.5), endFrame: f(81.2) },
  { text: "alone,", startFrame: f(81.3), endFrame: f(82.0) },
  { text: "still", startFrame: f(82.1), endFrame: f(82.5) },
  { text: "typing…", startFrame: f(82.5), endFrame: f(83.5) },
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
