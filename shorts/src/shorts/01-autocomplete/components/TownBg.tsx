import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../scriptBeats";

type Props = {
  timeOfDay?: "dusk" | "night" | "day";
  showSign?: boolean;
  writingWindows?: boolean;
};

export const TownBg: React.FC<Props> = ({
  timeOfDay = "dusk",
  showSign = true,
  writingWindows = false,
}) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 40) * 8;
  const sky =
    timeOfDay === "day"
      ? ["#6EB5C0", "#B8D9E0"]
      : timeOfDay === "night"
        ? [COLORS.skyTop, "#07141C"]
        : [COLORS.skyTop, COLORS.skyBottom];

  const buildings = [
    { x: 40, w: 160, h: 420, color: "#2E4A57" },
    { x: 220, w: 200, h: 520, color: "#345A4A" },
    { x: 450, w: 180, h: 380, color: "#3A4558" },
    { x: 660, w: 220, h: 560, color: "#2A4050" },
    { x: 900, w: 150, h: 440, color: "#364D5C" },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${sky[0]} 0%, ${sky[1]} 55%, ${COLORS.ground} 55%, ${COLORS.ground} 100%)`,
      }}
    >
      {/* soft atmosphere */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 50% 30%, ${COLORS.duskGlow}55 0%, transparent 60%)`,
          opacity: timeOfDay === "day" ? 0.3 : 0.7,
        }}
      />
      {/* floating suggestion ghosts */}
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 80 + i * 220 + drift * (i % 2 === 0 ? 1 : -1),
            top: 180 + Math.sin(frame / 20 + i) * 20,
            width: 90,
            height: 36,
            borderRadius: 18,
            background: `${COLORS.bubble}33`,
            border: `2px solid ${COLORS.bubble}66`,
            opacity: 0.5,
          }}
        />
      ))}
      {buildings.map((b, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: b.x,
            bottom: 520,
            width: b.w,
            height: b.h,
            background: b.color,
            borderRadius: "12px 12px 0 0",
            boxShadow: "inset 0 0 0 3px rgba(0,0,0,0.15)",
            transform: `translateY(${Math.sin(frame / 50 + i) * 3}px)`,
          }}
        >
          {/* windows */}
          {Array.from({ length: 8 }).map((_, w) => {
            const lit = writingWindows || (w + i) % 3 !== 0;
            const pulse = writingWindows
              ? interpolate(Math.sin(frame / 6 + w + i), [-1, 1], [0.7, 1])
              : 1;
            return (
              <div
                key={w}
                style={{
                  position: "absolute",
                  left: 18 + (w % 2) * (b.w / 2 - 10),
                  top: 30 + Math.floor(w / 2) * 70,
                  width: 36,
                  height: 44,
                  borderRadius: 4,
                  background: lit ? COLORS.window : "#152028",
                  opacity: lit ? pulse : 0.5,
                  boxShadow: lit ? `0 0 12px ${COLORS.window}88` : undefined,
                }}
              />
            );
          })}
        </div>
      ))}
      {/* street */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 520,
          background: `linear-gradient(180deg, ${COLORS.street} 0%, #1A2028 100%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "10%",
          right: "10%",
          bottom: 260,
          height: 10,
          background: `repeating-linear-gradient(90deg, ${COLORS.window} 0 40px, transparent 40px 80px)`,
          opacity: 0.35,
        }}
      />
      {showSign && (
        <div
          style={{
            position: "absolute",
            top: 80,
            left: "50%",
            transform: `translateX(-50%) translateY(${Math.sin(frame / 25) * 4}px)`,
            padding: "14px 36px",
            borderRadius: 16,
            background: "#0B1F2Acc",
            border: `3px solid ${COLORS.window}`,
            color: COLORS.window,
            fontFamily: "Impact, Haettenschweiler, Arial Black, sans-serif",
            fontSize: 42,
            letterSpacing: 2,
          }}
        >
          PROMPTVALE
        </div>
      )}
    </AbsoluteFill>
  );
};
