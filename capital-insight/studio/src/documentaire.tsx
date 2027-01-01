import React from "react";
import { AbsoluteFill, Easing, Img, staticFile } from "remotion";
import { C, col, M, TEXTE, TITRE } from "./theme";
import { ACTES, Avant, Compteur, doux, Etiquette, fmt, go, mix, Mots, num, S, Titre, ttl, Up, useT } from "./lib";
import { CarteFond } from "./graphiques";
import { Volet } from "./marque";

const Fleche: React.FC<{ s?: number; c?: string; bas?: boolean; k?: number }> = ({ s = 120, c = C.vert, bas, k = 1 }) => <svg width={s} height={s} viewBox="0 0 100 100" style={{ rotate: bas ? "180deg" : "0deg" }}><path d="M50 92V18M20 46L50 14L80 46" fill="none" stroke={c} strokeWidth={13} pathLength={1} strokeDasharray={`${k} 2`} /></svg>;
/** Photo unifiée : noir et blanc teinté nuit, mouvement lent. */
const Archive: React.FC<{ src: string; focus?: number[]; zoom?: number[]; k: number; style?: React.CSSProperties; fit?: boolean }> = ({ src, focus = [50, 50], zoom = [1, 1.1], k, style, fit }) => (
  <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: C.nuit, ...style }}>
    <Img src={staticFile("photos/" + src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `${focus[0]}% ${focus[1]}%`, transformOrigin: `${focus[0]}% ${focus[1]}%`, scale: String(mix(zoom[0], zoom[1], k)), filter: fit ? "contrast(1.05) saturate(.8)" : "grayscale(1) contrast(1.12) brightness(.92)" }} />
    {fit ? null : <AbsoluteFill style={{ background: "#2C4A60", mixBlendMode: "color", opacity: 0.55 }} />}
  </div>
);
/** ARCHIVE PLEIN ÉCRAN : date, lieu, chiffres ou mots calés sur la voix. */
export const Photo: React.FC<S> = ({ p, b, dur }) => {
  const t = useT(), k = t / dur;
  if (p.fit) return (
    <>
      <Archive src={p.src} focus={p.focus} zoom={p.zoom} k={k} fit style={{ right: "auto", width: 720 }} />
      <div style={{ position: "absolute", left: 720, top: 0, width: 8, height: 1080 * go(t, 0.1, 1), background: C.vert }} />
      <div style={{ position: "absolute", left: 830, top: 150 }}><Up a={0.4} style={{ fontFamily: TEXTE, fontWeight: 600, fontSize: 30, color: C.vert }}>{p.date}</Up><Up a={0.5} style={{ fontFamily: TEXTE, fontWeight: 500, fontSize: 30, color: C.texte2, marginTop: 8 }}>{p.place}</Up></div>
      {(p.words ?? []).map((w: string, i: number) => { const L = b(2) - b(1) - 0.6, a = b(1) + (i * L) / p.words.length; return <div key={w} style={{ position: "absolute", left: 830, top: 310 + i * 108, opacity: t > b(2) ? 1 - 0.6 * go(t, b(2), 0.6) : 1 }}><Mots t={w} a={a} size={76} /></div>; })}
    </>
  );
  return (
    <>
      <Archive src={p.src} focus={p.focus} zoom={p.zoom} k={k} />
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(16,24,32,.95) 0%, rgba(16,24,32,.35) 38%, rgba(16,24,32,0) 60%, rgba(16,24,32,.45) 100%)" }} />
      {p.act !== undefined ? <AbsoluteFill style={{ background: "radial-gradient(900px 340px at 100% 0%, rgba(16,24,32,.95) 20%, rgba(16,24,32,0) 100%)" }} /> : null}
      {p.sombre ? <AbsoluteFill style={{ background: `linear-gradient(0deg, rgba(16,24,32,.97) 22%, rgba(16,24,32,${p.sombre}) 62%, rgba(16,24,32,${p.sombre * 0.55}) 100%)` }} /> : null}
      {p.stats ? <AbsoluteFill style={{ background: "linear-gradient(270deg, rgba(16,24,32,.93) 0%, rgba(16,24,32,.6) 32%, rgba(16,24,32,0) 58%)", opacity: go(t, b(p.stats[0].beat), 0.8) }} /> : null}
      <div style={{ position: "absolute", left: M, bottom: 118 }}><Mots t={p.date} a={0.25} size={70} /><Up a={0.6} style={{ fontFamily: TEXTE, fontWeight: 500, fontSize: 34, color: C.blanc, marginTop: 14 }}>{p.place}</Up></div>
      {p.stats ? <div style={{ position: "absolute", right: M, top: p.stats.length > 1 ? 270 : 400, textAlign: "right" }}>{p.stats.map((s: any, i: number) => <Up key={i} a={b(s.beat) + 0.6} style={{ marginBottom: 46 }}><div style={{ ...num, fontSize: 158, lineHeight: 1, color: C.rouge }}>{s.t.replace(/ /g, "\u202f")}</div><div style={{ fontFamily: TEXTE, fontWeight: 600, fontSize: 36, color: C.blanc, marginTop: 8 }}>{s.l}</div></Up>)}</div> : null}
    </>
  );
};
const Mobile: React.FC = () => { const t = useT(); return <AbsoluteFill style={{ background: `radial-gradient(700px 700px at 50% 50%, #25475A, ${C.nuit2})`, display: "grid", placeItems: "center" }}>
  <div style={{ width: 380, height: 750, borderRadius: 56, border: `10px solid #3A4C5B`, background: C.nuit, padding: 34, boxSizing: "border-box", fontFamily: TEXTE, translate: `0px ${(1 - go(t, 0.2, 1)) * 120}px` }}>
    <div style={{ color: C.acier, fontWeight: 500, fontSize: 24, marginTop: 30 }}>Compte courant</div><div style={{ ...num, fontSize: 58, color: C.blanc, marginTop: 8 }}>{fmt(mix(25000, 0, go(t, 2.2, 1.4, doux)))}{"\u202f"}$</div>
    {[0, 1, 2].map((i) => <div key={i} style={{ height: 14, width: 200 + i * 35, background: C.nuit3, marginTop: i ? 20 : 54 }} />)}
    <div style={{ marginTop: 74, background: t > 1.8 ? C.rouge : C.vert, color: C.nuit, fontWeight: 700, fontSize: 28, textAlign: "center", padding: "24px 0", borderRadius: 14, scale: String(1 - 0.06 * Math.max(0, 1 - Math.abs(t - 1.8) * 6)) }}>{t > 1.8 ? "Virement envoyé" : "Tout transférer"}</div>
  </div></AbsoluteFill>; };
