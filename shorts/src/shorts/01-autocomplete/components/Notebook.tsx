import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../scriptBeats";

type Props = {
  x: number;
  y: number;
  scale?: number;
  open?: boolean;
  lines?: number;
  /** ink lines draw in as frames advance from appearAt */
  appearAt?: number;
  glow?: boolean;
  rotate?: number;
};

/** Hero prop — cream notebook with ink continuity across beats. */
export const Notebook: React.FC<Props> = ({
  x,
  y,
  scale = 1,
  open = true,
  lines = 5,
  appearAt = 0,
  glow = false,
  rotate = 0,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - appearAt);
  const wiggle = Math.sin(frame / 7) * 2;
  const visibleLines = Math.min(lines, Math.floor(local / 8));

  if (!open) {
    return (
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          transform: `scale(${scale}) rotate(${rotate + wiggle}deg)`,
          width: 70,
          height: 90,
          background: COLORS.paper,
          borderRadius: 6,
          border: "3px solid #8B7355",
          boxShadow: glow ? `0 0 24px ${COLORS.window}` : "0 8px 0 #8B735566",
        }}
      >
        <div style={{ position: "absolute", left: 8, top: 0, bottom: 0, width: 3, background: "#C4B59A" }} />
      </div>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `scale(${scale}) rotate(${rotate + wiggle}deg)`,
        width: 220,
        height: 280,
        background: COLORS.paper,
        borderRadius: 10,
        border: "4px solid #8B7355",
        padding: "28px 22px 22px 36px",
        boxShadow: glow
          ? `0 0 36px ${COLORS.window}aa, 0 12px 0 #8B735566`
          : "0 12px 0 #8B735566",
        fontFamily: "Georgia, 'Times New Roman', serif",
        color: "#2A2218",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 14,
          top: 12,
          bottom: 12,
          width: 4,
          background: "#E85D4C88",
          borderRadius: 2,
        }}
      />
      {Array.from({ length: visibleLines }).map((_, i) => (
        <div
          key={i}
          style={{
            height: 28,
            borderBottom: "2px solid #C4B59A",
            marginBottom: 6,
            fontSize: 18,
            lineHeight: "28px",
            opacity: interpolate(local - i * 8, [0, 6], [0, 1], { extrapolateRight: "clamp" }),
            overflow: "hidden",
            whiteSpace: "nowrap",
          }}
        >
          {["Full sentences only.", "No bubbles. Just ink.", "Day by day.", "While they autocomplete,", "I finish the thought.", "Fifty words. Perfect.", "Paper > prediction.", "Promptvale, handwritten."][i % 8]}
        </div>
      ))}
      {/* pencil tip scribble */}
      <div
        style={{
          position: "absolute",
          right: 18,
          bottom: 24 + Math.sin(frame / 5) * 6,
          width: 10,
          height: 48,
          background: "#F2C14E",
          borderRadius: 2,
          transform: "rotate(-25deg)",
          boxShadow: "2px 2px 0 #0004",
        }}
      />
    </div>
  );
};

/** Ghost suggestion bubbles that bounce off the notebook and die — grind motif. */
export const RejectedBubbles: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const frame = useCurrentFrame();
  const ghosts = ["the…", "maybe…", "you should…", "send…"];
  return (
    <>
      {ghosts.map((g, i) => {
        const cycle = (frame + i * 20) % 70;
        const rising = cycle < 40;
        const opacity = rising ? cycle / 40 : Math.max(0, 1 - (cycle - 40) / 30);
        const dy = rising ? 40 - cycle : 0 - (cycle - 40);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + i * 70,
              top: y + dy,
              opacity: opacity * 0.85,
              background: `${COLORS.bubble}cc`,
              color: COLORS.bubbleText,
              padding: "8px 14px",
              borderRadius: 16,
              fontFamily: "Arial Black, sans-serif",
              fontSize: 22,
              transform: `scale(${rising ? 1 : 0.6}) rotate(${(i - 1.5) * 8}deg)`,
              textDecoration: !rising ? "line-through" : undefined,
            }}
          >
            {g}
          </div>
        );
      })}
    </>
  );
};
