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
