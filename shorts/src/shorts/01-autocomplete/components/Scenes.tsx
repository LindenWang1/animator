import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from "remotion";
import { COLORS } from "../scriptBeats";
import { AutocompleteBubble, GhostSuggestions } from "./Bubble";
import { BlockyPerson } from "./BlockyPerson";
import { Notebook, RejectedBubbles } from "./Notebook";
import { TownBg } from "./TownBg";

const SceneShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>{children}</AbsoluteFill>
);

const Sting: React.FC<{ text: string; appearAt?: number; color?: string }> = ({
  text,
  appearAt = 0,
  color = COLORS.window,
}) => {
  const frame = useCurrentFrame();
  if (frame < appearAt) return null;
  const local = frame - appearAt;
  const scale = interpolate(local, [0, 6, 20], [0.6, 1.15, 1], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        top: 420,
        left: 60,
        right: 60,
        textAlign: "center",
        fontFamily: "Impact, Haettenschweiler, Arial Black, sans-serif",
        fontSize: 64,
        color,
        WebkitTextStroke: "5px #000",
        paintOrder: "stroke fill",
        transform: `scale(${scale})`,
        zIndex: 30,
        textShadow: "0 8px 0 rgba(0,0,0,0.4)",
      }}
    >
      {text}
    </div>
  );
};

export const RuleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const push = interpolate(frame, [0, 60], [1, 1.1], { extrapolateRight: "clamp" });
  return (
    <SceneShell>
      <div style={{ transform: `scale(${push})`, transformOrigin: "50% 35%", height: "100%" }}>
        <TownBg showSign />
        <GhostSuggestions count={6} baseY={260} />
      </div>
      <BlockyPerson id="jay" x={160} y={1180} scale={1.25} holding="none" face="smug" />
      <Notebook x={620} y={1280} scale={1.1} open lines={3} glow />
      <div
        style={{
          position: "absolute",
          top: 200,
          left: 48,
          right: 48,
          textAlign: "center",
          fontFamily: "Impact, Arial Black, sans-serif",
          fontSize: 70,
          color: "#fff",
          WebkitTextStroke: "6px #000",
          paintOrder: "stroke fill",
          lineHeight: 1.08,
          transform: `translateY(${Math.sin(frame / 20) * 4}px)`,
        }}
      >
        EVERYONE TRUSTS
        <br />
        AUTOCOMPLETE
      </div>
    </SceneShell>
  );
};

export const SfxScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneShell>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #1A3A4A, ${COLORS.skyTop})` }} />
      <Notebook x={280} y={720} scale={2.2} open lines={6} appearAt={0} glow />
      <BlockyPerson id="jay" x={40} y={1280} scale={1.1} holding="pencil" bob={12} face="proud" />
      {[0, 1, 2].map((i) => {
        const hit = frame > 8 + i * 28 && frame < 30 + i * 28;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 160 + i * 280,
              top: 420,
              fontFamily: "Impact, sans-serif",
              fontSize: hit ? 96 : 64,
              color: hit ? COLORS.window : "#ffffff33",
              WebkitTextStroke: hit ? "6px #000" : "3px #0006",
              transform: `scale(${hit ? 1.25 : 0.9}) rotate(${hit ? -6 + i * 4 : 0}deg)`,
              transition: "none",
            }}
          >
            TIK
          </div>
        );
      })}
    </SceneShell>
  );
};

