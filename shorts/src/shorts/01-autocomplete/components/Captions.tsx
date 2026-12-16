import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CAPTION_WORDS, COLORS } from "../scriptBeats";

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const active = CAPTION_WORDS.filter((w) => frame >= w.startFrame && frame < w.endFrame);
  if (active.length === 0) return null;

  const full = active.find((w) => w.fullScreen);
  if (full) {
    const isFifty = full.text === "50.";
    return (
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          pointerEvents: "none",
          zIndex: 50,
        }}
      >
        <div
          style={{
            fontFamily: "Impact, Haettenschweiler, Arial Black, sans-serif",
            fontSize: isFifty ? 280 : 140,
            color: isFifty ? COLORS.window : COLORS.caption,
            WebkitTextStroke: `8px ${COLORS.captionStroke}`,
            paintOrder: "stroke fill",
            letterSpacing: isFifty ? 8 : 12,
            textAlign: "center",
            textShadow: "0 12px 0 rgba(0,0,0,0.45)",
            transform: `scale(${1 + Math.sin(frame / 4) * 0.03})`,
          }}
        >
          {full.text}
        </div>
      </AbsoluteFill>
    );
  }

  const word = active[active.length - 1];
  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 280,
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          fontFamily: "Impact, Haettenschweiler, Arial Black, sans-serif",
          fontSize: 64,
          color: COLORS.caption,
          WebkitTextStroke: `5px ${COLORS.captionStroke}`,
          paintOrder: "stroke fill",
          textAlign: "center",
          maxWidth: "88%",
          lineHeight: 1.15,
          textShadow: "0 6px 0 rgba(0,0,0,0.4)",
        }}
      >
        {word.text}
      </div>
    </AbsoluteFill>
  );
};
