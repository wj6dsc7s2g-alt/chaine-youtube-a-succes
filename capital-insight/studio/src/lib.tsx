import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, M, TEXTE, TITRE, col } from "./theme";

/** Contexte donné à chaque modèle : p = données, b(i) = seconde où commence la phrase i, dur = durée. */
export type S = { p: any; b: (i: number) => number; dur: number };
export const useT = () => useCurrentFrame() / useVideoConfig().fps;
const E = Easing.bezier(0.16, 1, 0.3, 1);
/** Progression 0→1 : départ à `a` s, durée `d` s. Courbe maison unique. */
export const go = (t: number, a: number, d = 0.8, e: (x: number) => number = E) =>
  interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
export const doux = Easing.inOut(Easing.cubic);
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const fmt = (v: number, dec = 0) => {
  const s = Math.abs(v).toFixed(dec).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
  return (v < 0 && Number(Math.abs(v).toFixed(dec)) !== 0 ? "−" : "") + s;
};
export const num: React.CSSProperties = { fontFamily: TEXTE, fontWeight: 700, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.035em", whiteSpace: "nowrap" };
export const ttl: React.CSSProperties = { fontFamily: TITRE, fontWeight: 800, letterSpacing: "-0.022em", lineHeight: 1.08 };

/** Apparition : montée courte + fondu. */
export const Up: React.FC<{ a: number; d?: number; y?: number; out?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ a, d = 0.8, y = 26, out, style, children }) => {
  const t = useT(), k = go(t, a, d), o = out === undefined ? 1 : 1 - go(t, out, 0.4);
  return <div style={{ opacity: k * o, translate: `0px ${(1 - k) * y}px`, ...style }}>{children}</div>;
};
/** Titre révélé mot à mot derrière un masque ; *mot* = surligné. */
export const Mots: React.FC<{ t: string; a: number; c?: string; size: number; style?: React.CSSProperties }> = ({ t: txt, a, c = C.vert, size, style }) => {
  const t = useT();
  let i = 0;
  return (
    <div style={{ ...ttl, fontSize: size, color: C.blanc, ...style }}>
      {txt.split(/(\*[^*]+\*)/).filter(Boolean).map((part, k) => {
        const hl = part[0] === "*", words = part.replace(/\*/g, "").split(" ").filter(Boolean);
        const start = i; i += words.length;
        const inner = words.map((w, j) => {
          const g = go(t, a + (start + j) * 0.07, 0.75);
          return <span key={j} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom", paddingTop: "0.12em", marginTop: "-0.12em", paddingBottom: "0.14em", marginBottom: "-0.14em" }}><span style={{ display: "inline-block", translate: `0px ${(1 - g) * 115}%`, whiteSpace: "pre" }}>{w}</span></span>;
        });
        const u = go(t, a + (start + words.length) * 0.07 + 0.35, 0.8);
        const lead = k > 0 && !/[’']$/.test(txt.split(/(\*[^*]+\*)/).filter(Boolean)[k - 1]) && !/^[.,?!…]/.test(part.replace(/\*/g, "")) && !/^\s*[.,]/.test(part) ? " " : "";
        return <React.Fragment key={k}>{lead}{hl
          ? <span style={{ position: "relative", display: "inline-block", whiteSpace: "nowrap", color: c }}>{inner.map((x, j) => <React.Fragment key={j}>{j ? " " : ""}{x}</React.Fragment>)}<span style={{ position: "absolute", left: 0, bottom: "-0.1em", height: Math.max(5, size * 0.07), width: `${u * 100}%`, background: c }} /></span>
          : words.map((_, j) => <React.Fragment key={j}>{inner[j]}{j < words.length - 1 ? " " : ""}</React.Fragment>)}</React.Fragment>;
      })}
    </div>
  );
};
/** Compteur animé. */
export const Compteur: React.FC<{ to: number; from?: number; a: number; d?: number; dec?: number; pre?: string; suffix?: string; size: number; color?: string; style?: React.CSSProperties }> = ({ to, from = 0, a, d = 1.6, dec = 0, pre = "", suffix = "", size, color = C.blanc, style }) => {
  const t = useT(), k = go(t, a, d, Easing.out(Easing.cubic));
  return <div style={{ ...num, fontSize: size, color, lineHeight: 1, opacity: go(t, a, 0.35), ...style }}><span style={{ fontWeight: 500, opacity: 0.75 }}>{pre}</span>{fmt(mix(from, to, k), dec)}<span style={{ fontSize: "0.62em", marginLeft: suffix[0] === " " ? "0.2em" : 0 }}>{suffix.trim()}</span></div>;
};
export const Fond: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.nuit }}>
      <AbsoluteFill style={{ background: `radial-gradient(1500px 900px at ${62 + 6 * Math.sin(f / 260)}% 24%, #1D2D3A 0%, rgba(16,24,32,0) 70%)` }} />
      <AbsoluteFill style={{ opacity: 0.05, backgroundImage: `linear-gradient(${C.blanc} 1px, transparent 1px)`, backgroundSize: "100% 120px" }} />
      {children}
    </AbsoluteFill>
  );
};
export const Titre: React.FC<{ t?: string; u?: string; a?: number }> = ({ t: x, u, a = 0.05 }) => x ? (
  <div style={{ position: "absolute", left: M, top: 92, width: 1640 }}>
    <Mots t={x} a={a} size={58} />
    {u ? <Up a={a + 0.4} y={10} style={{ fontFamily: TEXTE, fontWeight: 500, fontSize: 28, color: C.acier, marginTop: 14 }}>{u}</Up> : null}
  </div>) : null;
