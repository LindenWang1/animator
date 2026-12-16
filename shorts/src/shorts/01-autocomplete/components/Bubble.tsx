import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../scriptBeats";

type Props = {
  text: string;
  x: number;
  y: number;
  appearAt?: number;
  showCursor?: boolean;
  strike?: boolean;
  swapTo?: string;
  swapAt?: number;
  slam?: boolean;
  morph?: boolean;
  subtitle?: string;
  maxWidth?: number;
  fontSize?: number;
  shatterAt?: number;
};

export const AutocompleteBubble: React.FC<Props> = ({
  text,
  x,
  y,
  appearAt = 0,
  showCursor = false,
  strike = false,
  swapTo,
  swapAt = 0,
  slam = false,
  morph = false,
  subtitle,
  maxWidth = 520,
  fontSize = 36,
  shatterAt,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < appearAt) return null;
  if (shatterAt != null && frame >= shatterAt + 12) return null;

  const local = Math.max(0, frame - appearAt);
  const pop = spring({
    frame: local,
    fps,
    config: slam ? { damping: 8, stiffness: 240 } : { damping: 12, stiffness: 170 },
  });
  const slamScale = slam
    ? interpolate(local, [0, 3, 8, 16], [0.15, 1.4, 0.9, 1], { extrapolateRight: "clamp" })
    : 1;

  let shatterScale = 1;
  let shatterOpacity = 1;
  if (shatterAt != null && frame >= shatterAt) {
    const s = frame - shatterAt;
    shatterScale = interpolate(s, [0, 12], [1, 1.6], { extrapolateRight: "clamp" });
    shatterOpacity = interpolate(s, [0, 12], [1, 0], { extrapolateRight: "clamp" });
  }

  const display = swapTo && frame >= swapAt ? swapTo : text;
  const blink = Math.floor(frame / 8) % 2 === 0;
  const swapped = Boolean(swapTo && frame >= swapAt);
  const wobble = morph ? Math.sin(frame / 4) * 4 : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `scale(${pop * slamScale * shatterScale}) translateY(${interpolate(pop, [0, 1], [28, 0])}px) rotate(${wobble}deg)`,
        background: swapped ? "#FFB4A8" : COLORS.bubble,
        color: COLORS.bubbleText,
        padding: "16px 28px",
        borderRadius: 28,
        fontFamily: "Arial Black, Impact, sans-serif",
        fontSize,
        fontWeight: 900,
        boxShadow: slam
          ? "0 10px 0 #C44, 0 18px 40px rgba(0,0,0,0.5)"
          : `0 8px 0 #2A9BB0, 0 0 24px ${COLORS.bubble}66`,
        maxWidth,
        textAlign: "center",
        textDecoration: strike ? "line-through" : undefined,
        opacity: shatterOpacity,
        zIndex: 20,
      }}
    >
      <span style={swapped ? { color: COLORS.coral } : undefined}>{display}</span>
      {showCursor && (
        <span style={{ marginLeft: 4, opacity: blink ? 1 : 0, color: COLORS.coral }}>|</span>
      )}
      {subtitle && (
        <div
          style={{
            marginTop: 8,
            fontSize: Math.max(16, fontSize * 0.45),
            fontFamily: "Arial, sans-serif",
            fontWeight: 700,
            opacity: 0.8,
            color: swapped ? COLORS.coral : "#0B1F2Aaa",
          }}
        >
          {subtitle}
        </div>
      )}
      <div
        style={{
          position: "absolute",
          left: 36,
          bottom: -14,
          width: 0,
          height: 0,
          borderLeft: "12px solid transparent",
          borderRight: "12px solid transparent",
          borderTop: `14px solid ${swapped ? "#FFB4A8" : COLORS.bubble}`,
        }}
      />
    </div>
  );
};

export const GhostSuggestions: React.FC<{ count?: number; baseY?: number }> = ({
  count = 5,
  baseY = 200,
}) => {
  const frame = useCurrentFrame();
  const words = ["the…", "you…", "maybe…", "send…", "yes…", "usual??", "love—"];
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const x = 40 + ((i * 197 + frame * (0.85 + i * 0.12)) % 1000);
        const y = baseY + Math.sin(frame / 16 + i) * 32 + (i % 3) * 48;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              padding: "10px 18px",
              borderRadius: 20,
              background: `${COLORS.bubble}55`,
              border: `2px solid ${COLORS.bubble}aa`,
              color: COLORS.bubble,
              fontFamily: "Arial Black, sans-serif",
              fontSize: 26,
              opacity: 0.65,
              whiteSpace: "nowrap",
              boxShadow: `0 0 16px ${COLORS.bubble}44`,
            }}
          >
            {words[i % words.length]}
            <span style={{ opacity: Math.floor(frame / 9 + i) % 2 }}>|</span>
          </div>
        );
      })}
    </>
  );
};