export const ProofScene: React.FC = () => {
  const frame = useCurrentFrame();
  const phase = frame < 135 ? 0 : frame < 270 ? 1 : 2;

  if (phase === 0) {
    return (
      <SceneShell>
        <AbsoluteFill style={{ background: "linear-gradient(180deg,#3A4A52,#2A3A42)" }} />
        <div
          style={{
            position: "absolute",
            left: 60,
            right: 60,
            top: 860,
            height: 320,
            background: "#5C4033",
            borderRadius: 18,
            boxShadow: "0 12px 0 #2A1A10",
          }}
        />
        <BlockyPerson id="cashier" x={140} y={1000} scale={1.25} holding="phone" face="smug" />
        <BlockyPerson id="jay" x={700} y={1080} scale={1.05} face="shock" />
        <Notebook x={880} y={1400} scale={0.55} open={false} />
        <AutocompleteBubble text='the usual??' x={220} y={680} appearAt={8} showCursor morph />
        {frame > 55 && (
          <div
            style={{
              position: "absolute",
              left: 640,
              top: 620 + Math.sin(frame / 4) * 14,
              fontSize: 120,
              transform: `scale(${interpolate(frame, [55, 75], [0.1, 1], { extrapolateRight: "clamp" })}) rotate(${(frame - 55) * 4}deg)`,
              filter: "drop-shadow(0 12px 0 #0005)",
            }}
          >
            💒🍰
          </div>
        )}
        <Sting text="FOR A STRANGER" appearAt={70} color={COLORS.coral} />
      </SceneShell>
    );
  }

  if (phase === 1) {
    const local = frame - 135;
    return (
      <SceneShell>
        <AbsoluteFill style={{ background: "linear-gradient(180deg,#5A7A8A,#2C3340)" }} />
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            top: 980,
            height: 520,
            background: "#E85D4C",
            borderRadius: 48,
            transform: `translateX(${Math.sin(frame / 10) * 10}px)`,
            boxShadow: "inset 0 -40px 0 #C44",
          }}
        />
        {[0, 1, 2].map((i) => (
          <BlockyPerson
            key={i}
            id="npc"
            x={120 + i * 200}
            y={1080}
            scale={0.95}
            face="neutral"
            bob={4}
            flip={i === 1}
          />
        ))}
        <BlockyPerson id="jay" x={780} y={1100} scale={1} face="shock" />
        <div
          style={{
            position: "absolute",
            top: 520,
            left: "50%",
            transform: `translateX(-50%) rotate(${Math.sin(frame / 8) * 2}deg)`,
            background: COLORS.window,
            color: "#000",
            padding: "20px 44px",
            borderRadius: 14,
            fontFamily: "Impact, sans-serif",
            fontSize: 52,
            boxShadow: "0 8px 0 #0006",
          }}
        >
          {local > 25 ? "YOUR EX'S HOUSE" : "NEXT STOP…"}
        </div>
        {local > 40 &&
          [0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 160 + i * 200,
                top: 1000 + Math.sin(frame / 4 + i) * 6,
                fontSize: 40,
              }}
            >
              😐👍
            </div>
          ))}
      </SceneShell>
    );
  }

  const local = frame - 270;
  return (
    <SceneShell>
      <TownBg timeOfDay="day" showSign={false} />
      <BlockyPerson id="nan" x={140} y={1100} scale={1.25} holding="phone" face="smug" />
      <BlockyPerson id="mailman" x={640} y={1100} scale={1.25} face="shock" />
      <AutocompleteBubble text="marry me?" x={160} y={720} appearAt={8} showCursor />
      {local > 70 && (
        <AutocompleteBubble
          text="marry me?"
          x={200}
          y={860}
          appearAt={0}
          showCursor
          subtitle="+ Saturday?"
          fontSize={32}
        />
      )}
    </SceneShell>
  );
};

