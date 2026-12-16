import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CAPTION_WORDS, COLORS } from "../scriptBeats";

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const active = CAPTION_WORDS.filter((w) => frame >= w.startFrame && frame < w.endFrame);
  if (active.length === 0) return null;

  const full = active.find((w) => w.fullScreen);
  if (full) {
    const isFifty = full.text === "50.";
    const local = frame - full.startFrame;
    const pop = interpolate(local, [0, 3, 8], [0.85, 1.1, 1], { extrapolateRight: "clamp" });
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
            fontSize: isFifty ? 260 : 130,
            color: isFifty ? COLORS.window : COLORS.caption,
            WebkitTextStroke: `10px ${COLORS.captionStroke}`,
            paintOrder: "stroke fill",
            letterSpacing: isFifty ? 6 : 10,
            textAlign: "center",
            textShadow: "0 14px 0 rgba(0,0,0,0.45)",
            transform: `scale(${pop})`,
            maxWidth: "88%",
          }}
        >
          {full.text}
        </div>
      </AbsoluteFill>
    );
  }

  const word = active[active.length - 1];
  const local = frame - word.startFrame;
  const pop = interpolate(local, [0, 2, 5], [1, 1.08, 1], { extrapolateRight: "clamp" });

  // Safe band ~55–62% down (viral Shorts / TikTok)
  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: "58%",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          fontFamily: "Impact, Haettenschweiler, Arial Black, sans-serif",
          fontSize: 68,
          color: COLORS.caption,
          WebkitTextStroke: `6px ${COLORS.captionStroke}`,
          paintOrder: "stroke fill",
          textAlign: "center",
          maxWidth: "78%",
          lineHeight: 1.1,
          textShadow: "0 6px 0 rgba(0,0,0,0.45)",
          transform: `scale(${pop})`,
          // keep in x safe box 120–900
          marginLeft: 40,
          marginRight: 40,
        }}
      >
        {word.text}
      </div>
    </AbsoluteFill>
  );
};
