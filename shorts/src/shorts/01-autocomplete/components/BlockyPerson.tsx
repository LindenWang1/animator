import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export type PersonId = "jay" | "kev" | "linda" | "nan" | "mailman" | "cashier" | "judge" | "npc";

type Props = {
  id: PersonId;
  x?: number;
  y?: number;
  scale?: number;
  /** idle bob amplitude */
  bob?: number;
  holding?: "notebook" | "phone" | "pencil" | "none";
  face?: "neutral" | "smug" | "shock" | "laugh" | "proud";
  flip?: boolean;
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

export const BlockyPerson: React.FC<Props> = ({
  id,
  x = 0,
  y = 0,
  scale = 1,
  bob = 6,
  holding = "none",
  face = "neutral",
  flip = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const colors = PALETTE[id];
  const bobY = Math.sin(frame / 8) * bob;
  const sway = Math.sin(frame / 14) * 2.5;
  const appear = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });

  const mouth =
    face === "laugh" ? "M28 78 Q50 98 72 78" : face === "shock" ? "M42 78 H58 V90 H42 Z" : face === "smug" || face === "proud" ? "M30 82 Q50 92 70 82" : "M32 84 H68";

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + bobY,
        transform: `scale(${scale * appear}) ${flip ? "scaleX(-1)" : ""} rotate(${sway}deg)`,
        transformOrigin: "50% 100%",
        width: 160,
        height: 280,
      }}
    >
      <svg width={160} height={280} viewBox="0 0 160 280">
        {/* legs */}
        <rect x={48} y={200} width={24} height={60} rx={6} fill="#1B2830" />
        <rect x={88} y={200} width={24} height={60} rx={6} fill="#1B2830" />
        {/* body */}
        <rect x={35} y={110} width={90} height={100} rx={14} fill={colors.body} />
        {/* beanie / hair */}
        {id === "jay" ? (
          <>
            <rect x={40} y={18} width={80} height={42} rx={12} fill={colors.accent} />
            <rect x={35} y={48} width={90} height={14} rx={4} fill={colors.accent} />
          </>
        ) : (
          <ellipse cx={80} cy={48} rx={48} ry={28} fill={colors.hair} />
        )}
        {/* head */}
        <rect x={45} y={45} width={70} height={70} rx={16} fill="#F5D0B0" />
        {/* glasses for Linda */}
        {id === "linda" && (
          <>
            <circle cx={62} cy={72} r={12} fill="none" stroke="#222" strokeWidth={3} />
            <circle cx={98} cy={72} r={12} fill="none" stroke="#222" strokeWidth={3} />
            <line x1={74} y1={72} x2={86} y2={72} stroke="#222" strokeWidth={3} />
          </>
        )}
        {/* eyes */}
        <circle cx={62} cy={72} r={5} fill="#1B2830" />
        <circle cx={98} cy={72} r={5} fill="#1B2830" />
        {/* mouth */}
        <path d={mouth} stroke="#1B2830" strokeWidth={3} fill={face === "shock" ? "#1B2830" : "none"} strokeLinecap="round" />
        {/* arms */}
        <rect
          x={12}
          y={120}
          width={22}
          height={70}
          rx={8}
          fill={colors.body}
          transform={`rotate(${Math.sin(frame / 10) * 8} 23 120)`}
        />
        <rect
          x={126}
          y={120}
          width={22}
          height={70}
          rx={8}
          fill={colors.body}
          transform={`rotate(${Math.sin(frame / 10 + 1) * -8} 137 120)`}
        />
        {/* props */}
        {holding === "notebook" && (
          <g transform={`translate(100, 160) rotate(${interpolate(Math.sin(frame / 6), [-1, 1], [-6, 6])})`}>
            <rect x={0} y={0} width={48} height={60} rx={4} fill="#F7F0E0" stroke="#8B7355" strokeWidth={3} />
            <line x1={8} y1={14} x2={40} y2={14} stroke="#C4B59A" strokeWidth={2} />
            <line x1={8} y1={24} x2={36} y2={24} stroke="#C4B59A" strokeWidth={2} />
            <line x1={8} y1={34} x2={38} y2={34} stroke="#C4B59A" strokeWidth={2} />
          </g>
        )}
        {holding === "pencil" && (
          <g transform="translate(118, 150) rotate(-25)">
            <rect x={0} y={0} width={10} height={55} rx={2} fill="#F2C14E" />
            <polygon points="0,55 10,55 5,68" fill="#E85D4C" />
          </g>
        )}
        {holding === "phone" && (
          <g transform="translate(118, 155)">
            <rect x={0} y={0} width={28} height={44} rx={4} fill="#1B2830" />
            <rect x={3} y={6} width={22} height={28} rx={2} fill="#7EE0F2" />
          </g>
        )}
      </svg>
    </div>
  );
};
