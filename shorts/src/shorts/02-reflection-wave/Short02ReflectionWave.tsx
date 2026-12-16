import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BlockyPerson } from "../01-autocomplete/components/BlockyPerson";
import { Camera, FaceFill } from "../01-autocomplete/components/Camera";
import { TownBg } from "../01-autocomplete/components/TownBg";
import { CAPTION_WORDS, COLORS, DURATION_FRAMES, FPS, HEIGHT, WIDTH } from "./scriptBeats";

export const SHORT02_DURATION_FRAMES = DURATION_FRAMES;
export const SHORT02_FPS = FPS;
export const SHORT02_WIDTH = WIDTH;
export const SHORT02_HEIGHT = HEIGHT;

const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const active = CAPTION_WORDS.filter((w) => frame >= w.startFrame && frame < w.endFrame);
  if (!active.length) return null;
  const word = active[active.length - 1];
  const local = frame - word.startFrame;
  const pop = interpolate(local, [0, 2, 5], [1, 1.08, 1], { extrapolateRight: "clamp" });
  if (word.fullScreen) {
    return (
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", zIndex: 50 }}>
        <div
          style={{
            fontFamily: "Impact, Arial Black, sans-serif",
            fontSize: word.text === "0." ? 260 : 140,
            color: word.text === "FROZEN" ? COLORS.coral : COLORS.window,
            WebkitTextStroke: "10px #000",
            paintOrder: "stroke fill",
            transform: `scale(${pop})`,
          }}
        >
          {word.text}
        </div>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: "58%", zIndex: 50 }}>
      <div
        style={{
          fontFamily: "Impact, Arial Black, sans-serif",
          fontSize: 68,
          color: "#fff",
          WebkitTextStroke: "6px #000",
          paintOrder: "stroke fill",
          transform: `scale(${pop})`,
        }}
      >
        {word.text}
      </div>
    </AbsoluteFill>
  );
};

/** Mirror panel with delayed/early reflection wave. */
const Mirror: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  lagFrames?: number; // positive = late, negative = early
  waving?: boolean;
  frozenSubject?: boolean;
}> = ({ x, y, w = 280, h = 420, lagFrames = 15, waving = true, frozenSubject = false }) => {
  const frame = useCurrentFrame();
  const delayed = waving && Math.sin((frame - lagFrames) / 6) > 0.2;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: 16,
        background: `linear-gradient(160deg, ${COLORS.mirror}cc, #2A4050aa)`,
        border: "5px solid #D8EEF8",
        boxShadow: `0 0 30px ${COLORS.mirror}66, inset 0 0 40px #fff3`,
        overflow: "hidden",
      }}
    >
      {/* reflection avatar */}
      <div
        style={{
          position: "absolute",
          left: w / 2 - 50,
          bottom: 20,
          transform: `scaleX(-1) ${delayed ? "rotate(-12deg)" : ""}`,
          opacity: 0.75,
        }}
      >
        <div
          style={{
            width: 100,
            height: 160,
            background: "#2A9D8F",
            borderRadius: 12,
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -40,
              left: 15,
              width: 70,
              height: 70,
              background: "#F5D0B0",
              borderRadius: 14,
            }}
          />
          {delayed && (
            <div
              style={{
                position: "absolute",
                right: -30,
                top: 40,
                width: 40,
                height: 14,
                background: "#F5D0B0",
                borderRadius: 8,
                transform: "rotate(-30deg)",
              }}
            />
          )}
        </div>
      </div>
      {frozenSubject && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "#7EE0F233",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "Impact, sans-serif",
            fontSize: 42,
            color: COLORS.coral,
            WebkitTextStroke: "3px #000",
          }}
        >
          FROZEN
        </div>
      )}
    </div>
  );
};

const RuleScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camera duration={120} push={1.3}>
        <TownBg showSign depth={1.1} />
        <FaceFill strength={0.3} />
        <Mirror x={700} y={900} lagFrames={12} />
        <BlockyPerson id="jay" x={160} y={1150} scale={1.25} face="determined" pose="idle" />
        <div
          style={{
            position: "absolute",
            top: 200,
            left: 40,
            right: 40,
            textAlign: "center",
            fontFamily: "Impact, sans-serif",
            fontSize: 62,
            color: "#fff",
            WebkitTextStroke: "6px #000",
            paintOrder: "stroke fill",
            transform: `translateY(${Math.sin(frame / 18) * 3}px)`,
          }}
        >
          EVERYONE WAVES BACK
          <br />
          AT THEIR REFLECTION
        </div>
      </Camera>
    </AbsoluteFill>
  );
};

const SfxScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camera duration={100} push={1.28}>
        <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #1A3A4A, ${COLORS.skyTop})` }} />
        <FaceFill />
        <BlockyPerson id="jay" x={360} y={900} scale={1.7} face="determined" pose="write" holding="none" bob={12} />
        {/* sidewalk eyes-down drill */}
        <div
          style={{
            position: "absolute",
            left: 200,
            right: 200,
            bottom: 400,
            height: 20,
            background: `repeating-linear-gradient(90deg, ${COLORS.window} 0 30px, transparent 30px 60px)`,
            opacity: 0.5,
          }}
        />
        {[0, 1, 2].map((i) => {
          const hit = frame > 8 + i * 26 && frame < 28 + i * 26;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 160 + i * 280,
                top: 400,
                fontFamily: "Impact, sans-serif",
                fontSize: hit ? 110 : 70,
                color: hit ? COLORS.window : "#fff3",
                WebkitTextStroke: "6px #000",
                transform: `scale(${hit ? 1.25 : 0.9})`,
              }}
            >
              TIK
            </div>
          );
        })}
      </Camera>
    </AbsoluteFill>
  );
};

const FreezeGag: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const snap = spring({ frame, fps, config: { damping: 10, stiffness: 180 } });
  return (
    <AbsoluteFill>
      <Camera duration={90} push={1.32}>
        <TownBg timeOfDay="day" showSign={false} />
        <BlockyPerson
          id="npc"
          x={200}
          y={1100}
          scale={1.3}
          face="shock"
          pose="freeze"
          bob={0}
        />
        <Mirror x={620} y={950} frozenSubject={frame > 20} lagFrames={0} waving={frame < 20} />
        <div
          style={{
            position: "absolute",
            top: 420,
            left: "50%",
            transform: `translateX(-50%) scale(${snap})`,
            fontFamily: "Impact, sans-serif",
            fontSize: 72,
            color: COLORS.coral,
            WebkitTextStroke: "5px #000",
          }}
        >
          {frame > 20 ? "FROZEN" : "skip a wave…"}
        </div>
      </Camera>
    </AbsoluteFill>
  );
};

const LocalsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const phase = frame < 80 ? 0 : frame < 160 ? 1 : 2;
  if (phase === 0) {
    return (
      <AbsoluteFill>
        <Camera duration={80} push={1.28}>
          <AbsoluteFill style={{ background: "#1E2A32" }} />
          <BlockyPerson id="kev" x={200} y={1100} scale={1.4} face="determined" pose="tap" />
          {/* puddle */}
          <div
            style={{
              position: "absolute",
              left: 520,
              top: 1400,
              width: 280,
              height: 80,
              borderRadius: "50%",
              background: `${COLORS.mirror}99`,
              boxShadow: `0 0 30px ${COLORS.mirror}`,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 500,
              left: 80,
              right: 80,
              textAlign: "center",
              fontFamily: "Impact, sans-serif",
              fontSize: 48,
              color: "#fff",
              WebkitTextStroke: "4px #000",
            }}
          >
            Kev vs. a puddle · 20 minutes
          </div>
        </Camera>
      </AbsoluteFill>
    );
  }
  if (phase === 1) {
    return (
      <AbsoluteFill>
        <Camera duration={80} push={1.3}>
          <AbsoluteFill style={{ background: "#2A2438" }} />
          <BlockyPerson id="linda" x={160} y={1050} scale={1.4} face="shock" pose="flinch" />
          <Mirror x={580} y={900} w={320} h={480} lagFrames={-8} />
          <div
            style={{
              position: "absolute",
              top: 480,
              left: 60,
              right: 60,
              textAlign: "center",
              fontFamily: "Impact, sans-serif",
              fontSize: 44,
              color: COLORS.window,
              WebkitTextStroke: "4px #000",
            }}
          >
            bathroom mirror starts talking
          </div>
        </Camera>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <Camera duration={80} push={1.32}>
        <AbsoluteFill style={{ background: "#243028" }} />
        <BlockyPerson id="nan" x={200} y={1050} scale={1.4} holding="phone" face="smug" pose="tap" />
        <Mirror x={620} y={920} lagFrames={-18} />
        <div
          style={{
            position: "absolute",
            top: 480,
            left: 60,
            right: 60,
            textAlign: "center",
            fontFamily: "Impact, sans-serif",
            fontSize: 44,
            color: "#fff",
            WebkitTextStroke: "4px #000",
          }}
        >
          Nan’s selfie waves first
        </div>
      </Camera>
    </AbsoluteFill>
  );
};

