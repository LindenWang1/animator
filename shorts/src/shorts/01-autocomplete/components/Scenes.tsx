import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from "remotion";
import { COLORS } from "../scriptBeats";
import { AutocompleteBubble, GhostSuggestions } from "./Bubble";
import { BlockyPerson } from "./BlockyPerson";
import { Camera, FaceFill } from "./Camera";
import { Notebook, RejectedBubbles } from "./Notebook";
import { Sticker } from "./Stickers";
import { TownBg } from "./TownBg";

const Shell: React.FC<{
  children: React.ReactNode;
  dur: number;
  push?: number;
  driftX?: number;
  punchAt?: number;
  startScale?: number;
}> = ({ children, dur, push = 1.32, driftX = 18, punchAt, startScale = 1 }) => (
  <AbsoluteFill>
    <Camera
      duration={dur}
      push={push}
      driftX={driftX}
      punchAt={punchAt}
      startScale={startScale}
    >
      {children}
    </Camera>
  </AbsoluteFill>
);

const TitleCard: React.FC<{ lines: string[]; top?: number }> = ({ lines, top = 180 }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 48,
        right: 48,
        textAlign: "center",
        fontFamily: "Impact, Arial Black, sans-serif",
        fontSize: 68,
        color: "#fff",
        WebkitTextStroke: "7px #000",
        paintOrder: "stroke fill",
        lineHeight: 1.05,
        transform: `translateY(${Math.sin(frame / 18) * 3}px)`,
        zIndex: 15,
      }}
    >
      {lines.map((l) => (
        <div key={l}>{l}</div>
      ))}
    </div>
  );
};

const WorldSting: React.FC<{ text: string; appearAt?: number; color?: string }> = ({
  text,
  appearAt = 0,
  color = COLORS.window,
}) => {
  const frame = useCurrentFrame();
  if (frame < appearAt) return null;
  const local = frame - appearAt;
  const scale = interpolate(local, [0, 5, 16], [0.55, 1.12, 1], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        top: 400,
        left: 50,
        right: 50,
        textAlign: "center",
        fontFamily: "Impact, Arial Black, sans-serif",
        fontSize: 58,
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

/* ——— Beat plates (denser ~1.2–1.8s) ——— */

const RuleWide: React.FC = () => (
  <Shell dur={40} push={1.22}>
    <TownBg showSign depth={1.2} />
    <GhostSuggestions count={7} baseY={240} />
    <BlockyPerson id="jay" x={140} y={1180} scale={1.15} face="determined" holding="none" pose="idle" />
    <Notebook x={640} y={1260} scale={1.05} open lines={2} glow />
    <TitleCard lines={["EVERYONE TRUSTS", "AUTOCOMPLETE"]} />
  </Shell>
);

const RuleCU: React.FC = () => (
  <Shell dur={20} push={1.35} driftX={8}>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #1A3A4A, ${COLORS.skyTop})` }} />
    <FaceFill strength={0.4} />
    <BlockyPerson id="jay" x={300} y={720} scale={2.1} face="smug" pose="idle" holding="notebook" />
    <GhostSuggestions count={3} baseY={200} />
  </Shell>
);

const SfxWrite: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Shell dur={90} push={1.2}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, #243E50, ${COLORS.skyTop})` }} />
      <FaceFill strength={0.35} />
      <Notebook x={200} y={640} scale={2.4} open lines={7} appearAt={0} glow />
      <BlockyPerson id="jay" x={20} y={1280} scale={1.05} holding="pencil" pose="write" face="determined" bob={10} />
      {[0, 1, 2].map((i) => {
        const hit = frame > 8 + i * 26 && frame < 28 + i * 26;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 140 + i * 280,
              top: 380,
              fontFamily: "Impact, sans-serif",
              fontSize: hit ? 110 : 70,
              color: hit ? COLORS.window : "#ffffff44",
              WebkitTextStroke: hit ? "7px #000" : "3px #0006",
              transform: `scale(${hit ? 1.3 : 0.85}) rotate(${hit ? -8 + i * 5 : 0}deg)`,
            }}
          >
            TIK
          </div>
        );
      })}
      <Sticker kind="speed" appearAt={10} x={700} y={900} />
    </Shell>
  );
};

