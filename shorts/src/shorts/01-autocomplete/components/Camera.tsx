import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

type Props = {
  children: React.ReactNode;
  /** frames of local plate (duration) */
  duration: number;
  /** push strength: scale end (1.2–1.35 typical) */
  push?: number;
  /** horizontal parallax drift in px */
  driftX?: number;
  /** vertical settle */
  driftY?: number;
  /** start slightly zoomed already */
  startScale?: number;
  /** punch-in mid plate (frame local) */
  punchAt?: number;
  hold?: boolean;
};

/**
 * Slow push-in + soft parallax — viral town-rule camera default.
 * Every plate should use this (or hold=true after a punch).
 */
export const Camera: React.FC<Props> = ({
  children,
  duration,
  push = 1.34,
  driftX = 22,
  driftY = 14,
  startScale = 1,
  punchAt,
  hold = false,
}) => {
  const frame = useCurrentFrame();
  const t = Math.min(1, Math.max(0, frame / Math.max(1, duration - 1)));
  const eased = Easing.out(Easing.cubic)(t);

  let scale = hold
    ? startScale
    : interpolate(eased, [0, 1], [startScale, push]);

  if (punchAt != null && frame >= punchAt) {
    const p = Math.min(1, (frame - punchAt) / 5);
    scale *= interpolate(p, [0, 0.4, 1], [1, 1.12, 1.06]);
  }

  const x = hold ? Math.sin(frame / 40) * 2 : interpolate(eased, [0, 1], [0, driftX]);
  const y = hold ? Math.sin(frame / 33) * 1.5 : interpolate(eased, [0, 1], [0, -driftY]);

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${x}px, ${y}px) scale(${scale})`,
        transformOrigin: "50% 42%",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Soft face fill vignette so night plates don't crush luma */
export const FaceFill: React.FC<{ strength?: number }> = ({ strength = 0.35 }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 55%, rgba(255,220,180,${strength}) 0%, transparent 55%)`,
      pointerEvents: "none",
      mixBlendMode: "soft-light",
    }}
  />
);

/** Depth fog / atmospheric haze */
export const Atmosphere: React.FC<{ color?: string; opacity?: number }> = ({
  color = "#3D5A6C",
  opacity = 0.25,
}) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 30%, ${color} 0%, transparent 65%)`,
      opacity,
      pointerEvents: "none",
    }}
  />
);
