import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, TITRE } from "./theme";
import { pts } from "./graphiques";
import { Sigle } from "./marque";

const mot = (s: number, c: string = C.blanc): React.CSSProperties => ({ fontFamily: TITRE, fontWeight: 800, fontSize: s, lineHeight: 0.94, letterSpacing: "-0.045em", color: c, whiteSpace: "pre" });
const Ph: React.FC<{ src: string; pos?: string; f?: string; s?: number }> = ({ src, pos = "50% 50%", f = "grayscale(1) contrast(1.35) brightness(.85)", s = 1 }) => <Img src={staticFile("photos/" + src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, filter: f, scale: String(s) }} />;
const Bug = () => <div style={{ position: "absolute", left: 40, top: 36 }}><Sigle s={74} /></div>;
/** A. DUEL : deux époques, une question. */
export const MiniDuel: React.FC<any> = ({ a, b, ya, yb, q }) => (
  <AbsoluteFill style={{ background: C.nuit }}>
    {[[a, ya], [b, yb]].map(([s, y], i) => <div key={i} style={{ position: "absolute", left: i ? 644 : 0, width: 636, height: 720, overflow: "hidden" }}><Ph src={s} s={1.05} /><AbsoluteFill style={{ background: "#2C4A60", mixBlendMode: "color", opacity: .6 }} /><AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(16,24,32,.96) 14%, rgba(16,24,32,.15) 62%)" }} /><div style={{ position: "absolute", left: 0, right: 0, textAlign: "center", top: 268, ...mot(196) }}>{y}</div></div>)}
    <div style={{ position: "absolute", left: 636, width: 8, height: 720, background: C.vert }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 58, display: "flex", justifyContent: "center" }}><div style={{ ...mot(104, C.nuit), background: C.vert, padding: "16px 40px 22px" }}>{q}</div></div><Bug />
  </AbsoluteFill>);
const chemin = (q: number[], x: number, y: number, w: number, h: number) => { const m = Math.max(...q), n = Math.min(...q); return "M" + q.map((v, i) => `${x + (i / (q.length - 1)) * w} ${y + h - ((v - n) / (m - n)) * h}`).join("L"); };
/** B. COURBES : la donnée réelle est l'image. */
export const MiniCourbe: React.FC<any> = ({ s1, s2, l1, l2, t1, t2 }) => { const f = (s: any) => { const q = pts(s).slice(0, 18).map((r) => r[1]); return q.map((v) => v / q[0]); }; const A = f(s1), B = f(s2), n = Math.min(...A, ...B), g = (q: number[], dy: number) => "M" + q.map((v, i) => `${500 + (i / 17) * 640} ${110 + dy + (1 - (v - n) / (1 - n)) * 480}`).join("L"); return (
  <AbsoluteFill style={{ background: `radial-gradient(900px 700px at 75% 30%, #21394A, ${C.nuit})` }}>
    <svg width={1280} height={720} style={{ position: "absolute" }}><path d={g(A, 0)} fill="none" stroke={C.ambre} strokeWidth={20} strokeLinejoin="round" strokeLinecap="round" /><path d={g(B, 0)} fill="none" stroke={C.rouge} strokeWidth={20} strokeLinejoin="round" strokeLinecap="round" /></svg>
    <div style={{ position: "absolute", left: 60, top: 330, ...mot(158) }}>{t1}{"\n"}<span style={{ color: C.vert }}>{t2}</span></div>
    <div style={{ position: "absolute", right: 50, top: 60, textAlign: "right" }}><div style={mot(92, C.ambre)}>{l1}</div><div style={{ ...mot(92, C.rouge), marginTop: 16 }}>{l2}</div></div><Bug />
  </AbsoluteFill>); };
