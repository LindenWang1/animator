import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Captions } from "./components/Captions";
import { AllScenes } from "./components/Scenes";
import { TikAudio } from "./components/TikAudio";
import { DURATION_FRAMES, FPS, HEIGHT, WIDTH } from "./scriptBeats";

export const SHORT01_DURATION_FRAMES = DURATION_FRAMES;
export const SHORT01_FPS = FPS;
export const SHORT01_WIDTH = WIDTH;
export const SHORT01_HEIGHT = HEIGHT;

const MusicBed: React.FC = () => {
  const frame = useCurrentFrame();
  // Duck harder on win silence / Fifty. (~59–61s) and keep quiet under VO
  const winDuck =
    frame >= 59.3 * FPS && frame <= 61.2 * FPS
      ? interpolate(frame, [59.3 * FPS, 59.8 * FPS, 60.8 * FPS, 61.2 * FPS], [0.14, 0.02, 0.02, 0.12], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0.12;
  return <Audio src={staticFile("audio/short-01-bed.mp3")} volume={winDuck} />;
};

/**
 * Short #1 — In This Town, Everyone Trusts the Autocomplete
 * VO: edge-tts en-US-GuyNeural @ +25% (public/audio/short-01-vo.mp3)
 * Bed: procedural lo-fi pad (cleared / original — not viral Content ID beds)
 */
export const Short01Autocomplete: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0B1F2A" }}>
      <AllScenes />
      <Captions />
      <Audio src={staticFile("audio/short-01-vo.mp3")} volume={1} />
      <MusicBed />
      <TikAudio />
    </AbsoluteFill>
  );
};