const CashierTap: React.FC = () => (
  <Shell dur={55} push={1.24}>
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#3A4A52,#222E34)" }} />
    <FaceFill strength={0.25} />
    <div
      style={{
        position: "absolute",
        left: 50,
        right: 50,
        top: 900,
        height: 300,
        background: "#5C4033",
        borderRadius: 16,
        boxShadow: "0 14px 0 #2A1A10",
      }}
    />
    <BlockyPerson id="cashier" x={120} y={980} scale={1.3} holding="phone" pose="tap" face="smug" />
    <BlockyPerson id="jay" x={720} y={1100} scale={1} face="wince" holding="none" />
    <Notebook x={900} y={1420} scale={0.5} open={false} />
    <AutocompleteBubble text='the usual??' x={200} y={660} appearAt={4} showCursor morph />
  </Shell>
);

const CakeDrop: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Shell dur={50} push={1.3} driftX={6}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg,#3A4A52,#222E34)" }} />
      <BlockyPerson id="cashier" x={100} y={1000} scale={1.2} holding="phone" face="proud" />
      <BlockyPerson id="npc" x={700} y={1080} scale={1.1} face="shock" blinkSeed={3} />
      <div
        style={{
          position: "absolute",
          left: 420,
          top: 520 + Math.sin(frame / 3) * 10,
          fontSize: 130,
          transform: `scale(${interpolate(frame, [0, 12], [0.2, 1], { extrapolateRight: "clamp" })}) rotate(${frame * 3}deg)`,
          filter: "drop-shadow(0 14px 0 #0005)",
        }}
      >
        💒🍰
      </div>
      <WorldSting text="FOR A STRANGER" appearAt={8} color={COLORS.coral} />
      <Sticker kind="???" appearAt={14} x={820} y={700} />
    </Shell>
  );
};

const BusBoard: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Shell dur={50} push={1.22}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg,#5A7A8A,#2C3340)" }} />
      <div
        style={{
          position: "absolute",
          left: 30,
          right: 30,
          top: 1000,
          height: 500,
          background: "#E85D4C",
          borderRadius: 44,
          transform: `translateX(${Math.sin(frame / 9) * 8}px)`,
          boxShadow: "inset 0 -36px 0 #C44",
        }}
      />
      {[0, 1, 2].map((i) => (
        <BlockyPerson
          key={i}
          id="npc"
          x={100 + i * 200}
          y={1100}
          scale={0.95}
          face="neutral"
          bob={3 + i}
          blinkSeed={i * 11}
          flip={i === 1}
        />
      ))}
      <BlockyPerson id="jay" x={780} y={1120} scale={1} face="wince" />
      <div
        style={{
          position: "absolute",
          top: 500,
          left: "50%",
          transform: `translateX(-50%) rotate(${Math.sin(frame / 7) * 2}deg)`,
          background: COLORS.window,
          color: "#000",
          padding: "18px 40px",
          borderRadius: 12,
          fontFamily: "Impact, sans-serif",
          fontSize: 48,
          boxShadow: "0 8px 0 #0006",
        }}
      >
        {frame > 18 ? "YOUR EX'S HOUSE" : "NEXT STOP…"}
      </div>
    </Shell>
  );
};

const BusNod: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Shell dur={45} push={1.28}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg,#4A6A7A,#2C3340)" }} />
      {[0, 1, 2, 3].map((i) => (
        <BlockyPerson
          key={i}
          id="npc"
          x={80 + i * 220}
          y={1050 + Math.sin(frame / 4 + i * 0.9) * 10}
          scale={1.05}
          face="neutral"
          bob={0}
          blinkSeed={i * 7}
        />
      ))}
      <WorldSting text="EVERYONE NODS" appearAt={4} />
      <Sticker kind="!" appearAt={10} x={900} y={600} />
    </Shell>
  );
};

const NanPropose: React.FC = () => (
  <Shell dur={55} push={1.24}>
    <TownBg timeOfDay="day" showSign={false} depth={0.8} />
    <BlockyPerson id="nan" x={120} y={1080} scale={1.3} holding="phone" pose="tap" face="smug" />
    <BlockyPerson id="mailman" x={640} y={1080} scale={1.3} face="shock" />
    <AutocompleteBubble text="marry me?" x={140} y={700} appearAt={4} showCursor />
  </Shell>
);

