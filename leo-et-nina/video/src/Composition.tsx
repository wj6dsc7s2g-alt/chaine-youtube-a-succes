import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Composition, Img, Sequence, Still, staticFile, useCurrentFrame } from "remotion";
import T0 from "./timing.json";
import { C, Bill, Char, ease, T, Tag } from "./kit";
import { Card, SC as SC1 } from "./scenes";
import { SC2 } from "./scenes2";

const SC = { ...SC1, ...SC2 };

const BG = [C.cream, "#FFE3D6", "#D8ECFB", "#E9E0FA", "#DDF2E3", "#CFE4F8", "#FBE0E6", "#E4E7EE", "#FFEFC2"];
type Sc = { id: string; start: number; dur: number; beats: number[]; n?: number; ch?: string };
const scenes = T0.scenes as Sc[];
let cur = 0;
const chap = scenes.map((s) => (s.n ? (cur = s.n) : cur));

const Shot: React.FC<{ s: Sc; n: number }> = ({ s, n }) => {
  const f = useCurrentFrame();
  const B = SC[s.id];
  const z = 1 + 0.025 * (f / s.dur), y = (1 - ease(f, 0, 10)) * 70;
  return (
    <AbsoluteFill style={{ backgroundColor: BG[n] }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        {s.id === "card" ? <Card n={s.n!} ch={s.ch!} /> : <g transform={`translate(960 ${540 + y}) scale(${z}) translate(-960 -540)`}><B b={s.beats} dur={s.dur} /></g>}
      </svg>
    </AbsoluteFill>
  );
};
export const Film: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.cream }}>
    {scenes.map((s, i) => <Sequence key={i} name={s.ch ?? s.id} from={s.start} durationInFrames={s.dur}><Shot s={s} n={chap[i]} /></Sequence>)}
    <Img src={staticFile("grain.png")} style={{ position: "absolute", width: "100%", height: "100%", mixBlendMode: "multiply" }} />
    <Audio src={staticFile("mix.wav")} />
  </AbsoluteFill>
);
const Miniature: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.yellow }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <path d="M1080 0 H1920 V1080 H900 Z" fill={C.blue} />
      <T x={70} y={210} z={158} a="start">MIEUX PAYÉ,</T><T x={70} y={400} z={158} a="start">TOUJOURS</T>
      <g transform="translate(480 650) rotate(-5)"><Tag w={780} h={270} c={C.red} tc={C.white} z={210}>0 € ?!</Tag></g>
      <g transform="translate(480 920) rotate(4) scale(1.3)"><Bill v="+100 €" w={300} /></g>
      <Char x={1470} y={1440} s={2.45} who="leo" mood="worry" L={[-125, -405]} R={[128, -405]} />
    </svg>
  </AbsoluteFill>
);
export const MyComposition = () => (<>
  <Composition id="Film" component={Film} durationInFrames={T0.total} fps={30} width={1920} height={1080} />
  <Still id="Miniature" component={Miniature} width={1920} height={1080} />
</>);