/** C. IRONIE : une phrase rassurante, une courbe qui dit le contraire. */
export const MiniIronie: React.FC<any> = ({ src, t1, t2, serie }) => { const q = pts(serie).map((r) => r[1]), d = chemin(q, -10, 120, 1300, 540); return (
  <AbsoluteFill style={{ background: C.nuit }}>
    <Ph src={src} f="grayscale(1) contrast(1.3) brightness(.5)" pos="50% 60%" /><AbsoluteFill style={{ background: "#1F3A4C", mixBlendMode: "color", opacity: .8 }} />
    <svg width={1280} height={720} style={{ position: "absolute" }}><path d={`${d}L1290 720L-10 720Z`} fill={C.rouge} opacity={.2} /><path d={d} fill="none" stroke={C.rouge} strokeWidth={18} strokeLinejoin="round" /></svg>
    <div style={{ position: "absolute", left: 60, bottom: 60 }}><div style={{ ...mot(178), textShadow: "0 6px 40px rgba(16,24,32,.9)" }}>{t1}{"\n"}{t2}</div></div><Bug />
  </AbsoluteFill>); };
const Tx: React.FC<{ l: [string, string?][]; s?: number; x?: number; b?: number }> = ({ l, s = 150, x = 60, b = 56 }) => <div style={{ position: "absolute", left: x, bottom: b }}>{l.map(([t, c], i) => <div key={i} style={{ ...mot(s, c ?? C.blanc), marginTop: 10, textShadow: "0 6px 40px rgba(16,24,32,.9)" }}>{t}</div>)}</div>;
const FondM = `radial-gradient(900px 700px at 70% 25%, #21394A, ${C.nuit})`;
/** D. SOLDE : un montant qui vient d'apparaître. */
export const MiniSolde: React.FC<any> = ({ v, l }) => <AbsoluteFill style={{ background: FondM }}><div style={{ position: "absolute", left: 60, right: 60, top: 140, height: 230, background: C.nuit2, borderTop: `12px solid ${C.vert}`, display: "flex", alignItems: "center", paddingLeft: 44, ...mot(142, C.vert), letterSpacing: "-0.05em" }}>{v}<span style={{ width: 12, height: 130, background: C.blanc, marginLeft: 20 }} /></div><Tx l={l} s={132} /><Bug /></AbsoluteFill>;
/** E. BILLET : trop de zéros. */
export const MiniBillet: React.FC<any> = ({ l }) => <AbsoluteFill style={{ background: FondM }}>{[2, 1, 0].map((i) => <div key={i} style={{ position: "absolute", left: 90 + i * 24, top: 90 - i * 26, width: 1120, height: 400, background: "#D9CDB2", filter: `brightness(${1 - i * 0.25})`, rotate: `${-4 + i * 3}deg` }}>{i ? null : <div style={{ position: "absolute", inset: 22, border: "5px double #4A4334", display: "grid", placeItems: "center", ...mot(112, "#2B261C"), letterSpacing: "-0.05em" }}>{"1 000 000 000 000"}</div>}</div>)}<Tx l={l} s={124} b={50} /></AbsoluteFill>;
/** F. PHOTO + phrase. */
export const MiniPhoto: React.FC<any> = ({ src, l }) => <AbsoluteFill style={{ background: C.nuit }}><Ph src={src} f="grayscale(1) contrast(1.3) brightness(.7)" /><AbsoluteFill style={{ background: "#1F3A4C", mixBlendMode: "color", opacity: 0.8 }} /><AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(16,24,32,.95) 20%, rgba(16,24,32,.1) 80%)" }} /><Tx l={l} s={126} /><Bug /></AbsoluteFill>;
/** G. DÉPARTS : deux courbes, dix ans d'écart. */
export const MiniDeparts: React.FC<any> = ({ l }) => { const f = (d: number) => Array.from({ length: 41 - d }, (_, i) => `${i ? "L" : "M"}${60 + ((i + d) / 40) * 960} ${600 - ((Math.pow(1.05, i) - 1) / 6.04) * 480}`).join(""); return <AbsoluteFill style={{ background: FondM }}><svg width={1280} height={720} style={{ position: "absolute" }}><path d={f(0) + "L1020 720L60 720Z"} fill={C.vert} opacity={0.14} /><path d={f(0)} fill="none" stroke={C.vert} strokeWidth={22} strokeLinecap="round" /><path d={f(10)} fill="none" stroke={C.ambre} strokeWidth={22} strokeLinecap="round" /></svg><div style={{ position: "absolute", left: 1044, top: 96, ...mot(56, C.vert) }}>{"20 ANS"}</div><div style={{ position: "absolute", left: 1044, top: 324, ...mot(56, C.ambre) }}>{"30 ANS"}</div><div style={{ position: "absolute", left: 60, top: 150 }}>{l.map(([t, c]: [string, string?], i: number) => <div key={i} style={{ ...mot(122, c), marginTop: 10 }}>{t}</div>)}</div><Bug /></AbsoluteFill>; };
/** H. EXTRÊMES : le pire et le meilleur. */
export const MiniExtremes: React.FC<any> = ({ a, z, l }) => <AbsoluteFill style={{ background: FondM }}><div style={{ position: "absolute", left: 0, top: 130, width: 440, height: 220, background: C.rouge, display: "grid", placeItems: "center", ...mot(130, C.nuit) }}>{a}</div><div style={{ position: "absolute", left: 452, right: 0, top: 130, height: 220, background: C.vert, display: "grid", placeItems: "center", ...mot(190, C.nuit) }}>{z}</div><Tx l={l} s={140} /><Bug /></AbsoluteFill>;
/** I. PANIER : une seule case rouge. */
export const MiniPanier: React.FC<any> = ({ l }) => <AbsoluteFill style={{ background: C.nuit }}>{Array.from({ length: 16 * 9 }, (_, i) => <div key={i} style={{ position: "absolute", left: (i % 16) * 80 + 6, top: Math.floor(i / 16) * 80 + 6, width: 68, height: 68, background: i === 28 ? C.rouge : C.vert, opacity: i === 28 ? 1 : 0.42 }} />)}<AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(16,24,32,.97) 34%, rgba(16,24,32,0) 78%)" }} /><Tx l={l} s={128} /></AbsoluteFill>;
/** J. TICKET : l'ancien total, le nouveau. */
export const MiniTicket: React.FC<any> = ({ a, z, l }) => <AbsoluteFill style={{ background: FondM }}><div style={{ position: "absolute", right: 50, top: -40, width: 560, height: 800, background: "#EFEBE1", rotate: "4deg", boxShadow: "0 20px 60px rgba(0,0,0,.6)" }}><div style={{ position: "absolute", left: 50, right: 50, top: 110 }}>{[0.9, 0.7, 0.8].map((w, i) => <div key={i} style={{ height: 16, width: `${w * 100}%`, background: "#B9B4A7", marginBottom: 26 }} />)}</div><div style={{ position: "absolute", left: 50, top: 270, ...mot(128, "#6B7178"), textDecoration: "line-through", textDecorationColor: "#B3261E", textDecorationThickness: 12 }}>{a}</div><div style={{ position: "absolute", left: 44, top: 430, ...mot(226, "#B3261E") }}>{z}</div></div><div style={{ position: "absolute", left: 56, top: 170 }}>{l.map(([t, c]: [string, string?], i: number) => <div key={i} style={{ ...mot(134, c), marginTop: 14 }}>{t}</div>)}</div><Bug /></AbsoluteFill>;
/** K. SUSPECTS : quatre cartes, une question. */
export const MiniSuspects: React.FC<any> = ({ noms, l }) => <AbsoluteFill style={{ background: FondM }}>{noms.map((n: string, i: number) => <div key={i} style={{ position: "absolute", left: 50 + i * 300, top: 120, width: 280, height: 250, background: i === 0 ? C.rouge : C.nuit3, borderTop: `12px solid ${i === 0 ? C.blanc : C.acier}`, display: "grid", placeItems: "center", ...mot(44, i === 0 ? C.nuit : C.blanc) }}>{n}</div>)}<Tx l={l} s={140} /><Bug /></AbsoluteFill>;
/** L. MILLE EUROS qui fondent. */
export const MiniFonte: React.FC<any> = ({ l }) => <AbsoluteFill style={{ background: FondM }}>{Array.from({ length: 16 * 5 }, (_, i) => <div key={i} style={{ position: "absolute", left: (i % 16) * 80 + 6, top: Math.floor(i / 16) * 80 + 6, width: 68, height: 68, background: C.vert, opacity: ((i * 37) % 80) < 80 * 0.377 ? 1 : 0.13 }} />)}<Tx l={l} s={128} /></AbsoluteFill>;
