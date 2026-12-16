import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Atmosphere, FaceFill } from "./Camera";
import { COLORS } from "../scriptBeats";

type Props = {
  timeOfDay?: "dusk" | "night" | "day";
  showSign?: boolean;
  writingWindows?: boolean;
  /** parallax intensity */
  depth?: number;
};

export const TownBg: React.FC<Props> = ({
  timeOfDay = "dusk",
  showSign = true,
  writingWindows = false,
  depth = 1,
}) => {
  const frame = useCurrentFrame();
  const far = Math.sin(frame / 50) * 6 * depth;
  const mid = Math.sin(frame / 35) * 10 * depth;
  const near = Math.sin(frame / 28) * 4 * depth;

  const sky =
    timeOfDay === "day"
      ? ["#7EC4CF", "#C5E4EA"]
      : timeOfDay === "night"
        ? [COLORS.skyTop, "#07141C"]
        : [COLORS.skyTop, COLORS.skyBottom];

  const farHills = [
    { x: -40, w: 280, h: 180, color: "#1A3040" },
    { x: 200, w: 320, h: 220, color: "#152838" },
    { x: 480, w: 300, h: 160, color: "#1C3344" },
    { x: 780, w: 360, h: 200, color: "#142430" },
  ];

  const buildings = [
    { x: 20, w: 150, h: 400, color: "#2E4A57", windows: 8 },
    { x: 190, w: 190, h: 520, color: "#345A4A", windows: 10 },
    { x: 400, w: 170, h: 360, color: "#3A4558", windows: 8 },
    { x: 590, w: 210, h: 560, color: "#2A4050", windows: 12 },
    { x: 820, w: 160, h: 440, color: "#364D5C", windows: 8 },
    { x: 960, w: 140, h: 320, color: "#2E4858", windows: 6 },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${sky[0]} 0%, ${sky[1]} 52%, ${COLORS.ground} 52%, ${COLORS.ground} 100%)`,
      }}
    >
      <Atmosphere opacity={timeOfDay === "day" ? 0.15 : 0.45} />

      {/* far hills parallax */}
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${far}px)` }}>
        {farHills.map((h, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: h.x,
              bottom: 560,
              width: h.w,
              height: h.h,
              background: h.color,
              borderRadius: "40% 40% 0 0",
              opacity: 0.7,
            }}
          />
        ))}
      </div>

      {/* mid buildings */}
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${mid}px)` }}>
        {buildings.map((b, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: b.x,
              bottom: 500,
              width: b.w,
              height: b.h,
              background: b.color,
              borderRadius: "10px 10px 0 0",
              boxShadow: "inset 0 0 0 3px rgba(0,0,0,0.18), 8px 0 20px rgba(0,0,0,0.25)",
            }}
          >
            {/* roof lip */}
            <div
              style={{
                position: "absolute",
                left: -6,
                right: -6,
                top: -10,
                height: 14,
                background: "#1A2830",
                borderRadius: 4,
              }}
            />
            {Array.from({ length: b.windows }).map((_, w) => {
              const cols = 2;
              const lit =
                writingWindows ||
                timeOfDay !== "day" ||
                (w + i) % 3 !== 0;
              const pulse = writingWindows
                ? interpolate(Math.sin(frame / 5 + w + i * 1.7), [-1, 1], [0.65, 1])
                : interpolate(Math.sin(frame / 40 + w), [-1, 1], [0.85, 1]);
              return (
                <div
                  key={w}
                  style={{
                    position: "absolute",
                    left: 16 + (w % cols) * (b.w / cols - 8),
                    top: 28 + Math.floor(w / cols) * 58,
                    width: 34,
                    height: 40,
                    borderRadius: 3,
                    background: lit ? COLORS.window : "#0E181F",
                    opacity: lit ? pulse : 0.55,
                    boxShadow: lit ? `0 0 14px ${COLORS.window}99` : undefined,
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>

      {/* street near layer */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 500,
          background: `linear-gradient(180deg, ${COLORS.street} 0%, #151A22 100%)`,
          transform: `translateX(${near}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "8%",
          right: "8%",
          bottom: 250,
          height: 8,
          background: `repeating-linear-gradient(90deg, ${COLORS.window} 0 36px, transparent 36px 72px)`,
          opacity: 0.4,
          transform: `translateX(${near * 1.4}px)`,
        }}
      />

      {/* street lamps */}
      {[160, 540, 900].map((lx, i) => (
        <div key={i} style={{ position: "absolute", left: lx, bottom: 480, transform: `translateX(${near}px)` }}>
          <div style={{ width: 10, height: 90, background: "#1B2830", margin: "0 auto" }} />
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              background: COLORS.window,
              boxShadow: `0 0 40px ${COLORS.window}`,
              margin: "-8px auto 0",
              opacity: 0.85 + Math.sin(frame / 20 + i) * 0.1,
            }}
          />
        </div>
      ))}

      {showSign && (
        <div
          style={{
            position: "absolute",
            top: 70,
            left: "50%",
            transform: `translateX(calc(-50% + ${far}px)) translateY(${Math.sin(frame / 25) * 3}px)`,
            padding: "12px 32px",
            borderRadius: 14,
            background: "#0B1F2Add",
            border: `3px solid ${COLORS.window}`,
            color: COLORS.window,
            fontFamily: "Impact, Haettenschweiler, Arial Black, sans-serif",
            fontSize: 40,
            letterSpacing: 3,
            boxShadow: `0 0 24px ${COLORS.window}55`,
            zIndex: 5,
          }}
        >
          PROMPTVALE
        </div>
      )}

      {timeOfDay !== "day" && <FaceFill strength={0.32} />}
    </AbsoluteFill>
  );
};
