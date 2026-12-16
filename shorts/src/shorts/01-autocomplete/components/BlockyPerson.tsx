import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export type PersonId = "jay" | "kev" | "linda" | "nan" | "mailman" | "cashier" | "judge" | "npc";
export type Face = "neutral" | "determined" | "wince" | "smug" | "shock" | "laugh" | "proud" | "betray";
export type Pose = "idle" | "write" | "tap" | "flinch" | "point" | "freeze" | "shrug" | "exit";

type Props = {
  id: PersonId;
  x?: number;
  y?: number;
  scale?: number;
  bob?: number;
  holding?: "notebook" | "phone" | "pencil" | "none";
  face?: Face;
  pose?: Pose;
  flip?: boolean;
  /** delay blink phase */
  blinkSeed?: number;
  fillBoost?: boolean;
};

const PALETTE: Record<PersonId, { body: string; accent: string; hair: string }> = {
  jay: { body: "#2A9D8F", accent: "#1B2830", hair: "#1B2830" },
  kev: { body: "#E07A3D", accent: "#8B4513", hair: "#4A2C0A" },
  linda: { body: "#7B5EA7", accent: "#3D2A5C", hair: "#2A1A1A" },
  nan: { body: "#C4A8D4", accent: "#8E7AA0", hair: "#D8D8D8" },
  mailman: { body: "#3A6EA5", accent: "#F2C14E", hair: "#3A2A1A" },
  cashier: { body: "#4CAF7A", accent: "#FFFFFF", hair: "#2A1A1A" },
  judge: { body: "#2C3340", accent: "#F2C14E", hair: "#1A1A1A" },
  npc: { body: "#6B7C8A", accent: "#445566", hair: "#333333" },
};

function mouthPath(face: Face): { d: string; fill: string } {
  switch (face) {
    case "laugh":
      return { d: "M28 76 Q50 100 72 76", fill: "none" };
    case "shock":
      return { d: "M42 76 H58 V92 H42 Z", fill: "#1B2830" };
    case "wince":
      return { d: "M34 86 Q50 78 66 86", fill: "none" };
    case "proud":
    case "smug":
      return { d: "M30 80 Q50 94 70 80", fill: "none" };
    case "determined":
      return { d: "M34 84 H66", fill: "none" };
    case "betray":
      return { d: "M32 88 Q50 78 68 88", fill: "none" };
    default:
      return { d: "M34 84 H66", fill: "none" };
  }
}

function browY(face: Face): number {
  if (face === "shock" || face === "wince") return -6;
  if (face === "determined" || face === "proud") return -2;
  if (face === "betray") return 4;
  return 0;
}