const NanDate: React.FC = () => (
  <Shell dur={50} push={1.3}>
    <TownBg timeOfDay="day" showSign={false} />
    <BlockyPerson id="nan" x={140} y={1100} scale={1.25} holding="phone" face="proud" />
    <BlockyPerson id="mailman" x={660} y={1100} scale={1.25} face="shock" pose="flinch" />
    <AutocompleteBubble text="marry me?" x={160} y={680} appearAt={0} showCursor subtitle="+ Saturday 7pm?" />
    <Sticker kind="!" appearAt={8} x={880} y={720} />
  </Shell>
);

const KevMid: React.FC = () => (
  <Shell dur={45} push={1.22}>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 40% 40%, #3A2A32, #1A2228)" }} />
    <FaceFill strength={0.3} />
    <BlockyPerson id="kev" x={140} y={980} scale={1.5} holding="phone" face="determined" pose="tap" />
    <BlockyPerson id="npc" x={700} y={1000} scale={1.35} face="neutral" flip />
    <AutocompleteBubble text="I never meant to—" x={60} y={660} appearAt={2} maxWidth={500} />
  </Shell>
);

const KevSlam: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Shell dur={50} push={1.32} driftX={6}>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 40% 40%, #3A2A32, #1A2228)" }} />
      <BlockyPerson id="kev" x={140} y={980} scale={1.5} holding="phone" face="shock" pose="flinch" />
      <BlockyPerson id="npc" x={720} y={1000} scale={1.35} face="laugh" flip pose="exit" />
      <AutocompleteBubble text="leave." x={480} y={820} appearAt={2} slam fontSize={64} />
      {frame > 8 && (
        <div
          style={{
            position: "absolute",
            left: 460,
            top: 700,
            fontSize: 90,
            transform: `scale(${interpolate(frame, [8, 20], [1.5, 1], { extrapolateRight: "clamp" })})`,
          }}
        >
          💔
        </div>
      )}
      <Sticker kind="shatter" appearAt={6} x={560} y={860} />
    </Shell>
  );
};

const LindaDoor: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 16 + Math.sin(frame / 3) * 12;
  return (
    <Shell dur={55} push={1.26}>
      <AbsoluteFill style={{ background: "#241E32" }} />
      <FaceFill strength={0.28} />
      <div
        style={{
          position: "absolute",
          left: 250,
          top: 860,
          width: 560,
          height: 700,
          background: "#4A3A2A",
          borderRadius: 20,
          boxShadow: `0 0 ${pulse}px ${COLORS.coral}`,
        }}
      />
      <BlockyPerson id="linda" x={400} y={1060} scale={1.4} face="shock" pose="flinch" bob={12} />
      <AutocompleteBubble text="come in, felon" x={260} y={660} appearAt={4} slam fontSize={40} />
      <div
        style={{
          position: "absolute",
          left: 500,
          top: 820,
          width: 88,
          height: 88,
          borderRadius: 44,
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
    </Shell>
  );
};

const NanLeave: React.FC = () => (
  <Shell dur={55} push={1.3}>
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#2A4030,#152018)" }} />
    <FaceFill strength={0.3} />
    <BlockyPerson id="nan" x={320} y={920} scale={1.7} holding="phone" face="betray" pose="tap" />
    <AutocompleteBubble text="love you" x={280} y={640} appearAt={2} swapTo="leave you" swapAt={22} fontSize={50} />
    <Sticker kind="seen" appearAt={32} x={540} y={420} />
  </Shell>
);

const GrindNight: React.FC = () => (
  <Shell dur={70} push={1.2}>
    <TownBg timeOfDay="night" showSign={false} depth={1.1} />
    <BlockyPerson id="jay" x={100} y={1080} scale={1.4} holding="pencil" pose="write" face="determined" bob={12} />
    <Notebook x={500} y={960} scale={1.5} open lines={6} appearAt={0} glow />
    <RejectedBubbles x={460} y={700} />
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 320,
        background: "#000d",
        color: COLORS.window,
        padding: "12px 24px",
        borderRadius: 12,
        fontFamily: "Impact, sans-serif",
        fontSize: 40,
        border: `3px solid ${COLORS.window}`,
      }}
    >
      NIGHT · INK ONLY
    </div>
    <Sticker kind="speed" appearAt={8} x={800} y={1100} />
  </Shell>
);