/** DEUX ÉPOQUES côte à côte. */
export const Deux: React.FC<S> = ({ p, dur }) => {
  const t = useT(), k = t / dur, g = go(t, 0, 0.9);
  const Side = (s: any, i: number) => <div key={i} style={{ position: "absolute", left: i ? 964 : 0, width: 956, top: 0, height: 1080, overflow: "hidden", translate: `0px ${(1 - g) * (i ? 1080 : -1080)}px` }}>{s.phone ? <Mobile /> : <Archive src={s.src} k={k} zoom={[1.04, 1.14]} />}<AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(16,24,32,.94), rgba(16,24,32,0) 45%)" }} /><div style={{ position: "absolute", left: i ? 60 : M, bottom: 110 }}><Mots t={s.label} a={0.7} size={130} /></div></div>;
  return <>{[p.a, p.b].map(Side)}<div style={{ position: "absolute", left: 956, width: 8, height: 1080 * g, background: C.vert }} /><div style={{ position: "absolute", left: 0, right: 0, top: 470, display: "flex", justifyContent: "center" }}><Etiquette a={1.6}>{p.gap}</Etiquette></div></>;
};
/** CHIFFRE CLÉ. */
export const Chiffre: React.FC<S> = ({ p, b }) => {
  const t = useT(), n = p.beat ?? 0, c = p.dir === "down" ? C.rouge : C.blanc;
  return (
    <>
      {p.map ? <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform="translate(260 130)"><CarteFond w={1500} h={800} o={0.55 * go(t, 0, 1.5)} /></g></svg> : null}
      <Avant p={p} fin={b(n)} />
      <AbsoluteFill style={{ justifyContent: "center", paddingLeft: M, paddingBottom: 30 }}>
        <Up a={b(n)} style={{ fontFamily: TEXTE, fontWeight: 600, fontSize: 44, color: C.blanc }}>{p.label}</Up>
        <div style={{ display: "flex", alignItems: "center", gap: 60, margin: "22px 0 26px" }}><Compteur to={p.to} from={p.from} a={b(n) + 0.35} d={2.2} dec={p.dec} pre={p.pre} suffix={p.suffix} size={330} color={c} style={{ letterSpacing: "-0.055em" }} />{p.dir ? <Fleche s={210} bas={p.dir === "down"} c={p.dir === "down" ? C.rouge : col(p.c)} k={go(t, b(n) + 0.9, 1.1, doux)} /> : null}</div>
        <div style={{ width: 620 * go(t, b(n) + 0.5, 1.2), height: 6, background: p.dir === "down" ? C.rouge : C.vert, marginBottom: 28 }} />
        <Up a={b(n) + 0.8} style={{ fontFamily: TEXTE, fontWeight: 500, fontSize: 40, color: C.texte2 }}>{p.sub}</Up>
      </AbsoluteFill>
    </>
  );
};
/** PHRASE CLÉ. */
export const Phrase: React.FC<S> = ({ p, b, dur }) => {
  const t = useT(), n = p.lines.length, size = p.size ?? (Math.max(...p.lines.map((l: string) => l.length)) > 34 ? 92 : 112);
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: `0 ${M}px` }}>
      <div style={{ position: "absolute", left: 0, top: 540 - 200 * go(t, 0.1, 1), width: 14, height: 400 * go(t, 0.1, 1), background: C.vert }} />
      {p.tags ? <div style={{ display: "flex", gap: 36, marginBottom: 70 }}>{p.tags.map((x: string, i: number) => { const a = b(0) + (b(1) - b(0)) * (0.42 + i * 0.18); return <Up key={x} a={a} style={{ position: "relative", border: `2px solid ${C.acier}`, padding: "16px 32px", fontFamily: TEXTE, fontWeight: 600, fontSize: 38, color: C.texte2 }}>{x}<div style={{ position: "absolute", left: -10, top: "50%", height: 6, width: `calc(${go(t, b(1) + 0.2 + i * 0.15, 0.5) * 100}% + 20px)`, background: C.rouge }} /></Up>; })}</div> : null}
      {p.lines.map((l: string, i: number) => <Mots key={i} t={l} size={size} c={col(p.c)} a={p.tags ? b(1) + 0.2 + i * 2.1 : b(i) < dur ? b(i) + 0.1 : b(0) + (dur - b(0)) * 0.42} style={{ marginBottom: i < n - 1 ? 46 : 0, lineHeight: 1.16 }} />)}
    </AbsoluteFill>
  );
};
/** LE CYCLE en cinq actes : motif conducteur de la chaîne. */
export const Cycle: React.FC<S> = ({ p, b, dur }) => {
  const t = useT(), noms: string[] = p.noms ?? ACTES, n = noms.length, R = 315, cx = 960, cy = 530, ang = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / n, coul = [C.vert, C.vert, C.ambre, C.rouge, C.rouge];
  let bt = 0; p.seq.forEach((_: any, i: number) => { if (t >= b(i)) bt = i; });
  const mode = p.seq[bt], u = t - b(bt), len = (bt + 1 < p.seq.length ? b(bt + 1) : dur) - b(bt);
  const allAt = p.seq.indexOf("all"), a0 = allAt < 0 ? 0 : b(allAt), L = Math.min(6.6, (allAt + 1 < p.seq.length && allAt >= 0 ? b(allAt + 1) : dur) - a0 - 0.6);
  const shown = (i: number) => (allAt < 0 ? go(t, 0.1 + i * 0.08, 0.5) : go(t, a0 + (i * L) / n, 0.5));
  let act = -1; if (mode === "all") act = Math.min(n - 1, Math.floor((u / L) * n)); else if (mode === "rev") act = u < len * 0.5 ? Math.min(3, Math.floor((u / (len * 0.5)) * 4)) : 4; else act = mode;
  const ring = allAt < 0 ? go(t, 0, 0.9) : go(t, a0, L, (x) => x), base = go(t, 0, 1.6, doux);
  const centre = p.calm && mode === 0 ? ["Le calme", "Le plus dangereux"] : act < 0 ? ["Le cycle", "Kindleberger – Minsky"] : [noms[act], `Acte ${act + 1}`];
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.nuit3} strokeWidth={12} pathLength={1} strokeDasharray={`${base} 2`} transform={`rotate(-90 ${cx} ${cy})`} />
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={act >= 0 ? coul[act] : C.vert} strokeWidth={12} pathLength={1} strokeDasharray={`${allAt >= 0 && mode !== "all" && act >= 0 ? 1 : ring * (allAt < 0 ? Math.max(0.02, act / n) : 0.8)} 2`} transform={`rotate(-90 ${cx} ${cy})`} opacity={act >= 0 ? 0.9 : 0} />
        {noms.map((_, i) => { const x = cx + R * Math.cos(ang(i)), y = cy + R * Math.sin(ang(i)), on = i === act; return <g key={i} opacity={Math.max(0.0, shown(i))}><circle cx={x} cy={y} r={on ? 46 + 3 * Math.sin(t * 5) : 34} fill={on ? coul[i] : C.nuit2} stroke={on ? coul[i] : C.acier} strokeWidth={5} /><text x={x} y={y + 13} textAnchor="middle" fill={on ? C.nuit : C.blanc} style={{ ...num, fontSize: 38 }}>{i + 1}</text></g>; })}
      </svg>
      {noms.map((nm, i) => { const c = Math.cos(ang(i)), s = Math.sin(ang(i)), side = Math.abs(c) < 0.1 ? 0 : Math.sign(c); return <div key={i} style={{ position: "absolute", top: cy + s * R - 28 + (side ? 0 : -100), ...(side > 0 ? { left: cx + c * R + 74 } : side < 0 ? { right: 1920 - (cx + c * R) + 74 } : { left: 0, right: 0, textAlign: "center" }), opacity: shown(i) * (act === i || act < 0 ? 1 : 0.55), fontFamily: TEXTE, fontWeight: 700, fontSize: 42, color: act === i ? coul[i] : C.blanc }}>{nm}</div>; })}
      <div style={{ position: "absolute", left: cx - 235, width: 470, top: cy - 78, textAlign: "center" }}><div style={{ fontFamily: TEXTE, fontWeight: 600, fontSize: 28, color: C.acier, marginBottom: 12 }}>{centre[1]}</div><div style={{ ...ttl, fontSize: centre[0].length > 11 ? 50 : 64, color: act >= 0 ? coul[act] : C.blanc }}>{centre[0]}</div></div>
    </>
  );
};
/** TITRE DE PARTIE. */
export const Partie: React.FC<S> = ({ p }) => { const t = useT(); return (
  <>
    <div style={{ position: "absolute", right: 60, top: 70, ...num, fontSize: 1000, lineHeight: 0.95, color: "transparent", WebkitTextStroke: `4px ${C.nuit3}`, translate: `${(1 - go(t, 0.1, 1.6)) * 90}px 0px` }}>{p.n}</div>
    <div style={{ position: "absolute", left: M, top: 400 }}><Up a={0.35} style={{ display: "flex", alignItems: "center", gap: 20, fontFamily: TEXTE, fontWeight: 600, fontSize: 36, color: C.vert, marginBottom: 26 }}><span style={{ width: 90 * go(t, 0.35, 0.9), height: 6, background: C.vert }} />Partie {p.n}</Up><Mots t={p.title} a={0.45} size={136} /><Up a={0.9} style={{ fontFamily: TEXTE, fontWeight: 500, fontSize: 42, color: C.texte2, marginTop: 30 }}>{p.sub}</Up></div>
  </>); };
