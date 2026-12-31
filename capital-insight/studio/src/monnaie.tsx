import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { C, M, TEXTE } from "./theme";
import { doux, fmt, go, mix, Mots, num, S, Titre, ttl, Up, useT } from "./lib";

const txt = (s: number, c: string = C.blanc, w = 600): React.CSSProperties => ({ fontFamily: TEXTE, fontWeight: w, fontSize: s, color: c });
const Boite: React.FC<{ x: number; y: number; w: number; h: number; a: number; c?: string; on?: number; children?: React.ReactNode }> = ({ x, y, w, h, a, c = C.nuit3, on = 0, children }) => (
  <Up a={a} style={{ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", background: C.nuit2, border: `3px solid ${on > 0.5 ? C.vert : c}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>{children}</Up>);
/** ÉCRAN DE COMPTE : le solde naît d'une frappe. p.fin = mot final. */
export const Compte: React.FC<S> = ({ p, b, dur }) => {
  const t = useT(), a = p.fin ? 0.4 : Math.min(dur - 3.6, b(0) + 6.2), k = go(t, a, 1.8, Easing.out(Easing.cubic)), z = p.fin ? go(t, b(1) - 0.3, 0.8) : 0, cur = Math.floor(t * 1.8) % 2 === 0;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 1500, height: 640, background: C.nuit2, border: `2px solid ${C.nuit3}`, scale: String(mix(0.97, 1.04, t / dur)), opacity: 1 - z, padding: "56px 80px", boxSizing: "border-box", position: "relative" }}>
        <div style={{ position: "absolute", left: 0, top: 0, height: 8, width: `${go(t, 0.1, 1.2) * 100}%`, background: C.vert }} />
        <div style={{ display: "flex", justifyContent: "space-between", ...txt(34, C.texte2, 500) }}><span>{p.nom}</span><span>{p.banque}</span></div>
        <div style={{ ...num, fontSize: 176, color: k > 0 ? C.vert : C.blanc, marginTop: 120, display: "flex", alignItems: "center" }}>{fmt(p.to * k)}{"\u202f"}€<span style={{ width: 10, height: 150, background: C.blanc, marginLeft: 26, opacity: cur ? 0.9 : 0 }} /></div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: `2px solid ${C.nuit3}`, paddingTop: 34, marginTop: 70, ...txt(34, C.texte2, 500) }}><span>Achat d’obligations d’État</span><span style={{ color: C.vert, opacity: go(t, a + 0.6, 0.5) }}>+ {fmt(p.to)}{"\u202f"}€</span></div>
      </div>
      {p.fin ? <div style={{ position: "absolute", opacity: z }}><Mots t={`*${p.fin}*`} a={b(1)} size={190} /></div> : null}
    </AbsoluteFill>
  );
};
/** DEUX ÉTAGES : banque centrale en haut, public en bas. p.virement anime un paiement. */
export const Etages: React.FC<S> = ({ p, b }) => {
  const t = useT(), v = p.virement, X = [300, 1120], a = v ? [0.1, 0.1, 0.1] : [b(2) + 0.2, b(1) + 0.2, b(2) + 0.2];
  const lien = (x: number, y1: number, y2: number, d: number, c: string) => <div style={{ position: "absolute", left: x - 3, top: y1, width: 6, height: (y2 - y1) * go(t, d, 0.7), background: c }} />;
  const bas = v ? go(t, b(0) + 3.2, 1.6, doux) : 0, haut = v ? go(t, b(1) + 0.6, 1.8, doux) : 0;
  const Jeton: React.FC<{ k: number; y: number; c: string; l: string }> = ({ k, y, c, l }) => k > 0 && k <= 1 ? <div style={{ position: "absolute", left: mix(X[0] + 250, X[1] + 250, k) - 90, top: y, width: 180, padding: "12px 0", textAlign: "center", background: c, ...num, fontSize: 36, color: C.nuit }}>{l}</div> : null;
  return (
    <>
      <Titre t={p.title} />
      <Boite x={300} y={250} w={1320} h={150} a={v ? 0.1 : b(1)} on={v ? go(t, b(1), 0.5) : go(t, b(1), 0.5)}><div style={{ ...ttl, fontSize: 46, color: C.blanc }}>Banque centrale</div><div style={{ ...txt(30, C.vert), marginTop: 10, opacity: v ? 1 : go(t, b(1) + 0.4, 0.5) }}>{v ? "comptes de réserves" : "Les réserves : comptes réservés aux banques"}</div></Boite>
      {X.map((x, i) => <React.Fragment key={i}>
        {lien(x + 250, 400, 540, a[1], C.vert)}{lien(x + 250, 690, 820, a[2], C.ambre)}
        <Boite x={x} y={540} w={500} h={150} a={v ? 0.2 : b(1) + 0.3}><div style={{ ...ttl, fontSize: 44, color: C.blanc }}>{v ? (i ? "Sa banque" : "Votre banque") : i ? "Banque B" : "Banque A"}</div></Boite>
        <Boite x={x} y={820} w={500} h={130} a={v ? 0.3 : b(2) + 0.2}><div style={{ ...txt(36), color: C.blanc }}>{v ? (i ? "La personne payée" : "Vous") : i ? "Une entreprise" : "Vous"}</div><div style={{ ...txt(28, C.ambre), marginTop: 6 }}>dépôt bancaire</div></Boite>
      </React.Fragment>)}
      {v ? <><Jeton k={bas} y={738} c={C.ambre} l="100 €" /><Jeton k={haut} y={452} c={C.vert} l="100 €" /></> :
        <Up a={0.6} out={b(1) - 0.1} style={{ position: "absolute", left: 0, right: 0, top: 430, textAlign: "center" }}><div style={{ ...ttl, fontSize: 120, color: C.blanc }}>Les billets</div><div style={{ ...txt(38, C.texte2, 500), marginTop: 20 }}>créés par la banque centrale</div></Up>}
    </>
  );
};
/** BILAN en deux colonnes ; p.efface : les deux côtés disparaissent. */
export const Bilan: React.FC<S> = ({ p, b }) => {
  const t = useT(), e = p.efface ? go(t, b(1) + 0.4, 1.6, doux) : 0, A = p.efface ? [0.2, 0.4] : [b(1) + 0.4, b(2) + 0.4];
  return (
    <>
      <Titre t={p.title} />
      <div style={{ position: "absolute", left: M, top: 330, width: 1680 * go(t, 0.1, 0.9), height: 4, background: C.acier }} />
      <div style={{ position: "absolute", left: 958, top: 260, width: 4, height: 545 * go(t, 0.2, 0.9), background: C.acier }} />
      {[p.actif, p.passif].map(([l, v]: string[], i: number) => { const k = go(t, A[i], 0.9), c = i ? C.vert : C.ambre; return <React.Fragment key={i}>
        <Up a={0.4} style={{ position: "absolute", left: i ? 1000 : M, top: 266, ...txt(34, C.texte2) }}>{i ? "Ce que la banque doit" : "Ce que la banque possède"}</Up>
        <div style={{ position: "absolute", left: i ? 1000 : M, top: 380, width: 800, height: 420, overflow: "hidden", opacity: k }}>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 420 * k * (1 - e), background: c, opacity: 0.16 }} /><div style={{ position: "absolute", left: 0, bottom: 0, width: 12, height: 420 * k * (1 - e), background: c }} />
          <div style={{ position: "absolute", left: 60, top: 90 }}><div style={{ ...ttl, fontSize: 58, color: C.blanc }}>{l}</div><div style={{ ...num, fontSize: 130, color: e > 0.9 ? C.acier : c, marginTop: 20 }}>{p.efface ? `${fmt(10000 * (1 - e))} €` : v}</div></div>
        </div></React.Fragment>; })}
      <Up a={p.efface ? b(1) + 2.2 : b(2) + 3} style={{ position: "absolute", left: M, top: 850, ...ttl, fontSize: 50, color: p.efface ? C.rouge : C.vert }}>{p.efface ? "Monnaie détruite" : "Monnaie créée, sans débiter personne"}</Up>
    </>
  );
};
/** ACHAT D'OBLIGATIONS pas à pas : le titre monte, la monnaie redescend. */
export const Achat: React.FC<S> = ({ p, b }) => {
  const t = useT(), up = go(t, b(1) + 0.3, 1.5, doux), r = go(t, b(2) + 1.6, 1.1, doux), d = go(t, b(2) + 4, 1.1, doux);
  const Pill: React.FC<{ x: number; y: number; c: string; o?: number; children: React.ReactNode }> = ({ x, y, c, o = 1, children }) => <div style={{ position: "absolute", left: x, top: y, width: 330, textAlign: "center", padding: "20px 0", background: c, color: C.nuit, ...txt(36, C.nuit, 700), opacity: o }}>{children}</div>;
  return (
    <>
      <Titre t={p.title} />
      <Boite x={560} y={230} w={800} h={210} a={0.2} on={up}><div style={{ ...ttl, fontSize: 48, color: C.blanc, position: "absolute", top: 24 }}>Banque centrale</div></Boite>
      <Boite x={200} y={720} w={620} h={210} a={0.4}><div style={{ ...ttl, fontSize: 46, color: C.blanc, position: "absolute", top: 24 }}>Fonds de pension</div></Boite>
      <Boite x={1100} y={720} w={620} h={210} a={b(2)}><div style={{ ...ttl, fontSize: 46, color: C.blanc, position: "absolute", top: 24 }}>Banque du fonds</div></Boite>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <path d="M510 710L760 450" stroke={C.ambre} strokeWidth={6} fill="none" pathLength={1} strokeDasharray={`${up} 2`} />
        <path d="M1160 450L1410 710" stroke={C.vert} strokeWidth={6} fill="none" pathLength={1} strokeDasharray={`${r} 2`} />
        <path d="M1100 825L820 825" stroke={C.vert} strokeWidth={6} fill="none" pathLength={1} strokeDasharray={`${d} 2`} />
      </svg>
      <Pill x={mix(345, 600, up)} y={mix(825, 340, up)} c={C.ambre} o={go(t, b(0) + 3, 0.5)}>Obligation</Pill>
      {r > 0 ? <Pill x={mix(990, 1245, r)} y={mix(340, 825, r)} c={C.vert}>+ Réserves</Pill> : null}
      {d > 0 ? <Pill x={mix(1245, 345, d)} y={825} c={C.vert} o={d}>+ Dépôt</Pill> : null}
    </>
  );
};
/** BILLET fictif dont les zéros se multiplient. */
export const Billet: React.FC<S> = ({ p, dur }) => {
  const t = useT(), n = Math.round(interpolate(t, [p.zeros[0], dur - 0.8], [0, 12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })), s = "1" + "0".repeat(n), g = s.replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
  return (
    <>
      <Titre t={p.title} />
      {[2, 1, 0].map((i) => { const k = go(t, 0.2 + i * 0.15, 0.9); return <div key={i} style={{ position: "absolute", left: 260 + i * 26, top: 290 + i * -22, width: 1400, height: 610, background: "#D9CDB2", filter: `brightness(${1 - i * 0.22})`, rotate: `${-2 + i * 2.4 + Math.sin(t / 3) * 0.6}deg`, opacity: k, translate: `0px ${(1 - k) * 200}px`, boxShadow: "0 30px 80px rgba(0,0,0,.45)" }}>
        {i ? null : <div style={{ position: "absolute", inset: 34, border: "5px double #4A4334", color: "#2B261C", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <svg width={1330} height={540} style={{ position: "absolute", opacity: 0.2 }}>{Array.from({ length: 26 }, (_, j) => <ellipse key={j} cx={665} cy={270} rx={620 - j * 22} ry={70 + j * 7} fill="none" stroke="#4A4334" strokeWidth={2} transform={`rotate(${j * 7} 665 270)`} />)}</svg>
          <div style={{ ...num, fontSize: Math.min(260, 1330 / (g.length * 0.6)), letterSpacing: "-0.02em" }}>{g}</div><div style={{ ...ttl, fontSize: 74, letterSpacing: "0.12em" }}>MARKS</div></div>}
      </div>; })}
    </>
  );
};
/** DEUX DÉPARTS : épargne mensuelle commencée à 20 ou 30 ans (5 % par an constants). */
export const DeuxDeparts: React.FC<S> = ({ p, b, dur }) => {
  const t = useT(), f = (m: number) => (100 * (Math.pow(1 + 0.05 / 12, m) - 1)) / (0.05 / 12), max = f(480), X = M + 20, W = 1130, Y = 900, H = 580;
  const k = p.fin ? go(t, 0.2, dur * 0.7, doux) : go(t, 2.5, Math.max(4, b(1) + 0.5 - 2.5), doux), age = 20 + 40 * k;
  const line = (d: number) => { const n = Math.max(0, age - d); return Array.from({ length: 61 }, (_, i) => { const y = (n * i) / 60; return `${i ? "L" : "M"}${X + ((d - 20 + y) / 40) * W} ${Y - (f(y * 12) / max) * H}`; }).join(""); };
  return (
    <>
      <Titre t={p.title} u={p.unit} />
      <div style={{ position: "absolute", left: X, top: Y, width: W, height: 2, background: C.acier }} />
      {[20, 30, 40, 50, 60].map((a) => <div key={a} style={{ position: "absolute", left: X + ((a - 20) / 40) * W - 60, width: 120, textAlign: "center", top: Y + 16, ...txt(28, C.acier, 500) }}>{a} ans</div>)}
      <svg width={1920} height={1080} style={{ position: "absolute" }}><path d={line(20) + `L${X + ((age - 20) / 40) * W} ${Y}L${X} ${Y}Z`} fill={C.vert} opacity={0.12} /><path d={line(20)} fill="none" stroke={C.vert} strokeWidth={10} /><path d={line(30)} fill="none" stroke={C.ambre} strokeWidth={10} /></svg>
      {[[20, C.vert], [30, C.ambre]].map(([d, c], i) => <Up key={i} a={0.8 + i * 0.4} style={{ position: "absolute", left: 1350, top: 330 + i * 250 }}><div style={txt(36, C.blanc)}>Début à {d} ans</div><div style={{ ...num, fontSize: 104, color: c as string, marginTop: 4 }}>{fmt(f(Math.max(0, age - (d as number)) * 12))}{"\u202f"}€</div></Up>)}
    </>
  );
};
/** PLAGES du pire au meilleur. */
export const Plages: React.FC<S> = ({ p, b }) => {
  const t = useT(), x = (v: number) => 700 + ((v + 60) / 215) * 1000;
  return (
    <>
      <Titre t={p.title} u={p.unit} />
      <div style={{ position: "absolute", left: x(0) - 1, top: 270, width: 3, height: 650, background: C.acier }} /><div style={{ position: "absolute", left: x(0) - 60, width: 120, textAlign: "center", top: 930, ...txt(30, C.acier, 500) }}>0 %</div>
      {p.items.map((it: any, i: number) => { const a = i < 2 ? b(0) + 6.5 + i * 2.2 : b(1), k = go(t, a, 1.3), y = 300 + i * 215, L = x(it.a * k), R = x(it.z * k); return <React.Fragment key={i}>
        <Up a={a - 0.2} style={{ position: "absolute", left: M, top: y + 22, ...ttl, fontSize: 64, color: C.blanc }}>{it.l}</Up>
        <div style={{ position: "absolute", left: L, width: Math.max(0, x(0) - L), top: y, height: 120, background: C.rouge }} /><div style={{ position: "absolute", left: x(0), width: Math.max(0, R - x(0)), top: y, height: 120, background: C.vert }} />
        <div style={{ position: "absolute", left: L - 270, width: 250, textAlign: "right", top: y + 32, ...num, fontSize: 48, color: C.rouge, opacity: k }}>{fmt(it.a, 1)} %</div>
        <div style={{ position: "absolute", ...(i ? { left: R + 20 } : { left: R - 270, width: 250, textAlign: "right" as const }), top: y + 32, ...num, fontSize: 48, color: i ? C.vert : C.nuit, opacity: k }}>+{fmt(it.z, 1)} %</div>
      </React.Fragment>; })}
    </>
  );
};
/** UNE ENTREPRISE, OU UN PANIER : une case s'éteint. */
export const Nuee: React.FC<S> = ({ p, b }) => {
  const t = useT(), z = b(1), n = 24 * 11, cell = 60, s = go(t, z - 0.3, 0.9, doux), d1 = go(t, b(0) + 5, 0.5), all = go(t, z + 8.2, 1.4, doux);
  return (
    <>
      <Titre t={p.title} />
      <div style={{ position: "absolute", left: 710, top: 330, width: 500, height: 500, background: C.vert, opacity: (1 - s) * go(t, 0.5, 0.6) }} /><div style={{ position: "absolute", left: 710, top: 330, width: 500, height: 500, background: C.rouge, opacity: (1 - s) * d1, display: "grid", placeItems: "center", ...ttl, fontSize: 80, color: C.nuit }}>Faillite</div>
      {Array.from({ length: n }, (_, i) => { const c = i % 24, r = Math.floor(i / 24), k = go(t, z + ((i * 37) % n) / n * 1.4, 0.6), mort = i === 137, m = mort ? go(t, z + 4, 0.5) : 0; return <div key={i} style={{ position: "absolute", left: 246 + c * cell, top: 270 + r * cell, width: 48, height: 48, background: m > 0.5 ? C.rouge : C.vert, opacity: k * (m > 0.5 ? 1 : mix(0.85, 0.35, all)) }} />; })}
      <Up a={z + 8.4} style={{ position: "absolute", left: 246, top: 945, ...txt(36, C.ambre) }}>Si tout le marché baisse, tout le panier baisse</Up>
    </>
  );
};