export const Source: React.FC<{ t?: string; x?: number }> = ({ t, x = M }) => t ? (
  <Up a={0.5} y={0} style={{ position: "absolute", left: x, bottom: 44, display: "flex", alignItems: "center", gap: 16, fontFamily: TEXTE, fontWeight: 500, fontSize: 23, color: C.texte2 }}>
    <span style={{ width: 4, height: 24, background: C.vert }} />{t}
  </Up>) : null;
export const Fictif: React.FC = () => <div style={{ position: "absolute", right: M, bottom: 38, border: `2px solid ${C.ambre}`, color: C.ambre, fontFamily: TEXTE, fontWeight: 700, fontSize: 23, padding: "7px 16px" }}>EXEMPLE : DONNÉES FICTIVES</div>;
export const ACTES = ["La bonne nouvelle", "Le boom", "L’euphorie", "La détresse", "La panique"];
/** Repère de progression dans le cycle, en haut à droite. */
export const Acte: React.FC<{ n: number; noms?: string[] }> = ({ n, noms = ACTES }) => {
  const t = useT();
  return (
    <div style={{ position: "absolute", right: M, top: 98, textAlign: "right", opacity: go(t, 0.2, 0.5) }}>
      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>{noms.map((_, i) => <div key={i} style={{ width: 52, height: 7, background: C.nuit3 }}><div style={{ height: 7, width: `${(i < n ? 1 : i === n ? go(t, 0.35, 0.9) : 0) * 100}%`, background: i === n ? C.vert : C.acier }} /></div>)}</div>
      <div style={{ fontFamily: TEXTE, fontWeight: 600, fontSize: 27, color: C.blanc, marginTop: 13 }}><span style={{ color: C.acier }}>Acte {n + 1}</span>&ensp;{noms[n]}</div>
    </div>
  );
};
export const Etiquette: React.FC<{ a: number; c?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ a, c = C.vert, children, style }) => {
  const t = useT(), k = go(t, a, 0.6);
  return <div style={{ display: "inline-block", clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`, background: c, color: C.nuit, ...num, fontSize: 54, padding: "10px 24px 12px", ...style }}>{children}</div>;
};
/** Contexte affiché avant l'arrivée du chiffre : p.avant = { t, s }. */
export const Avant: React.FC<{ p: any; fin: number }> = ({ p, fin }) => p.avant ? (
  <Up a={0.3} out={fin - 0.45} style={{ position: "absolute", left: M, right: M, top: 390 }}><Mots t={p.avant.t} a={0.35} size={96} /><div style={{ fontFamily: TEXTE, fontWeight: 500, fontSize: 40, color: C.texte2, marginTop: 34 }}>{p.avant.s}</div></Up>) : null;
export { col };
