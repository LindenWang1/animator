export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION_FRAMES = 78 * FPS; // ~78s target

export const COLORS = {
  skyTop: "#0B1F2A",
  skyBottom: "#1A3A4A",
  window: "#F2C14E",
  paper: "#F7F0E0",
  coral: "#E85D4C",
  mirror: "#A8D4E8",
  caption: "#FFFFFF",
  captionStroke: "#000000",
} as const;

export type CaptionWord = { text: string; startFrame: number; endFrame: number; fullScreen?: boolean };

/** Placeholder timings until VO generated — ~78s Mad Libs. */
export const CAPTION_WORDS: CaptionWord[] = [
  { text: "In", startFrame: 0, endFrame: 8 },
  { text: "this", startFrame: 8, endFrame: 16 },
  { text: "town,", startFrame: 16, endFrame: 28 },
  { text: "everyone", startFrame: 28, endFrame: 42 },
  { text: "waves", startFrame: 42, endFrame: 54 },
  { text: "back", startFrame: 54, endFrame: 64 },
  { text: "at", startFrame: 64, endFrame: 70 },
  { text: "their", startFrame: 70, endFrame: 80 },
  { text: "reflection…", startFrame: 80, endFrame: 100 },
  { text: "except", startFrame: 100, endFrame: 110 },
  { text: "me.", startFrame: 110, endFrame: 120 },
  { text: "TIK", startFrame: 130, endFrame: 155, fullScreen: true },
  { text: "TIK", startFrame: 160, endFrame: 185, fullScreen: true },
  { text: "TIK", startFrame: 190, endFrame: 215, fullScreen: true },
  { text: "WAVE", startFrame: 280, endFrame: 320, fullScreen: true },
  { text: "FROZEN", startFrame: 360, endFrame: 420, fullScreen: true },
  { text: "0.", startFrame: 1750, endFrame: 1850, fullScreen: true },
];