const GrindDay: React.FC = () => (
  <Shell dur={70} push={1.22}>
    <TownBg timeOfDay="day" showSign={false} />
    <BlockyPerson id="jay" x={120} y={1080} scale={1.35} holding="pencil" pose="write" face="proud" bob={10} />
    <Notebook x={520} y={940} scale={1.45} open lines={8} appearAt={0} glow />
    <RejectedBubbles x={480} y={680} />
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 320,
        background: "#000c",
        color: COLORS.window,
        padding: "12px 24px",
        borderRadius: 12,
        fontFamily: "Impact, sans-serif",
        fontSize: 40,
        border: `3px solid ${COLORS.window}`,
      }}
    >
      DAY BY DAY
    </div>
  </Shell>
);

const GrindTik: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Shell dur={90} push={1.18}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #1A3040, ${COLORS.skyTop})` }} />
      <Notebook x={240} y={700} scale={2.1} open lines={8} glow />
      <BlockyPerson id="jay" x={40} y={1260} scale={1.1} pose="write" holding="pencil" face="determined" />
      {[0, 1, 2].map((i) => {
        const hit = frame > 6 + i * 24 && frame < 24 + i * 24;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 160 + i * 280,
              top: 400,
              fontFamily: "Impact, sans-serif",
              fontSize: hit ? 120 : 72,
              color: hit ? COLORS.window : "#fff3",
              WebkitTextStroke: "6px #000",
              transform: `scale(${hit ? 1.25 : 0.9})`,
            }}
          >
            TIK
          </div>
        );
      })}
    </Shell>
  );
};

const ContestStage: React.FC = () => (
  <Shell dur={60} push={1.2}>
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#2A1440,#0B1F2A)" }} />
    <FaceFill strength={0.2} />
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: 780,
        height: 200,
        background: "#5C4033",
        borderRadius: 16,
        boxShadow: "0 0 50px #F2C14E66",
      }}
    />
    <TitleCard lines={["TOWN SPEECH", "CONTEST"]} top={160} />
    <BlockyPerson id="npc" x={140} y={980} scale={1} face="proud" pose="point" blinkSeed={2} />
    <BlockyPerson id="npc" x={380} y={980} scale={1} face="smug" flip blinkSeed={5} />
    <BlockyPerson id="jay" x={680} y={940} scale={1.2} holding="pencil" face="determined" />
  </Shell>
);

const WifiDies: React.FC = () => (
  <Shell dur={70} push={1.26}>
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#1A1028,#0B1F2A)" }} />
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: 780,
        height: 200,
        background: "#5C4033",
        borderRadius: 16,
        opacity: 0.7,
      }}
    />
    <div style={{ position: "absolute", top: 280, right: 100, fontSize: 80 }}>📶❌</div>
    <BlockyPerson id="npc" x={120} y={980} scale={1} face="shock" pose="freeze" bob={0} />
    <BlockyPerson id="npc" x={360} y={980} scale={1} face="shock" pose="freeze" bob={0} flip />
    <AutocompleteBubble text="I would like to…" x={40} y={600} appearAt={0} strike shatterAt={25} />
    <AutocompleteBubble text="um…" x={420} y={680} appearAt={8} strike shatterAt={30} />
    <Sticker kind="shatter" appearAt={25} x={220} y={640} />
    <WorldSting text="WI-FI DIES" appearAt={4} color={COLORS.coral} />
  </Shell>
);

