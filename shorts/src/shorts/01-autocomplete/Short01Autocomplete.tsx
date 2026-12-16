import React from "react";
import { AbsoluteFill } from "remotion";
import { Captions } from "./components/Captions";
import { AllScenes } from "./components/Scenes";
import { TikAudio } from "./components/TikAudio";
import { DURATION_FRAMES, FPS, HEIGHT, WIDTH } from "./scriptBeats";

export const SHORT01_DURATION_FRAMES = DURATION_FRAMES;
export const SHORT01_FPS = FPS;
export const SHORT01_WIDTH = WIDTH;
export const SHORT01_HEIGHT = HEIGHT;

/**
 * Short #1 — In This Town, Everyone Trusts the Autocomplete
 * Visual animatic + procedural SFX. Wire AI VO at public/audio/short-01-vo.mp3 when TTS available.
 */
export const Short01Autocomplete: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0B1F2A" }}>
      <AllScenes />
      <Captions />
      <TikAudio />
    </AbsoluteFill>
  );
};