/** EFFET DE LEVIER d'un achat à crédit. */
export const Marge: React.FC<S> = ({ p, b }) => {
  const t = useT(), U = 13.2, up = go(t, b(2) + 0.6, 1.4, doux), dn = go(t, b(3) + 0.4, 1.4, doux), val = 100 + 10 * up - 20 * dn, mise = val - 90, X = M, Y = 470;
  const lab: React.CSSProperties = { fontFamily: TEXTE, fontWeight: 600, fontSize: 32, color: C.texte2 };
  return (
    <>
      <Titre t="Le crédit, cet accélérateur" u="Achat de 100 $ d’actions, dont 90 $ empruntés" />
      <Up a={b(1)} style={{ position: "absolute", left: X, top: Y - 62, ...lab }}>Valeur des actions</Up>
      <div style={{ position: "absolute", left: X, top: Y, height: 170, width: val * U * go(t, b(1), 1), background: C.nuit3, overflow: "hidden", display: "flex", justifyContent: "flex-end" }}><div style={{ width: Math.max(0, mise) * U, height: 170, background: C.vert }} /></div>
      <Up a={b(1) + 0.3} style={{ position: "absolute", left: X + 30, top: Y + 55, ...num, fontSize: 52, color: C.blanc }}>90{"\u202f"}$ <span style={{ ...lab, letterSpacing: 0 }}>empruntés</span></Up>
      <div style={{ position: "absolute", left: X + 90 * U, top: Y - 40, width: 5, height: 250, background: C.rouge, opacity: go(t, b(1) + 0.5, 0.5) }} />
      <Up a={b(1) + 0.6} style={{ position: "absolute", left: X + 90 * U - 720, width: 700, textAlign: "right", top: Y + 184, ...lab, color: C.rouge }}>À rembourser, quoi qu’il arrive</Up>
      <Up a={b(1) + 0.8} style={{ position: "absolute", left: X, top: 760 }}><div style={lab}>Actions</div><div style={{ ...num, fontSize: 108, color: C.blanc }}>{fmt(val)}{"\u202f"}$</div></Up>
      <Up a={b(1) + 0.9} style={{ position: "absolute", left: 640, top: 760 }}><div style={lab}>Votre mise</div><div style={{ ...num, fontSize: 108, color: mise < 0.5 ? C.rouge : C.vert }}>{fmt(mise)}{"\u202f"}$</div></Up>
      <Etiquette a={b(2) + 1.7} style={{ position: "absolute", left: 1090, top: 800, opacity: 1 - go(t, b(3), 0.3) }}>+10 % → mise × 2</Etiquette><Etiquette a={b(3) + 1.5} c={C.rouge} style={{ position: "absolute", left: 1090, top: 800 }}>−10 % → mise à zéro</Etiquette>
    </>
  );
};
/** BOUCLE : mécanisme qui s'auto-alimente. */
export const Boucle: React.FC<S> = ({ p, b, dur }) => {
  const t = useT(), c = p.c ? col(p.c) : p.up ? C.vert : C.rouge, P = [[960, 330], [1430, 800], [490, 800]], n = 3, spin = Math.max(0, t - b(2) - 0.8);
  return (
    <>
      <Titre t={p.title} u={p.unit} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>{P.map((q, i) => { const z = P[(i + 1) % n], dx = z[0] - q[0], dy = z[1] - q[1], l = Math.hypot(dx, dy), pad = i === 1 ? 250 : 150, A = [q[0] + (dx / l) * pad, q[1] + (dy / l) * pad], B = [z[0] - (dx / l) * (pad + 14), z[1] - (dy / l) * (pad + 14)], k = go(t, b(Math.min(i, n - 1)) + (i === 2 ? 1.1 : 0.7), 0.9, doux), an = (Math.atan2(dy, dx) * 180) / Math.PI, u = (spin * 0.9) % 1; return <g key={i}><line x1={A[0]} y1={A[1]} x2={mix(A[0], B[0], k)} y2={mix(A[1], B[1], k)} stroke={c} strokeWidth={8} /><path d="M-26 -18L4 0L-26 18" transform={`translate(${B[0]} ${B[1]}) rotate(${an})`} fill="none" stroke={c} strokeWidth={8} opacity={k > 0.95 ? 1 : 0} />{spin > 0 ? <circle cx={mix(A[0], B[0], u)} cy={mix(A[1], B[1], u)} r={11} fill={C.blanc} /> : null}</g>; })}</svg>
      {P.map((q, i) => <Up key={i} a={b(i) + 0.1} style={{ position: "absolute", left: q[0] - 235, top: q[1] - 55, width: 470, height: 110, display: "grid", placeItems: "center", background: C.nuit2, borderLeft: `8px solid ${c}`, boxSizing: "border-box", fontFamily: TEXTE, fontWeight: 700, fontSize: 37, color: C.blanc }}>{p.nodes[i]}</Up>)}
      <div style={{ position: "absolute", left: 860, top: 545, scale: String(0.8 + 0.5 * go(t, b(2), Math.max(1, dur - b(2)), (x) => x)) }}><Fleche s={200} c={c} bas={!p.up} k={go(t, b(1), 1, doux)} /></div>
    </>
  );
};
/** MÉCANISME par étapes. */
export const Mecanisme: React.FC<S> = ({ p, b }) => {
  const t = useT(), n = p.steps.length, gap = 74, w = (1680 - gap * (n - 1)) / n, L = Math.max(3, (b(1) || 5) - b(0) - 1);
  return <><Titre t={p.title} u={p.unit} />{p.steps.map((s: any, i: number) => { const a = b(0) + 0.3 + (i * L) / n; return <React.Fragment key={i}>
    <Up a={a} style={{ position: "absolute", left: M + i * (w + gap), top: 390, width: w, height: 330, background: C.nuit2, borderTop: `8px solid ${i === n - 1 ? C.vert : C.acier}`, padding: 32, boxSizing: "border-box" }}><div style={{ ...num, fontSize: 40, color: C.acier }}>{i + 1}</div><div style={{ ...ttl, fontSize: 46, color: C.blanc, marginTop: 34 }}>{s.t}</div><div style={{ fontFamily: TEXTE, fontWeight: 500, fontSize: 30, lineHeight: 1.35, color: C.texte2, marginTop: 16 }}>{s.s}</div></Up>
    {i < n - 1 ? <svg width={gap} height={40} style={{ position: "absolute", left: M + (i + 1) * w + i * gap, top: 535 }}><path d="M12 20H58M42 6L58 20L42 34" fill="none" stroke={C.vert} strokeWidth={6} pathLength={1} strokeDasharray={`${go(t, a + 0.6, 0.6, doux)} 2`} /></svg> : null}</React.Fragment>; })}
    {p.stamp ? <div style={{ position: "absolute", right: M + 20, top: 660, rotate: "-7deg", opacity: go(t, b(1) + 0.9, 0.12), scale: String(2.2 - 1.2 * go(t, b(1) + 0.9, 0.35, Easing.in(Easing.quad))), background: C.vert, color: C.nuit, ...num, fontSize: 118, padding: "4px 40px 12px" }}>{p.stamp}</div> : null}</>;
};
/** LEVIER d'une banque : n carrés d'actifs pour 1 de fonds propres. */
export const Levier: React.FC<S> = ({ p, b }) => {
  const t = useT(), s = 92, g = 14;
  const lab: React.CSSProperties = { fontFamily: TEXTE, fontWeight: 600, fontSize: 34, color: C.texte2 };
  return <><Titre t={`${p.name} : plus de ${p.n} $ pour 1 $`} u="Un carré = 1 $ d’actifs" />
    <div style={{ position: "absolute", left: M, top: 330, width: (s + g) * 10, display: "flex", flexWrap: "wrap", gap: g }}>{Array.from({ length: p.n }, (_, i) => { const own = i === p.n - 1, a = b(0) + 0.8 + i * 0.07, gone = own ? go(t, b(1) + 1.2, 0.7, doux) : 0; return <div key={i} style={{ width: s, height: s, background: own ? C.vert : C.nuit3, opacity: go(t, a, 0.3) * (1 - gone), scale: String(1 - 0.6 * gone), outline: own ? `4px solid ${C.vert}` : undefined, outlineOffset: 5 }} />; })}</div>
    <Up a={b(0) + 1.5} style={{ position: "absolute", left: M, top: 705, display: "flex", gap: 60, ...lab }}><span><span style={{ display: "inline-block", width: 26, height: 26, background: C.nuit3, marginRight: 16 }} />Financés par la dette</span><span style={{ color: C.vert }}><span style={{ display: "inline-block", width: 26, height: 26, background: C.vert, marginRight: 16 }} />Fonds propres</span></Up>
    <div style={{ position: "absolute", left: 1290, top: 330 }}><Up a={b(1)} style={lab}>Baisse des actifs</Up><Compteur to={-3.3} dec={1} a={b(1) + 0.3} suffix=" %" size={128} color={C.rouge} style={{ marginTop: 14 }} /><Up a={b(1) + 1.6} style={{ ...lab, marginTop: 56 }}>Fonds propres restants</Up><Up a={b(1) + 1.8} style={{ ...num, fontSize: 128, color: C.rouge, marginTop: 6 }}>0{"\u202f"}$</Up></div></>;
};
/** OUVERTURE DE CRISE : la date tombe, le réseau se coupe. */
export const Crise: React.FC<S> = ({ p, b }) => {
  const t = useT(), N = Array.from({ length: 9 }, (_, i) => [1440 + (i ? 270 : 0) * Math.cos((i * Math.PI) / 4), 560 + (i ? 270 : 0) * Math.sin((i * Math.PI) / 4)]), E: number[][] = []; for (let i = 1; i < 9; i++) { E.push([0, i]); E.push([i, (i % 8) + 1]); if (i % 2) E.push([i, ((i + 1) % 8) + 1]); }
  const cut = b(1);
  return <>
    <svg width={1920} height={1080} style={{ position: "absolute" }}>{E.map(([a, z], i) => { const q = a === 0 ? go(t, 0.9, 0.5) : go(t, cut + 0.2 + (i % 11) * 0.16, 0.6, doux), A = N[a], Z = N[z]; return <g key={i} stroke={a === 0 && q > 0 ? C.rouge : C.acier} strokeWidth={4} opacity={(1 - 0.85 * q) * go(t, 0, 0.6)}><line x1={A[0]} y1={A[1]} x2={mix(Z[0], A[0], q * 0.6)} y2={mix(Z[1], A[1], q * 0.6)} /></g>; })}
      {N.map((q, i) => <g key={i}><circle cx={q[0]} cy={q[1]} r={i ? 34 : 62} fill={i ? (t > cut + 0.4 + i * 0.15 ? C.nuit2 : C.nuit3) : t > 0.9 ? C.rouge : C.nuit3} stroke={i ? C.acier : C.rouge} strokeWidth={4} /></g>)}
      <circle cx={N[0][0]} cy={N[0][1]} r={62 + 320 * go(t, 0.9, 1.6)} fill="none" stroke={C.rouge} strokeWidth={5} opacity={t > 0.9 ? 1 - go(t, 0.9, 1.6) : 0} /></svg>
    <div style={{ position: "absolute", left: M, top: 330, width: 960 }}><Up a={0.1} style={{ fontFamily: TEXTE, fontWeight: 700, fontSize: 44, color: C.rouge, marginBottom: 26 }}>{p.date}</Up><Mots t={p.title} a={0.3} size={104} /><Up a={cut} style={{ fontFamily: TEXTE, fontWeight: 500, fontSize: 40, color: C.texte2, marginTop: 36 }}>{p.sub}</Up></div></>;
};
/** TROIS CHIFFRES. */
export const Trois: React.FC<S> = ({ p, b }) => { const t = useT(); return <><Titre t={p.title} u={p.unit} />{p.items.map((it: any, i: number) => <div key={i} style={{ position: "absolute", left: M, top: 270 + i * 232, width: 1680 }}><div style={{ height: 2, width: `${go(t, b(i), 1) * 100}%`, background: C.nuit3 }} /><Up a={b(i) + 0.1} style={{ position: "absolute", top: 62 }}><div style={{ fontFamily: TEXTE, fontWeight: 700, fontSize: 46, color: C.blanc }}>{it.l}</div><div style={{ fontFamily: TEXTE, fontWeight: 500, fontSize: 30, color: C.acier, marginTop: 10 }}>{it.s}</div></Up><div style={{ position: "absolute", right: 0, top: 48 }}><Compteur to={it.to} a={b(i) + 0.3} pre={it.pre} dec={it.dec} suffix={it.suffix} size={150} color={it.c === "green" ? C.vert : it.c === "amber" ? C.ambre : it.c === "white" ? C.blanc : C.rouge} /></div></div>)}</>; };
/** COMPARATIF en deux colonnes. */
export const Comparatif: React.FC<S> = ({ p, b }) => { const t = useT(); return <><Titre t={p.title} u={p.unit} />{[p.a, p.b].map((s: any, i: number) => <div key={i} style={{ position: "absolute", left: M + i * 860, top: 280, width: 820, height: 640, background: i ? C.nuit2 : "transparent", borderTop: `8px solid ${i ? C.vert : C.ambre}`, padding: "44px 48px", boxSizing: "border-box", opacity: go(t, 0.2 + i * 0.2, 0.6) }}><div style={{ ...ttl, fontSize: 60, color: i ? C.vert : C.ambre, marginBottom: 34 }}>{s.t}</div>{s.rows.map((r: string, j: number) => <Up key={j} a={(j < 2 ? b(0) + 0.6 + j * 1.2 : b(1) + 0.4) + i * 0.35} style={{ borderTop: `1.5px solid ${C.nuit3}`, padding: "32px 0", fontFamily: TEXTE, fontWeight: 600, fontSize: 39, color: C.blanc }}>{r}</Up>)}</div>)}</>; };
/** LEÇONS / points à retenir. */
export const Lecons: React.FC<S> = ({ p, b }) => { const t = useT(); let cur = 0; p.items.forEach((_: any, i: number) => { if (t > b(i)) cur = i; }); return <><Titre t={p.title} />{p.items.map((it: any, i: number) => <Up key={i} a={b(i) + 0.1} style={{ position: "absolute", left: M, top: 270 + i * 225, width: 1680, height: 200, boxSizing: "border-box", background: cur === i ? C.nuit2 : "transparent", borderLeft: `10px solid ${cur === i ? C.vert : C.nuit3}`, padding: "0 50px", display: "flex", alignItems: "center", gap: 56 }}><div style={{ ...num, fontSize: 110, width: 80, color: cur === i ? C.vert : C.acier }}>{i + 1}</div><div><div style={{ ...ttl, fontSize: 54, color: C.blanc }}>{it.t}</div><div style={{ fontFamily: TEXTE, fontWeight: 500, fontSize: 34, color: C.texte2, marginTop: 14 }}>{it.s}</div></div></Up>)}</>; };
/** CITATION. */
export const Citation: React.FC<S> = ({ p, b }) => { const t = useT(); return <AbsoluteFill style={{ justifyContent: "center", padding: "0 220px" }}><div style={{ width: 130 * go(t, 0.1, 0.8), height: 14, background: C.vert, marginBottom: 50 }} /><Mots t={p.t} a={b(0) + 0.2} size={74} style={{ lineHeight: 1.24 }} /><Up a={b(0) + 1.4} style={{ fontFamily: TEXTE, fontWeight: 600, fontSize: 38, color: C.blanc, marginTop: 54 }}>{p.who}<span style={{ color: C.acier, fontWeight: 500 }}>&ensp;{p.ref}</span></Up></AbsoluteFill>; };
/** FICHE : entreprise ou personnalité. */
export const Fiche: React.FC<S> = ({ p, b, dur }) => { const t = useT(); return <>
  <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 1080, background: C.nuit2, overflow: "hidden", display: "grid", placeItems: "center" }}>{p.src ? <Archive src={p.src} k={t / dur} /> : p.personne ? <svg width={520} height={720} viewBox="0 0 520 720" style={{ marginTop: 360 }}><circle cx={260} cy={170} r={130} fill={C.nuit3} /><path d="M0 720C0 460 110 360 260 360S520 460 520 720Z" fill={C.nuit3} /></svg> : <div style={{ ...ttl, fontSize: 260, color: C.nuit3 }}>{p.sigle}</div>}<div style={{ position: "absolute", right: 0, top: 0, width: 10, height: 1080 * go(t, 0.1, 1), background: C.vert }} /></div>
  <div style={{ position: "absolute", left: 820, top: 190, width: 980 }}><Up a={0.3} style={{ fontFamily: TEXTE, fontWeight: 600, fontSize: 34, color: C.vert, marginBottom: 18 }}>{p.type}</Up><Mots t={p.name} a={0.35} size={100} /><Up a={0.8} style={{ fontFamily: TEXTE, fontWeight: 500, fontSize: 38, lineHeight: 1.45, color: C.texte2, margin: "30px 0 50px" }}>{p.desc}</Up>{p.rows.map((r: string[], i: number) => <Up key={i} a={b(0) + 1.1 + i * 0.22} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderTop: `1.5px solid ${C.nuit3}`, padding: "26px 0", fontFamily: TEXTE, fontWeight: 500, fontSize: 34, color: C.texte2 }}>{r[0]}<span style={{ ...num, fontSize: 48, color: C.blanc }}>{r[1]}</span></Up>)}</div></>; };