const CrowdLaugh: React.FC = () => (
  <Shell dur={70} push={1.3}>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 70% 40%, #3A2060, #0B1F2A)" }} />
    {/* spotlight */}
    <div
      style={{
        position: "absolute",
        left: 520,
        top: 400,
        width: 420,
        height: 900,
        background: "radial-gradient(ellipse at 50% 20%, #F2C14E55 0%, transparent 70%)",
        pointerEvents: "none",
      }}
    />
    <BlockyPerson id="jay" x={560} y={900} scale={1.45} holding="pencil" face="smug" pose="idle" bob={8} />
    <Notebook x={820} y={1200} scale={0.75} open={false} glow />
    {[0, 1, 2].map((i) => (
      <BlockyPerson
        key={i}
        id="npc"
        x={40 + i * 160}
        y={1280}
        scale={0.85}
        face="laugh"
        bob={8 + i}
        blinkSeed={i * 9}
      />
    ))}
    <WorldSting text="HA — KID WITH A PENCIL" appearAt={6} />
  </Shell>
);

const WinRead: React.FC = () => {
  const frame = useCurrentFrame();
  const words = Math.min(40, Math.floor(frame / 2.5));
  return (
    <Shell dur={100} push={1.2}>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #4A6A7A, #0B1F2A)" }} />
      <FaceFill strength={0.4} />
      <BlockyPerson id="jay" x={80} y={960} scale={1.45} face="proud" pose="write" holding="none" />
      <Notebook x={480} y={860} scale={1.65} open lines={Math.ceil(words / 6)} appearAt={0} glow />
    </Shell>
  );
};

const WinFifty: React.FC = () => {
  const frame = useCurrentFrame();
  const silence = frame < 18;
  return (
    <AbsoluteFill style={{ background: silence ? "#05080C" : "radial-gradient(circle at 50% 45%, #3D5A6C, #0B1F2A)" }}>
      <Camera duration={70} hold={silence} push={1.15} startScale={1.05}>
        {!silence && (
          <>
            <BlockyPerson id="jay" x={200} y={1100} scale={1.3} face="proud" holding="notebook" />
            <FaceFill strength={0.45} />
          </>
        )}
        {frame >= 18 && (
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
                transform: `scale(${interpolate(frame, [18, 38], [0.3, 1], { extrapolateRight: "clamp" })})`,
                textShadow: "0 18px 0 #0008",
              }}
            >
              50.
            </div>
          </div>
        )}
      </Camera>
    </AbsoluteFill>
  );
};

const CallbackHow: React.FC = () => (
  <Shell dur={50} push={1.22}>
    <AbsoluteFill style={{ background: "#152028" }} />
    <FaceFill strength={0.3} />
    <BlockyPerson id="judge" x={100} y={1000} scale={1.45} face="shock" />
    <BlockyPerson id="jay" x={580} y={1000} scale={1.4} holding="notebook" face="smug" />
    <AutocompleteBubble text="How?" x={140} y={740} appearAt={4} />
  </Shell>
);

const CallbackLine: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Shell dur={70} push={1.28}>
      <AbsoluteFill style={{ background: "#152028" }} />
      <GhostSuggestions count={4} baseY={220} />
      <BlockyPerson id="jay" x={340} y={980} scale={1.55} holding="notebook" face="smug" pose="shrug" />
      <div
        style={{
          position: "absolute",
          left: 40,
          right: 40,
          top: 460,
          textAlign: "center",
          fontFamily: "Impact, sans-serif",
          fontSize: 52,
          color: "#fff",
          WebkitTextStroke: "5px #000",
          paintOrder: "stroke fill",
          lineHeight: 1.15,
          transform: `scale(${interpolate(frame, [0, 12], [0.8, 1], { extrapolateRight: "clamp" })})`,
        }}
      >
        while you were out
        <br />
        trusting autocomplete.
      </div>
    </Shell>
  );
};

const FlipShop: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Shell dur={80} push={1.2}>
      <TownBg writingWindows showSign={false} timeOfDay="night" depth={1.3} />
      <BlockyPerson id="kev" x={40} y={1220} scale={0.85} holding="notebook" pose="write" blinkSeed={1} />
      <BlockyPerson id="linda" x={280} y={1220} scale={0.85} holding="notebook" pose="write" blinkSeed={4} />
      <BlockyPerson id="nan" x={520} y={1220} scale={0.85} holding="notebook" pose="write" blinkSeed={7} />
      <BlockyPerson id="mailman" x={760} y={1220} scale={0.85} holding="notebook" pose="write" blinkSeed={2} />
      <div
        style={{
          position: "absolute",
          top: 340,
          left: "50%",
          transform: `translateX(-50%) rotate(${Math.sin(frame / 11) * 2}deg)`,
          background: COLORS.coral,
          color: "#fff",
          padding: "16px 36px",
          borderRadius: 12,
          fontFamily: "Impact, sans-serif",
          fontSize: 46,
          WebkitTextStroke: "2px #000",
          boxShadow: "0 10px 0 #0006",
          textAlign: "center",
        }}
      >
        {frame > 35 ? "SOLD OUT OF PAPER" : "NOTEBOOKS"}
      </div>
    </Shell>
  );
};

