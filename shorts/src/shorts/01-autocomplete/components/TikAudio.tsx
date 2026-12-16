import React, { useMemo } from "react";
import { Audio, Sequence } from "remotion";
import { BEATS } from "../scriptBeats";

/** Tiny procedural WAV (tik / ding / pop) as data URI — no external assets required. */
function pcmWavDataUri(samples: Float32Array, sampleRate: number): string {
  const numChannels = 1;
  const bitsPerSample = 16;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const byteRate = sampleRate * blockAlign;
  const dataSize = samples.length * blockAlign;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);
  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeStr(36, "data");
  view.setUint32(40, dataSize, true);
  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return `data:audio/wav;base64,${btoa(binary)}`;
}

function makeTik(sampleRate = 44100): string {
  const n = Math.floor(sampleRate * 0.06);
  const samples = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / sampleRate;
    samples[i] = Math.exp(-t * 80) * Math.sin(2 * Math.PI * 1800 * t) * 0.45;
  }
  return pcmWavDataUri(samples, sampleRate);
}

function makeDing(sampleRate = 44100): string {
  const n = Math.floor(sampleRate * 0.45);
  const samples = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / sampleRate;
    const env = Math.exp(-t * 4);
    samples[i] =
      env * (0.35 * Math.sin(2 * Math.PI * 880 * t) + 0.2 * Math.sin(2 * Math.PI * 1320 * t)) * 0.8;
  }
  return pcmWavDataUri(samples, sampleRate);
}

function makePop(sampleRate = 44100): string {
  const n = Math.floor(sampleRate * 0.05);
  const samples = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / sampleRate;
    samples[i] = Math.exp(-t * 100) * (Math.random() * 2 - 1) * 0.25;
  }
  return pcmWavDataUri(samples, sampleRate);
}

const TIK_FRAMES = [68, 95, 122, 960, 990, 1020, 2260, 2300, 2340];
const POP_FRAMES = [160, 300, 420, 560, 700, 780];

const OneShot: React.FC<{ from: number; src: string; volume: number }> = ({
  from,
  src,
  volume,
}) => (
  <Sequence from={from} durationInFrames={18} layout="none">
    <Audio src={src} volume={volume} />
  </Sequence>
);

export const TikAudio: React.FC = () => {
  const tikSrc = useMemo(() => makeTik(), []);
  const dingSrc = useMemo(() => makeDing(), []);
  const popSrc = useMemo(() => makePop(), []);
  const winBeat = BEATS.find((b) => b.id === "win")!;
  const dingAt = winBeat.startFrame + 190;

  return (
    <>
      {TIK_FRAMES.map((f) => (
        <OneShot key={`tik-${f}`} from={f} src={tikSrc} volume={0.9} />
      ))}
      {POP_FRAMES.map((f) => (
        <OneShot key={`pop-${f}`} from={f} src={popSrc} volume={0.55} />
      ))}
      <OneShot from={dingAt} src={dingSrc} volume={0.95} />
    </>
  );
};