const GrindScene: React.FC = () => (
  <AbsoluteFill>
    <Camera duration={200} push={1.22}>
      <TownBg timeOfDay="night" showSign={false} writingWindows />
      <BlockyPerson id="jay" x={360} y={1100} scale={1.4} face="determined" pose="write" bob={12} />
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 360,
          background: "#000d",
          color: COLORS.window,
          padding: "14px 28px",
          borderRadius: 12,
          fontFamily: "Impact, sans-serif",
          fontSize: 40,
          border: `3px solid ${COLORS.window}`,
        }}
      >
        EYES DOWN · DAY BY DAY
      </div>
      {/* papered phone */}
      <div
        style={{
          position: "absolute",
          right: 120,
          top: 900,
          width: 100,
          height: 160,
          background: COLORS.paper,
          borderRadius: 12,
          border: "4px solid #8B7355",
        }}
      />
    </Camera>
  </AbsoluteFill>
);

const MallEvent: React.FC = () => {
  const frame = useCurrentFrame();
  const lag = frame < 80 ? 15 : frame < 140 ? -12 : 0;
  return (
    <AbsoluteFill>
      <Camera duration={220} push={1.26}>
        <AbsoluteFill style={{ background: "linear-gradient(180deg,#3A4A5A,#1A2830)" }} />
        {/* glass corridor */}
        <Mirror x={40} y={700} w={200} h={700} lagFrames={lag} />
        <Mirror x={280} y={700} w={200} h={700} lagFrames={lag + 4} />
        <Mirror x={600} y={700} w={200} h={700} lagFrames={lag - 3} />
        <Mirror x={840} y={700} w={200} h={700} lagFrames={lag + 6} />
        <BlockyPerson id="jay" x={400} y={1200} scale={1.2} face="smug" pose="idle" bob={6} />
        {[0, 1, 2].map((i) => (
          <BlockyPerson
            key={i}
            id="npc"
            x={80 + i * 160}
            y={1300}
            scale={0.8}
            face="shock"
            bob={8}
            blinkSeed={i * 5}
          />
        ))}
        <div
          style={{
            position: "absolute",
            top: 200,
            left: 40,
            right: 40,
            textAlign: "center",
            fontFamily: "Impact, sans-serif",
            fontSize: 48,
            color: COLORS.window,
            WebkitTextStroke: "4px #000",
          }}
        >
          FOUNDERS DAY · GLASS MALL
          <br />
          {frame < 80 ? "reflections LATE" : frame < 140 ? "reflections EARLY" : "panic"}
        </div>
      </Camera>
    </AbsoluteFill>
  );
};

const WinScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camera duration={150} push={frame > 90 ? 1.1 : 1.35} hold={frame > 100}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #3D5A6C, #0B1F2A)" }} />
        <FaceFill strength={0.4} />
        <BlockyPerson id="jay" x={360} y={1000} scale={1.6} face="proud" pose="idle" />
        {frame > 90 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "Impact, sans-serif",
              fontSize: 280,
              color: COLORS.window,
              WebkitTextStroke: "12px #000",
              paintOrder: "stroke fill",
            }}
          >
            0.
          </div>
        )}
      </Camera>
    </AbsoluteFill>
  );
};

