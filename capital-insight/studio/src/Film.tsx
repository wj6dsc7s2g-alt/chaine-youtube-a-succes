import React from "react";
import { AbsoluteFill, Easing, Sequence, staticFile, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { Acte, Fictif, Fond, go, S, Source, useT } from "./lib";
import { Intro, Outro, Volet } from "./marque";
import * as G from "./graphiques";
import * as Doc from "./documentaire";
import * as Mo from "./monnaie";
import * as En from "./enquete";

/** Nom utilisé dans film.json → modèle */
export const MODELES: Record<string, React.FC<S>> = {
  Intro, Outro, Line: G.Courbe, Bars: G.Barres, Pie: G.Anneau, Overlay: G.Superposition, Map: G.Carte, Timeline: G.Frise, Wealth: G.Horizontales,
  Photo: Doc.Photo, Split: Doc.Deux, Stat: Doc.Chiffre, Key: Doc.Phrase, Cycle: Doc.Cycle, Chapter: Doc.Partie, Margin: Doc.Marge, Loop: Doc.Boucle, Flow: Doc.Mecanisme,
  Leverage: Doc.Levier, Crisis: Doc.Crise, Trio: Doc.Trois, Compare: Doc.Comparatif, Lessons: Doc.Lecons, Quote: Doc.Citation, City: Doc.Ville, Card: Doc.Fiche,
  Compte: Mo.Compte, Etages: Mo.Etages, Bilan: Mo.Bilan, Achat: Mo.Achat, Billet: Mo.Billet, Deux: Mo.DeuxDeparts, Plages: Mo.Plages, Nuee: Mo.Nuee,
  Ticket: En.Ticket, Suspects: En.Suspects, Fonte: En.Fonte, Addition: En.Addition,
};
export type SceneDef = { id: string; t: string; p: any; s?: string; hold?: number; l: string[]; demo?: boolean };
const typo = (v: any): any => (typeof v === "string" ? v.replace(/'/g, "’") : Array.isArray(v) ? v.map(typo) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, typo(x)])) : v);
export const Scene: React.FC<{ s: SceneDef; beats: number[]; dur: number; fondu?: boolean }> = ({ s, beats, dur, fondu = true }) => {
  const t = useT(), Modele = MODELES[s.t], b = (i: number) => beats[i] ?? (beats.length ? dur : 0.35 + i * 1.4), chap = s.t === "Chapter";
  return (
    <AbsoluteFill style={{ opacity: fondu && !chap ? go(t, 0, 0.35, Easing.linear) : 1 }}>
      <Fond><Modele p={typo(s.p)} b={b} dur={dur} />{s.p.act !== undefined ? <Acte n={s.p.act} /> : null}<Source t={typo(s.s)} x={s.p.fit ? 830 : undefined} />{s.demo ? <Fictif /> : null}</Fond>
    </AbsoluteFill>
  );
};
export type FilmProps = { audio: string; scenes: SceneDef[]; timing: { total: number; scenes: { id: string; start: number; dur: number; beats: number[] }[] } };
export const Film: React.FC<FilmProps> = ({ audio, scenes, timing }) => {
  const { fps } = useVideoConfig(), f = (x: number) => Math.round(x * fps);
  return (
    <AbsoluteFill style={{ background: "#101820" }}>
      <Audio src={staticFile(audio)} />
      {scenes.map((s, i) => { const z = timing.scenes[i], next = scenes[i + 1]; return (
        <Sequence key={s.id} name={s.id} from={f(z.start)} durationInFrames={f(z.start + z.dur) - f(z.start) + (next ? 18 : 0)}><Scene s={s} beats={z.beats} dur={z.dur} fondu={i > 0} /></Sequence>); })}
      {scenes.map((s, i) => (s.t === "Chapter" ? <Sequence key={s.id} name={`volet ${s.id}`} from={f(timing.scenes[i].start) - 18} durationInFrames={36}><Volet /></Sequence> : null))}
    </AbsoluteFill>
  );
};