const FlipTik: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Shell dur={70} push={1.18}>
      <TownBg writingWindows timeOfDay="night" showSign={false} />
      {[0, 1, 2].map((i) => {
        const hit = frame > 5 + i * 20 && frame < 22 + i * 20;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 140 + i * 280,
              top: 500,
              fontFamily: "Impact, sans-serif",
              fontSize: hit ? 110 : 70,
              color: hit ? COLORS.window : "#fff3",
              WebkitTextStroke: "6px #000",
              transform: `scale(${hit ? 1.2 : 0.9})`,
            }}
          >
            TIK
          </div>
        );
      })}
    </Shell>
  );
};

const CursorCloseup: React.FC = () => {
  const frame = useCurrentFrame();
  const blink = Math.floor(frame / 9) % 2 === 0;
  return (
    <Shell dur={70} push={1.4} startScale={1.15}>
      <AbsoluteFill style={{ background: "#0B1F2A" }} />
      <div
        style={{
          position: "absolute",
          left: 420,
          top: 700,
          fontFamily: "Georgia, monospace",
          fontSize: 260,
          color: COLORS.bubble,
          opacity: blink ? 1 : 0.08,
          textShadow: `0 0 60px ${COLORS.bubble}`,
        }}
      >
        |
      </div>
      <div
        style={{
          position: "absolute",
          left: 280,
          top: 1100,
          fontFamily: "Arial Black, sans-serif",
          fontSize: 42,
          color: COLORS.bubble,
        }}
      >
        congratula—
      </div>
      <WorldSting text="still typing…" appearAt={10} color={COLORS.bubble} />
    </Shell>
  );
};

const ButtonParty: React.FC = () => {
  const frame = useCurrentFrame();
  const blink = Math.floor(frame / 9) % 2 === 0;
  const ghost = "congratula—";
  const typed = ghost.slice(0, Math.min(ghost.length, Math.floor(frame / 7)));
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%, #2A3A4A, #0B1F2A)" }}>
      <Camera duration={150} push={1.2} driftX={10}>
        <FaceFill strength={0.25} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 70 + i * 160,
              top: 150 + Math.sin(frame / 13 + i) * 22,
              width: 16,
              height: 88,
              background: i % 2 ? COLORS.coral : COLORS.bubble,
              borderRadius: 4,
              opacity: 0.55,
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            left: 100,
            right: 100,
            top: 980,
            height: 110,
            background: "#3A2A20",
            borderRadius: 14,
          }}
        />
        <BlockyPerson id="jay" x={80} y={1120} scale={1.2} face="smug" holding="notebook" pose="idle" />
        <div
          style={{
            position: "absolute",
            left: 620,
            top: 1160,
            width: 170,
            height: 150,
            background: "#2A3038",
            borderRadius: "16px 16px 8px 8px",
            border: "4px solid #1A2028",
            boxShadow: "0 10px 0 #0005",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 670,
            top: 1050,
            fontFamily: "Georgia, monospace",
            fontSize: 170,
            color: COLORS.bubble,
            opacity: blink ? 1 : 0.06,
            textShadow: `0 0 48px ${COLORS.bubble}`,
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
            fontSize: 34,
            color: COLORS.bubble,
          }}
        >
          {typed}
          <span style={{ opacity: blink ? 1 : 0 }}>|</span>
        </div>
        <div
          style={{
            position: "absolute",
            left: 560,
            top: 1415,
            fontFamily: "Impact, sans-serif",
            fontSize: 36,
            color: "#fff",
            WebkitTextStroke: "3px #000",
          }}
        >
          still typing…
        </div>
        <WorldSting text="ONLY GUEST" appearAt={12} />
      </Camera>
    </AbsoluteFill>
  );
};