export const LocalsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const phase = frame < 100 ? 0 : frame < 205 ? 1 : 2;

  if (phase === 0) {
    return (
      <SceneShell>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 40% 40%, #3A2A32, #1E2A32)" }} />
        <BlockyPerson id="kev" x={160} y={1000} scale={1.45} holding="phone" face="shock" />
        <BlockyPerson id="npc" x={680} y={1020} scale={1.3} face="laugh" flip />
        <AutocompleteBubble text="I never meant to—" x={80} y={680} appearAt={4} maxWidth={480} />
        <AutocompleteBubble text="leave." x={520} y={860} appearAt={45} slam fontSize={56} />
        {frame > 55 && (
          <div
            style={{
              position: "absolute",
              left: 480,
              top: 760,
              fontSize: 80,
              transform: `scale(${interpolate(frame, [55, 70], [1.4, 1], { extrapolateRight: "clamp" })})`,
            }}
          >
            💔
          </div>
        )}
      </SceneShell>
    );
  }

  if (phase === 1) {
    const pulse = 18 + Math.sin(frame / 3) * 10;
    return (
      <SceneShell>
        <AbsoluteFill style={{ background: "#2A2438" }} />
        <div
          style={{
            position: "absolute",
            left: 260,
            top: 880,
            width: 560,
            height: 680,
            background: "#4A3A2A",
            borderRadius: 22,
            boxShadow: `0 0 ${pulse}px ${COLORS.coral}`,
          }}
        />
        <BlockyPerson id="linda" x={400} y={1080} scale={1.35} face="shock" bob={10} />
        <AutocompleteBubble text="come in, felon" x={280} y={680} appearAt={8} slam fontSize={40} />
        <div
          style={{
            position: "absolute",
            left: 500,
            top: 840,
            width: 90,
            height: 90,
            borderRadius: 45,
            background: COLORS.coral,
            boxShadow: `0 0 ${pulse}px ${COLORS.coral}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 40,
          }}
        >
          🔔
        </div>
      </SceneShell>
    );
  }

  return (
    <SceneShell>
      <AbsoluteFill style={{ background: "linear-gradient(180deg,#2A4030,#1A2818)" }} />
      <BlockyPerson id="nan" x={340} y={980} scale={1.55} holding="phone" face="shock" />
      <AutocompleteBubble
        text="love you"
        x={300}
        y={680}
        appearAt={4}
        swapTo="leave you"
        swapAt={35}
        fontSize={48}
      />
      <Sting text="Seen by 12" appearAt={55} color={COLORS.coral} />
    </SceneShell>
  );
};

export const GrindScene: React.FC = () => {
  const frame = useCurrentFrame();
  const dayNight = Math.floor(frame / 70) % 2 === 0 ? "night" : "day";
  return (
    <SceneShell>
      <TownBg timeOfDay={dayNight} showSign={false} />
      <BlockyPerson id="jay" x={120} y={1100} scale={1.35} holding="pencil" bob={14} face="proud" />
      <Notebook x={520} y={980} scale={1.45} open lines={8} appearAt={0} glow />
      <RejectedBubbles x={480} y={720} />
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 340,
          background: "#000d",
          color: COLORS.window,
          padding: "14px 28px",
          borderRadius: 14,
          fontFamily: "Impact, sans-serif",
          fontSize: 44,
          border: `3px solid ${COLORS.window}`,
        }}
      >
        DAY {1 + Math.floor(frame / 70)} · INK ONLY
      </div>
    </SceneShell>
  );
};

export const EventScene: React.FC = () => {
  const frame = useCurrentFrame();
  const wifiDead = frame > 80;
  return (
    <SceneShell>
      <AbsoluteFill style={{ background: "linear-gradient(180deg,#241038,#0B1F2A)" }} />
      <div
        style={{
          position: "absolute",
          left: 70,
          right: 70,
          top: 760,
          height: 220,
          background: "#5C4033",
          borderRadius: 18,
          boxShadow: wifiDead ? "0 0 20px #F2C14E33" : "0 0 50px #F2C14E88",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 180,
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: "Impact, sans-serif",
          fontSize: 54,
          color: COLORS.window,
          WebkitTextStroke: "4px #000",
          textAlign: "center",
          width: "90%",
        }}
      >
        TOWN SPEECH CONTEST
      </div>
      <div
        style={{
          position: "absolute",
          top: 280,
          right: 100,
          fontSize: 70,
          opacity: wifiDead ? 0.35 : 1,
          transform: wifiDead ? "rotate(-12deg)" : undefined,
        }}
      >
        {wifiDead ? "📶❌" : "📶"}
      </div>
      <BlockyPerson id="npc" x={120} y={980} scale={1} face={wifiDead ? "shock" : "proud"} bob={wifiDead ? 0 : 6} />
      <BlockyPerson id="npc" x={340} y={980} scale={1} face={wifiDead ? "shock" : "smug"} flip bob={wifiDead ? 0 : 6} />
      {wifiDead && (
        <>
          <AutocompleteBubble text="I would like to…" x={60} y={620} appearAt={0} strike />
          <AutocompleteBubble text="um…" x={400} y={680} appearAt={10} strike />
        </>
      )}
      <BlockyPerson
        id="jay"
        x={640}
        y={900}
        scale={1.3}
        holding="pencil"
        face={frame > 200 ? "smug" : "neutral"}
        bob={8}
      />
      <Notebook x={860} y={1180} scale={0.7} open={false} glow={frame > 200} />
      {frame > 200 && (
        <Sting text="HA — KID WITH A PENCIL" appearAt={0} color="#fff" />
      )}
    </SceneShell>
  );
};

export const WinScene: React.FC = () => {
  const frame = useCurrentFrame();
  const words = Math.min(50, Math.floor(frame / 3));
  const silence = frame > 175 && frame < 195;
  return (
    <SceneShell>
      <AbsoluteFill
        style={{
          background: silence
            ? "#050A0E"
            : "radial-gradient(circle at 50% 40%, #3D5A6C, #0B1F2A)",
        }}
      />
      {!silence && (
        <>
          <BlockyPerson id="jay" x={120} y={980} scale={1.5} holding="none" face="proud" bob={8} />
          <Notebook x={520} y={900} scale={1.6} open lines={Math.ceil(words / 7)} appearAt={0} glow />
        </>
      )}
      {frame > 190 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontFamily: "Impact, sans-serif",
              fontSize: 280,
              color: COLORS.window,
              WebkitTextStroke: "12px #000",
              paintOrder: "stroke fill",
              transform: `scale(${interpolate(frame, [190, 212], [0.35, 1], { extrapolateRight: "clamp" })})`,
              textShadow: "0 16px 0 #0008",
            }}
          >
            50.
          </div>
        </div>
      )}
    </SceneShell>
  );
};

export const CallbackScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneShell>
      <AbsoluteFill style={{ background: "#152028" }} />
      <GhostSuggestions count={3} baseY={240} />
      <BlockyPerson id="judge" x={120} y={1020} scale={1.4} face="shock" />
      <BlockyPerson id="jay" x={560} y={1000} scale={1.4} holding="notebook" face="smug" />
      <AutocompleteBubble text="How?" x={160} y={760} appearAt={8} />
      {frame > 70 && (
        <div
          style={{
            position: "absolute",
            left: 48,
            right: 48,
            top: 480,
            textAlign: "center",
            fontFamily: "Impact, sans-serif",
            fontSize: 52,
            color: "#fff",
            WebkitTextStroke: "5px #000",
            paintOrder: "stroke fill",
            lineHeight: 1.15,
            transform: `scale(${interpolate(frame, [70, 85], [0.85, 1], { extrapolateRight: "clamp" })})`,
          }}
        >
          while you were out
          <br />
          trusting autocomplete.
        </div>
      )}
    </SceneShell>
  );
};

export const FlipScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneShell>
      <TownBg writingWindows showSign={false} timeOfDay="night" />
      <BlockyPerson id="kev" x={40} y={1220} scale={0.85} holding="notebook" />
      <BlockyPerson id="linda" x={280} y={1220} scale={0.85} holding="notebook" />
      <BlockyPerson id="nan" x={520} y={1220} scale={0.85} holding="notebook" />
      <BlockyPerson id="mailman" x={760} y={1220} scale={0.85} holding="notebook" />
      <div
        style={{
          position: "absolute",
          top: 360,
          left: "50%",
          transform: `translateX(-50%) rotate(${Math.sin(frame / 12) * 2}deg)`,
          background: COLORS.coral,
          color: "#fff",
          padding: "18px 40px",
          borderRadius: 14,
          fontFamily: "Impact, sans-serif",
          fontSize: 48,
          WebkitTextStroke: "2px #000",
          boxShadow: "0 10px 0 #0006",
          textAlign: "center",
        }}
      >
        {frame > 80 ? "SOLD OUT OF PAPER" : "NOTEBOOKS"}
      </div>
    </SceneShell>
  );
};

export const ButtonScene: React.FC = () => {
  const frame = useCurrentFrame();
  const blink = Math.floor(frame / 9) % 2 === 0;
  // caret still trying to finish a sentence
  const ghost = "congratula—";
  const typed = ghost.slice(0, Math.min(ghost.length, Math.floor(frame / 8)));
  return (
    <SceneShell>
      <AbsoluteFill
        style={{
          background: "radial-gradient(circle at 50% 42%, #2A3A4A, #0B1F2A)",
        }}
      />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 70 + i * 160,
            top: 160 + Math.sin(frame / 14 + i) * 24,
            width: 18,
            height: 90,
            background: i % 2 ? COLORS.coral : COLORS.bubble,
            borderRadius: 4,
            opacity: 0.55,
          }}
        />
      ))}
      {/* snacks table */}
      <div
        style={{
          position: "absolute",
          left: 120,
          right: 120,
          top: 980,
          height: 120,
          background: "#3A2A20",
          borderRadius: 16,
        }}
      />
      <BlockyPerson id="jay" x={100} y={1120} scale={1.15} face="smug" holding="notebook" />
      {/* empty chair */}
      <div
        style={{
          position: "absolute",
          left: 620,
          top: 1180,
          width: 160,
          height: 140,
          background: "#2A3038",
          borderRadius: "16px 16px 8px 8px",
          border: "4px solid #1A2028",
          boxShadow: "0 10px 0 #0005",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 660,
          top: 1080,
          fontFamily: "Georgia, monospace",
          fontSize: 160,
          color: COLORS.bubble,
          opacity: blink ? 1 : 0.08,
          textShadow: `0 0 40px ${COLORS.bubble}`,
          fontWeight: 700,
        }}
      >
        |
      </div>
      <div
        style={{
          position: "absolute",
          left: 560,
          top: 1360,
          fontFamily: "Arial Black, sans-serif",
          fontSize: 32,
          color: COLORS.bubble,
          opacity: 0.9,
        }}
      >
        {typed}
        <span style={{ opacity: blink ? 1 : 0 }}>|</span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 560,
          top: 1410,
          fontFamily: "Impact, sans-serif",
          fontSize: 34,
          color: "#fff",
          WebkitTextStroke: "3px #000",
        }}
      >
        still typing…
      </div>
      <Sting text="ONLY GUEST" appearAt={20} />
    </SceneShell>
  );
};

export const AllScenes: React.FC = () => {
  return (
    <>
      <Sequence from={0} durationInFrames={60} name="rule">
        <RuleScene />
      </Sequence>
      <Sequence from={60} durationInFrames={90} name="sfx">
        <SfxScene />
      </Sequence>
      <Sequence from={150} durationInFrames={390} name="proof">
        <ProofScene />
      </Sequence>
      <Sequence from={540} durationInFrames={300} name="locals">
        <LocalsScene />
      </Sequence>
      <Sequence from={840} durationInFrames={420} name="grind">
        <GrindScene />
      </Sequence>
      <Sequence from={1260} durationInFrames={390} name="event">
        <EventScene />
      </Sequence>
      <Sequence from={1650} durationInFrames={300} name="win">
        <WinScene />
      </Sequence>
      <Sequence from={1950} durationInFrames={210} name="callback">
        <CallbackScene />
      </Sequence>
      <Sequence from={2160} durationInFrames={240} name="flip">
        <FlipScene />
      </Sequence>
      <Sequence from={2400} durationInFrames={150} name="button">
        <ButtonScene />
      </Sequence>
    </>
  );
};
