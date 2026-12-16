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
  /** slam = aggressive scale punch (Kev breakup) */
  slam?: boolean;
  morph?: boolean;
  subtitle?: string;
  maxWidth?: number;
  fontSize?: number;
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
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - appearAt);
  const pop = spring({
    frame: local,
    fps,
    config: slam ? { damping: 8, stiffness: 220 } : { damping: 12, stiffness: 160 },
  });
  const slamScale = slam
    ? interpolate(local, [0, 4, 10, 18], [0.2, 1.35, 0.92, 1], { extrapolateRight: "clamp" })
    : 1;
  const display = swapTo && frame >= swapAt ? swapTo : text;
  const blink = Math.floor(frame / 8) % 2 === 0;
  const swapped = Boolean(swapTo && frame >= swapAt);
  const wobble = morph ? Math.sin(frame / 5) * 3 : 0;

  if (frame < appearAt) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `scale(${pop * slamScale}) translateY(${interpolate(pop, [0, 1], [24, 0])}px) rotate(${wobble}deg)`,
        background: swapped ? "#FFB4A8" : COLORS.bubble,
        color: COLORS.bubbleText,
        padding: "16px 28px",
        borderRadius: 28,
        fontFamily: "Arial Black, Impact, sans-serif",
        fontSize,
        fontWeight: 900,
        boxShadow: slam
          ? "0 10px 0 #C44, 0 18px 40px rgba(0,0,0,0.45)"
          : "0 8px 0 #2A9BB0, 0 16px 30px rgba(0,0,0,0.35)",
        maxWidth,
        textAlign: "center",
        textDecoration: strike && !swapTo ? "line-through" : undefined,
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
            opacity: 0.75,
            color: swapped ? COLORS.coral : "#0B1F2Aaa",
          }}
        >
          {subtitle}
        </div>
      )}
      {/* caret tail */}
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

/** Soft unfinished suggestions drifting in sky — town motif. */
export const GhostSuggestions: React.FC<{ count?: number; baseY?: number }> = ({
  count = 5,
  baseY = 200,
}) => {
  const frame = useCurrentFrame();
  const words = ["the…", "you…", "maybe…", "send…", "yes…", "usual??", "love—"];
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const x = 40 + ((i * 197 + frame * (0.6 + i * 0.15)) % 1000);
        const y = baseY + Math.sin(frame / 18 + i) * 28 + (i % 3) * 50;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              padding: "10px 18px",
              borderRadius: 20,
              background: `${COLORS.bubble}44`,
              border: `2px solid ${COLORS.bubble}88`,
              color: `${COLORS.bubble}`,
              fontFamily: "Arial Black, sans-serif",
              fontSize: 26,
              opacity: 0.55,
              whiteSpace: "nowrap",
            }}
          >
            {words[i % words.length]}
            <span style={{ opacity: Math.floor(frame / 10 + i) % 2 }}>|</span>
          </div>
        );
      })}
    </>
  );
};