const FlipScene: React.FC = () => (
  <AbsoluteFill>
    <Camera duration={140} push={1.24}>
      <TownBg writingWindows timeOfDay="night" showSign={false} />
      <BlockyPerson id="kev" x={80} y={1200} scale={0.9} holding="notebook" />
      <BlockyPerson id="linda" x={360} y={1200} scale={0.9} holding="notebook" />
      <BlockyPerson id="nan" x={640} y={1200} scale={0.9} holding="notebook" />
      <div
        style={{
          position: "absolute",
          top: 380,
          left: "50%",
          transform: "translateX(-50%)",
          background: COLORS.coral,
          color: "#fff",
          padding: "16px 36px",
          borderRadius: 12,
          fontFamily: "Impact, sans-serif",
          fontSize: 44,
          WebkitTextStroke: "2px #000",
        }}
      >
        MIRROR-BLINDS — SOLD OUT
      </div>
    </Camera>
  </AbsoluteFill>
);

const ButtonScene: React.FC = () => {
  const frame = useCurrentFrame();
  const wave = Math.sin(frame / 6) > 0;
  return (
    <AbsoluteFill>
      <Camera duration={180} push={1.22}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%, #2A3A4A, #0B1F2A)" }} />
        <BlockyPerson id="jay" x={120} y={1150} scale={1.2} face="smug" holding="notebook" />
        <Mirror x={560} y={1000} w={340} h={500} lagFrames={0} waving={wave} />
        <div
          style={{
            position: "absolute",
            top: 420,
            left: 40,
            right: 40,
            textAlign: "center",
            fontFamily: "Impact, sans-serif",
            fontSize: 48,
            color: "#fff",
            WebkitTextStroke: "4px #000",
          }}
        >
          only guest: my reflection
          <br />
          <span style={{ color: COLORS.coral }}>I don’t wave back.</span>
        </div>
      </Camera>
    </AbsoluteFill>
  );
};

export const Short02ReflectionWave: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.skyTop }}>
      <Sequence from={0} durationInFrames={120} name="rule">
        <RuleScene />
      </Sequence>
      <Sequence from={120} durationInFrames={100} name="sfx">
        <SfxScene />
      </Sequence>
      <Sequence from={220} durationInFrames={90} name="freeze">
        <FreezeGag />
      </Sequence>
      <Sequence from={310} durationInFrames={200} name="proof-more">
        <FreezeGag />
      </Sequence>
      <Sequence from={510} durationInFrames={240} name="locals">
        <LocalsScene />
      </Sequence>
      <Sequence from={750} durationInFrames={200} name="grind">
        <GrindScene />
      </Sequence>
      <Sequence from={950} durationInFrames={200} name="grind2">
        <GrindScene />
      </Sequence>
      <Sequence from={1150} durationInFrames={220} name="mall">
        <MallEvent />
      </Sequence>
      <Sequence from={1370} durationInFrames={200} name="mall2">
        <MallEvent />
      </Sequence>
      <Sequence from={1570} durationInFrames={150} name="win">
        <WinScene />
      </Sequence>
      <Sequence from={1720} durationInFrames={140} name="callback">
        <AbsoluteFill>
          <Camera duration={140} push={1.28}>
            <AbsoluteFill style={{ background: "#152028" }} />
            <BlockyPerson id="jay" x={340} y={1000} scale={1.5} face="smug" pose="shrug" holding="notebook" />
            <div
              style={{
                position: "absolute",
                top: 480,
                left: 40,
                right: 40,
                textAlign: "center",
                fontFamily: "Impact, sans-serif",
                fontSize: 48,
                color: "#fff",
                WebkitTextStroke: "4px #000",
                lineHeight: 1.2,
              }}
            >
              while you were out
              <br />
              waving at yourself.
            </div>
          </Camera>
        </AbsoluteFill>
      </Sequence>
      <Sequence from={1860} durationInFrames={140} name="flip">
        <FlipScene />
      </Sequence>
      <Sequence from={2000} durationInFrames={DURATION_FRAMES - 2000} name="button">
        <ButtonScene />
      </Sequence>
      <Captions />
    </AbsoluteFill>
  );
};
