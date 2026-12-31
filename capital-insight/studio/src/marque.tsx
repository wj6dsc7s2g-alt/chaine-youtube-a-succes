import React from "react";
import { AbsoluteFill, Easing, useVideoConfig } from "remotion";
import { C, M, TEXTE, TITRE } from "./theme";
import { doux, Fond, go, Mots, S, Up, useT } from "./lib";

/** Sigle : un C ouvert, et le I (la barre) qui monte dans l'ouverture. k = tracé du C, i = montée de la barre. */
export const Sigle: React.FC<{ s: number; k?: number; i?: number; c?: string; v?: string }> = ({ s, k = 1, i = 1, c = C.blanc, v = C.vert }) => {
  const r = 34, cx = 43, cy = 54, o = 0.8, L = 2 * Math.PI - 2 * o, len = r * L;
  const x = (a: number) => cx + r * Math.cos(a), y = (a: number) => cy + r * Math.sin(a);
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" style={{ overflow: "visible", display: "block" }}>
      <path d={`M${x(-o)} ${y(-o)} A${r} ${r} 0 1 0 ${x(o)} ${y(o)}`} fill="none" stroke={c} strokeWidth={15} strokeDasharray={`${len * k} ${len * 2}`} />
      <rect x={81} width={15} y={95.5 - 91 * i} height={91 * i} fill={v} />
    </svg>
  );
};
export const Nom: React.FC<{ size: number; k?: number; c?: string }> = ({ size, k = 1, c = C.blanc }) => (
  <div style={{ fontFamily: TITRE, fontWeight: 800, fontSize: size, letterSpacing: "0.035em", lineHeight: 1.0, color: c, whiteSpace: "nowrap" }}>
    {["CAPITAL", "INSIGHT"].map((w, i) => <div key={w} style={{ overflow: "hidden", height: size * 1.04 }}><div style={{ translate: `0px ${(1 - Math.min(1, Math.max(0, k * 1.35 - i * 0.35))) * 110}%` }}>{w}</div></div>)}
  </div>
);
/** Ouverture (3,6 s) : la barre monte, le C se trace, le nom se révèle. */
export const Intro: React.FC<S> = ({ p, dur }) => {
  const t = useT(), out = go(t, dur - 0.45, 0.45, Easing.in(Easing.cubic));
  return (
    <Fond>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: 1 - out, scale: String(1 + 0.02 * t / dur) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 54 }}><Sigle s={250} i={go(t, 0.1, 0.8)} k={go(t, 0.45, 1.1, doux)} /><Nom size={112} k={go(t, 0.95, 0.95)} /></div>
        <Up a={1.6} y={12} style={{ fontFamily: TEXTE, fontWeight: 500, fontSize: 33, color: C.texte2, marginTop: 62 }}>{p.signature ?? "Comprendre l'argent. Anticiper les marchés. Construire son patrimoine."}</Up>
      </AbsoluteFill>
    </Fond>
  );
};
/** Fin (10 à 20 s) : place réservée aux éléments de fin YouTube. */
export const Outro: React.FC<S> = ({ p, b }) => {
  const t = useT(), z = b(0);
  return (
    <Fond>
      <div style={{ position: "absolute", left: M, top: 130, display: "flex", alignItems: "center", gap: 28 }}><Sigle s={118} k={go(t, 0.1, 0.9, doux)} i={go(t, 0, 0.7)} /><Nom size={52} k={go(t, 0.3, 0.8)} /></div>
      <div style={{ position: "absolute", left: M, top: 340, width: 760 }}><Mots t={p.next} a={z + 0.6} size={60} /></div>
      <Up a={z + 1} style={{ position: "absolute", left: M, top: 280, fontFamily: TEXTE, fontWeight: 600, fontSize: 30, color: C.vert }}>Prochain documentaire</Up>
      <Up a={z + 0.2} style={{ position: "absolute", left: M, top: 830, display: "flex", alignItems: "center", gap: 28 }}>
        <div style={{ width: 132, height: 132, borderRadius: 99, border: `3px solid ${C.vert}`, display: "grid", placeItems: "center" }}><Sigle s={74} /></div>
        <div style={{ fontFamily: TEXTE, fontWeight: 600, fontSize: 34, color: C.blanc }}>S'abonner à Capital Insight</div>
      </Up>
      <Up a={z + 0.6} y={0} style={{ position: "absolute", left: M, bottom: 44, fontFamily: TEXTE, fontWeight: 500, fontSize: 23, color: C.acier }}>{p.mention ?? "Voix off de synthèse. Contenu éducatif, pas un conseil en investissement."}</Up>
      {[0, 1].map((i) => <Up key={i} a={0.6 + i * 0.15} style={{ position: "absolute", right: M, top: 130 + i * 430, width: 690, height: 388, border: `2px solid ${C.nuit3}`, background: C.nuit2 }}><div style={{ position: "absolute", left: 0, top: 0, width: 6, height: 388 * go(t, 0.9 + i * 0.15, 1), background: C.vert }} /><div style={{ display: "grid", placeItems: "center", height: "100%", opacity: .3 }}><Sigle s={110} /></div></Up>)}
    </Fond>
  );
};
/** Transition signature : la barre du I traverse l'écran. Fond transparent. */
export const Volet: React.FC<{ dur?: number; plein?: boolean }> = ({ dur = 1.2, plein }) => {
  const t = useT(), { width, height } = useVideoConfig();
  const a = go(t, 0, dur * 0.5, Easing.inOut(Easing.cubic)), z = go(t, dur * 0.5, dur * 0.5, Easing.inOut(Easing.cubic));
  const x0 = -60 + z * (width + 120), x1 = -60 + a * (width + 120);
  return <AbsoluteFill>{plein ? <AbsoluteFill style={{ background: C.nuit }} /> : null}
    <div style={{ position: "absolute", left: x0, width: Math.max(0, x1 - x0), top: 0, height, background: C.nuit2 }} />
    <div style={{ position: "absolute", left: x1 - 46, width: 46, top: 0, height, background: C.vert }} />
    <div style={{ position: "absolute", left: x0 - 14, width: 14, top: 0, height, background: C.vert }} />
    <div style={{ position: "absolute", left: width / 2 - 70, top: height / 2 - 70, clipPath: `inset(-20px ${Math.max(0, width / 2 + 90 - x1)}px -20px ${Math.max(0, x0 - (width / 2 - 70))}px)` }}><Sigle s={140} /></div>
  </AbsoluteFill>;
};