/** SURIMPRESSIONS à fond transparent pour DaVinci Resolve. */
export const Bandeau: React.FC<{ nom: string; role: string }> = ({ nom, role }) => { const t = useT(), out = go(t, 4.3, 0.6, Easing.in(Easing.cubic)), k = go(t, 0.1, 0.7) * (1 - out); return <div style={{ position: "absolute", left: M, bottom: 120, display: "flex" }}><div style={{ width: 12, height: 150 * k, alignSelf: "flex-end", background: C.vert }} /><div style={{ background: C.nuit, padding: "26px 54px 28px 34px", clipPath: `inset(0 ${(1 - go(t, 0.35, 0.8) * (1 - out)) * 100}% 0 0)` }}><div style={{ ...ttl, fontSize: 52, color: C.blanc, whiteSpace: "nowrap" }}>{nom}</div><div style={{ fontFamily: TEXTE, fontWeight: 500, fontSize: 30, color: C.texte2, marginTop: 12 }}>{role}</div></div></div>; };
export { Volet, TITRE };
/** VILLE QUI S'ÉLECTRIFIE : prospérité, modernisation. p.words apparaissent pendant la phrase 2. */
const alea = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
export const Ville: React.FC<S> = ({ p, b, dur }) => {
  const t = useT(), nuit = go(t, 0, 1.2), Lq = (b(1) || 3), lum = (s: number) => go(t, 0.8 + s * (Lq + 3), 0.25), sol = 900;
  const plan = (n: number, k: number, hmin: number, hmax: number, fill: string, w0: number, par: number) => Array.from({ length: n }, (_, i) => {
    const w = w0 * (0.7 + 0.7 * alea(i + k)), h = hmin + (hmax - hmin) * alea(i * 3 + k * 7) ** 1.5, x = -60 + i * (2060 / n) - par * (t / dur), etage = alea(i * 5 + k) > 0.55;
    const cols = Math.floor((w - 24) / 30), rows = Math.floor((h - 40) / 44);
    return <g key={`${k}-${i}`}><rect x={x} y={sol - h} width={w} height={h} fill={fill} />{etage ? <><rect x={x + w * 0.22} y={sol - h - 60} width={w * 0.56} height={62} fill={fill} /><rect x={x + w * 0.4} y={sol - h - 104} width={w * 0.2} height={46} fill={fill} /><rect x={x + w / 2 - 2} y={sol - h - 170} width={4} height={70} fill={fill} /></> : null}
      {k === 1 ? null : Array.from({ length: cols * rows }, (_, j) => { const r = alea(i * 97 + j * 13 + k); return r > 0.62 ? null : <rect key={j} x={x + 16 + (j % cols) * 30} y={sol - h + 26 + Math.floor(j / cols) * 44} width={13} height={21} fill={r < 0.05 ? C.vert : C.ambre} opacity={(0.45 + 0.5 * alea(j + i)) * lum(r / 0.62)} />; })}</g>; });
  const wa = (i: number) => b(1) + 1.7 + i * 1.0, auto = (i: number, s: number, v: number) => { const x = ((t * v + i * 700) % 2500) - 250; return <g key={i} transform={`translate(${s > 0 ? x : 1920 - x} ${sol + 58 + (s > 0 ? 34 : 0)}) scale(${s} 1)`} opacity={go(t, b(1) + 1.2, 0.8)}><path d="M-10 -8H96V-30L70 -34L62 -66H8L2 -34L-10 -30Z" fill="#0A1016" stroke={C.acier} strokeWidth={2.5} /><circle cx={14} cy={-6} r={15} fill="#0A1016" stroke={C.acier} strokeWidth={4} /><circle cx={76} cy={-6} r={15} fill="#0A1016" stroke={C.acier} strokeWidth={4} /><path d="M98 -24L330 -46V10Z" fill={C.ambre} opacity={0.16} /><circle cx={97} cy={-23} r={5} fill={C.ambre} /></g>; };
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: nuit }}>
        <defs><linearGradient id="ciel" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={C.nuit} /><stop offset="1" stopColor="#2F4A5C" /></linearGradient></defs>
        <rect width={1920} height={sol} fill="url(#ciel)" />{plan(15, 1, 260, 620, "#20313E", 150, 20)}{plan(12, 2, 170, 520, "#182530", 170, 50)}{plan(10, 3, 90, 300, "#111B24", 210, 95)}
        <rect y={sol} width={1920} height={180} fill="#0C1319" />{[0, 1, 2].map((i) => auto(i, 1, 260))}{[0, 1].map((i) => auto(i + 3, -1, 210))}
        {[0, 1, 2, 3].map((i) => { const u = ((t - wa(2)) * 0.5 + i * 0.25) % 1; return t > wa(2) ? <circle key={i} cx={1500} cy={250} r={20 + 300 * u} fill="none" stroke={C.vert} strokeWidth={4} opacity={0.7 * (1 - u)} /> : null; })}
        <g opacity={go(t, wa(2) - 0.6, 0.6)}><path d="M1500 250L1462 620H1538Z M1482 420H1518 M1474 510H1526" fill="none" stroke={C.blanc} strokeWidth={5} /><circle cx={1500} cy={250} r={9} fill={C.vert} /></g>
      </svg>
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(16,24,32,.9) 0%, rgba(16,24,32,.55) 32%, rgba(16,24,32,0) 58%), radial-gradient(900px 340px at 100% 0%, rgba(16,24,32,.95) 20%, rgba(16,24,32,0) 100%)" }} />
      <div style={{ position: "absolute", left: M, top: 210 }}><Mots t={p.title} a={0.3} size={92} />{p.words.map((w: string, i: number) => <Up key={w} a={wa(i)} style={{ display: "flex", alignItems: "center", gap: 26, marginTop: i ? 24 : 54, fontFamily: TEXTE, fontWeight: 700, fontSize: 52, color: C.blanc }}><span style={{ width: 12, height: 52, background: C.vert }} />{w}</Up>)}</div>
    </>
  );
};