export const BlockyPerson: React.FC<Props> = ({
  id,
  x = 0,
  y = 0,
  scale = 1,
  bob = 5,
  holding = "none",
  face = "neutral",
  pose = "idle",
  flip = false,
  blinkSeed = 0,
  fillBoost = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const colors = PALETTE[id];
  const appear = spring({ frame, fps, config: { damping: 18, stiffness: 140 } });

  // moving hold — never dead freeze
  const breathe = Math.sin((frame + blinkSeed) / 11) * bob;
  const sway =
    pose === "freeze"
      ? 0
      : Math.sin((frame + blinkSeed) / 16) * (pose === "write" ? 1.2 : 2.8);

  // blink every ~2.4s, 3 frames closed
  const blinkCycle = (frame + blinkSeed * 17) % 72;
  const eyeScaleY = blinkCycle >= 68 ? 0.12 : 1;

  // pose-to-pose limb angles
  let armL = Math.sin(frame / 10) * 8;
  let armR = Math.sin(frame / 10 + 1) * -8;
  let lean = 0;
  if (pose === "write") {
    armR = -35 + Math.sin(frame / 4) * 12;
    armL = 10;
    lean = 4;
  } else if (pose === "tap") {
    armR = -20 + Math.sin(frame / 3) * 18;
  } else if (pose === "flinch") {
    const f = spring({ frame, fps, config: { damping: 10, stiffness: 200 } });
    armL = interpolate(f, [0, 1], [0, -40]);
    armR = interpolate(f, [0, 1], [0, -35]);
    lean = -8;
  } else if (pose === "point") {
    armR = -70;
  } else if (pose === "freeze") {
    armL = -25;
    armR = 30;
  } else if (pose === "shrug") {
    armL = -50;
    armR = -50;
  } else if (pose === "exit") {
    lean = 18;
  }

  const mouth = mouthPath(face);
  const by = browY(face);
  const headSnap =
    face === "shock"
      ? interpolate(spring({ frame, fps, config: { damping: 9, stiffness: 180 } }), [0, 1], [-8, 0])
      : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + breathe,
        transform: `scale(${scale * appear}) ${flip ? "scaleX(-1)" : ""} rotate(${sway + lean}deg)`,
        transformOrigin: "50% 100%",
        width: 160,
        height: 280,
        filter: fillBoost ? "brightness(1.08) contrast(1.05)" : undefined,
      }}
    >
      <svg width={160} height={280} viewBox="0 0 160 280">
        {/* soft contact shadow */}
        <ellipse cx={80} cy={268} rx={48} ry={8} fill="#00000055" />
        <rect x={48} y={200} width={24} height={60} rx={6} fill="#1B2830" />
        <rect x={88} y={200} width={24} height={60} rx={6} fill="#1B2830" />
        <rect x={35} y={110} width={90} height={100} rx={14} fill={colors.body} />
        {/* subtle torso highlight */}
        <rect x={42} y={118} width={28} height={70} rx={8} fill="#ffffff22" />

        {id === "jay" ? (
          <>
            <rect x={40} y={18} width={80} height={42} rx={12} fill={colors.accent} />
            <rect x={35} y={48} width={90} height={14} rx={4} fill={colors.accent} />
            <rect x={55} y={22} width={50} height={10} rx={3} fill="#2A9D8F55" />
          </>
        ) : id === "nan" ? (
          <>
            <ellipse cx={80} cy={48} rx={50} ry={30} fill={colors.hair} />
            <path d="M30 70 Q80 110 130 70 L120 160 Q80 180 40 160 Z" fill={colors.body} opacity={0.85} />
          </>
        ) : (
          <ellipse cx={80} cy={48} rx={48} ry={28} fill={colors.hair} />
        )}

        <g transform={`translate(0 ${headSnap})`}>
          <rect x={45} y={45} width={70} height={70} rx={16} fill="#F5D0B0" />
          {/* face fill rim light */}
          <rect x={48} y={48} width={18} height={50} rx={8} fill="#ffffff33" />

          {/* brows */}
          <rect x={52} y={58 + by} width={20} height={4} rx={2} fill="#1B2830" />
          <rect x={88} y={58 + by} width={20} height={4} rx={2} fill="#1B2830" />

          {id === "linda" && (
            <>
              <circle cx={62} cy={74} r={13} fill="none" stroke="#222" strokeWidth={3} />
              <circle cx={98} cy={74} r={13} fill="none" stroke="#222" strokeWidth={3} />
              <line x1={75} y1={74} x2={85} y2={74} stroke="#222" strokeWidth={3} />
            </>
          )}

          <ellipse cx={62} cy={74} rx={6} ry={6 * eyeScaleY} fill="#1B2830" />
          <ellipse cx={98} cy={74} rx={6} ry={6 * eyeScaleY} fill="#1B2830" />
          {/* eye shine */}
          {eyeScaleY > 0.5 && (
            <>
              <circle cx={64} cy={72} r={2} fill="#fff" />
              <circle cx={100} cy={72} r={2} fill="#fff" />
            </>
          )}

          <path
            d={mouth.d}
            stroke="#1B2830"
            strokeWidth={3}
            fill={mouth.fill}
            strokeLinecap="round"
          />
        </g>

        <rect
          x={12}
          y={120}
          width={22}
          height={70}
          rx={8}
          fill={colors.body}
          transform={`rotate(${armL} 23 120)`}
        />
        <rect
          x={126}
          y={120}
          width={22}
          height={70}
          rx={8}
          fill={colors.body}
          transform={`rotate(${armR} 137 120)`}
        />

        {holding === "notebook" && (
          <g transform={`translate(100, 155) rotate(${Math.sin(frame / 6) * 5})`}>
            <rect x={0} y={0} width={48} height={60} rx={4} fill="#F7F0E0" stroke="#8B7355" strokeWidth={3} />
            <line x1={8} y1={14} x2={40} y2={14} stroke="#C4B59A" strokeWidth={2} />
            <line x1={8} y1={24} x2={36} y2={24} stroke="#C4B59A" strokeWidth={2} />
            <line x1={8} y1={34} x2={38} y2={34} stroke="#C4B59A" strokeWidth={2} />
          </g>
        )}
        {holding === "pencil" && (
          <g transform={`translate(118, 145) rotate(${-20 + Math.sin(frame / 5) * 8})`}>
            <rect x={0} y={0} width={10} height={55} rx={2} fill="#F2C14E" />
            <polygon points="0,55 10,55 5,68" fill="#E85D4C" />
          </g>
        )}
        {holding === "phone" && (
          <g transform={`translate(118, 150) rotate(${Math.sin(frame / 7) * 4})`}>
            <rect x={0} y={0} width={28} height={44} rx={4} fill="#1B2830" />
            <rect x={3} y={6} width={22} height={28} rx={2} fill="#7EE0F2" />
            <rect x={3} y={6} width={22} height={28} rx={2} fill="#7EE0F2" opacity={0.5 + Math.sin(frame / 4) * 0.3} />
          </g>
        )}
      </svg>
    </div>
  );
};