/**
 * Dense plate timeline synced to edge-tts VO (~83s) + button hold → 85s.
 * Median plate ~1.3–1.7s; hard cuts on named verbs.
 */
export const AllScenes: React.FC = () => (
  <>
    {/* Rule 0–3.5s */}
    <Sequence from={0} durationInFrames={70} name="rule-wide">
      <RuleWide />
    </Sequence>
    <Sequence from={70} durationInFrames={35} name="rule-cu">
      <RuleCU />
    </Sequence>
    {/* SFX 3.5–5.3s */}
    <Sequence from={105} durationInFrames={54} name="sfx">
      <SfxWrite />
    </Sequence>
    {/* Proof 5.3–19s */}
    <Sequence from={159} durationInFrames={70} name="cashier">
      <CashierTap />
    </Sequence>
    <Sequence from={229} durationInFrames={80} name="cake">
      <CakeDrop />
    </Sequence>
    <Sequence from={309} durationInFrames={60} name="bus-board">
      <BusBoard />
    </Sequence>
    <Sequence from={369} durationInFrames={57} name="bus-nod">
      <BusNod />
    </Sequence>
    <Sequence from={426} durationInFrames={72} name="nan-1">
      <NanPropose />
    </Sequence>
    <Sequence from={498} durationInFrames={72} name="nan-2">
      <NanDate />
    </Sequence>
    {/* Locals 19–32.3s */}
    <Sequence from={570} durationInFrames={55} name="kev-mid">
      <KevMid />
    </Sequence>
    <Sequence from={625} durationInFrames={53} name="kev-slam">
      <KevSlam />
    </Sequence>
    <Sequence from={678} durationInFrames={65} name="linda">
      <LindaDoor />
    </Sequence>
    <Sequence from={743} durationInFrames={50} name="nan-love">
      <NanLeave />
    </Sequence>
    <Sequence from={793} durationInFrames={50} name="nan-leave">
      <Shell dur={50} push={1.4} startScale={1.15} driftX={-12}>
        <AbsoluteFill style={{ background: "linear-gradient(180deg,#2A4030,#152018)" }} />
        <BlockyPerson id="nan" x={200} y={880} scale={2.1} holding="phone" face="betray" pose="flinch" />
        <AutocompleteBubble text="leave you" x={240} y={620} appearAt={0} slam fontSize={56} />
        <Sticker kind="seen" appearAt={8} x={540} y={400} />
      </Shell>
    </Sequence>
    <Sequence from={843} durationInFrames={60} name="seen12-a">
      <Shell dur={60} push={1.28} driftX={20}>
        <TownBg timeOfDay="dusk" showSign={false} />
        <BlockyPerson id="nan" x={300} y={1100} scale={1.4} holding="phone" face="wince" pose="idle" />
        <WorldSting text="Seen by 12" appearAt={4} color={COLORS.coral} />
      </Shell>
    </Sequence>
    <Sequence from={903} durationInFrames={66} name="seen12-b">
      <Shell dur={66} push={1.35} punchAt={20}>
        <AbsoluteFill style={{ background: "#152018" }} />
        <BlockyPerson id="jay" x={360} y={1000} scale={1.5} face="determined" holding="notebook" pose="idle" />
        <GhostSuggestions count={3} baseY={280} />
      </Shell>
    </Sequence>
    {/* Grind 32.3–42.3s */}
    <Sequence from={969} durationInFrames={75} name="grind-night">
      <GrindNight />
    </Sequence>
    <Sequence from={1044} durationInFrames={60} name="grind-tik">
      <GrindTik />
    </Sequence>
    <Sequence from={1104} durationInFrames={75} name="grind-day">
      <GrindDay />
    </Sequence>
    <Sequence from={1179} durationInFrames={90} name="grind-more">
      <GrindNight />
    </Sequence>
    {/* Event 42.3–50.7s */}
    <Sequence from={1269} durationInFrames={55} name="contest">
      <ContestStage />
    </Sequence>
    <Sequence from={1324} durationInFrames={60} name="wifi">
      <WifiDies />
    </Sequence>
    <Sequence from={1384} durationInFrames={70} name="laugh">
      <CrowdLaugh />
    </Sequence>
    <Sequence from={1454} durationInFrames={40} name="laugh-cu">
      <Shell dur={40} push={1.42} startScale={1.1}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #3A2060, #0B1F2A)" }} />
        <BlockyPerson id="jay" x={280} y={720} scale={2.0} holding="pencil" face="smug" pose="shrug" bob={10} />
        <WorldSting text="kid with a pencil" appearAt={4} />
      </Shell>
    </Sequence>
    <Sequence from={1494} durationInFrames={27} name="event-insert">
      <Shell dur={27} push={1.25}>
        <AbsoluteFill style={{ background: "#0B1F2A" }} />
        <Notebook x={300} y={700} scale={2.2} open={false} glow />
        <Sticker kind="!" appearAt={2} x={700} y={600} />
      </Shell>
    </Sequence>
    {/* Win 50.7–60.5s — Fifty. lands ~59.3s */}
    <Sequence from={1521} durationInFrames={90} name="win-read-a">
      <WinRead />
    </Sequence>
    <Sequence from={1611} durationInFrames={90} name="win-read-b">
      <Shell dur={90} push={1.3} startScale={1.05} driftX={-16}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 60% 40%, #4A6A7A, #0B1F2A)" }} />
        <FaceFill strength={0.4} />
        <BlockyPerson id="jay" x={400} y={900} scale={1.7} face="proud" pose="write" holding="pencil" />
        <Notebook x={80} y={1000} scale={1.2} open lines={6} glow />
      </Shell>
    </Sequence>
    <Sequence from={1701} durationInFrames={78} name="win-read-c">
      <Shell dur={78} push={1.36} punchAt={30}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #5A7A8A, #0B1F2A)" }} />
        <Notebook x={200} y={700} scale={2.0} open lines={8} glow />
        <BlockyPerson id="jay" x={20} y={1300} scale={1.0} face="determined" pose="write" holding="pencil" />
        <WorldSting text="No bubbles. Just paper." appearAt={20} />
      </Shell>
    </Sequence>
    <Sequence from={1779} durationInFrames={36} name="win-50">
      <WinFifty />
    </Sequence>
    {/* Callback 60.5–65.2s */}
    <Sequence from={1815} durationInFrames={55} name="how">
      <CallbackHow />
    </Sequence>
    <Sequence from={1870} durationInFrames={86} name="callback-line">
      <CallbackLine />
    </Sequence>
    {/* Flip 65.2–73.4s */}
    <Sequence from={1956} durationInFrames={70} name="flip-shop">
      <FlipShop />
    </Sequence>
    <Sequence from={2026} durationInFrames={70} name="flip-tik">
      <FlipTik />
    </Sequence>
    <Sequence from={2096} durationInFrames={50} name="flip-windows">
      <Shell dur={50} push={1.28} driftX={24}>
        <TownBg writingWindows timeOfDay="night" showSign depth={1.4} />
        <WorldSting text="every house writing" appearAt={6} />
      </Shell>
    </Sequence>
    <Sequence from={2146} durationInFrames={56} name="flip-hold">
      <FlipShop />
    </Sequence>
    {/* Button 73.4–85s — varied plates, not one long hold */}
    <Sequence from={2202} durationInFrames={60} name="button-enter">
      <Shell dur={60} push={1.24}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%, #2A3A4A, #0B1F2A)" }} />
        <FaceFill strength={0.25} />
        <BlockyPerson id="jay" x={200} y={1100} scale={1.3} face="proud" holding="notebook" />
        <WorldSting text="victory party" appearAt={8} />
      </Shell>
    </Sequence>
    <Sequence from={2262} durationInFrames={50} name="button-streamers">
      <ButtonParty />
    </Sequence>
    <Sequence from={2312} durationInFrames={70} name="button-cursor-cu">
      <CursorCloseup />
    </Sequence>
    <Sequence from={2382} durationInFrames={168} name="button-end">
      <ButtonParty />
    </Sequence>
  </>
);
