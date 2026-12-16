import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../scriptBeats";

type Props = {
  kind: "???" | "!" | "seen" | "shatter" | "speed" | "clock";
  appearAt?: number;
  x?: number;
  y?: number;
};

/** Comic stickers — muted-watchable rhythm layer (one at a time, never over face). */
export const Sticker: React.FC<Props> = ({
  kind,
  appearAt = 0,
  x = 540,
  y = 360,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < appearAt) return null;
  const local = frame - appearAt;
  if (local > 50) return null;
  const pop = spring({ frame: local, fps, config: { damping: 11, stiffness: 180 } });
  const fade = interpolate(local, [0, 8, 35, 50], [0, 1, 1, 0], { extrapolateRight: "clamp" });

  if (kind === "shatter") {
    return (
      <AbsoluteFill style={{ pointerEvents: "none", opacity: fade }}>
        {Array.from({ length: 8 }).map((_, i) => {
          const ang = (i / 8) * Math.PI * 2;
          const dist = 40 + local * 6;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x + Math.cos(ang) * dist,
                top: y + Math.sin(ang) * dist,
                width: 18,
                height: 10,
                background: COLORS.bubble,
                transform: `rotate(${i * 40 + local * 8}deg) scale(${pop})`,
                opacity: 0.85,
              }}
            />
          );
        })}
      </AbsoluteFill>
    );
  }

  if (kind === "speed") {
    return (
      <AbsoluteFill style={{ pointerEvents: "none", opacity: fade }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - 80 - i * 30 - local * 4,
              top: y + i * 28,
              width: 70 + i * 20,
              height: 6,
              background: "#fff",
              borderRadius: 3,
              transform: `scaleX(${pop})`,
              opacity: 0.7 - i * 0.15,
            }}
          />
        ))}
      </AbsoluteFill>
    );
  }

  const label =
    kind === "???"
      ? "???"
      : kind === "!"
        ? "!"
        : kind === "seen"
          ? "Seen by 12"
          : kind === "clock"
            ? "⏱"
            : "";

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${pop}) rotate(${Math.sin(local / 4) * 4}deg)`,
        fontFamily: "Impact, Arial Black, sans-serif",
        fontSize: kind === "seen" ? 48 : 96,
        color: kind === "seen" ? COLORS.coral : COLORS.window,
        WebkitTextStroke: "5px #000",
        paintOrder: "stroke fill",
        opacity: fade,
        zIndex: 40,
        pointerEvents: "none",
        textShadow: "0 8px 0 rgba(0,0,0,0.35)",
      }}
    >
      {label}
    </div>
  );
};
