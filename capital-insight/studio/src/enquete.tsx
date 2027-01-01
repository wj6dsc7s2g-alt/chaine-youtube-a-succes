import React from "react";
import { Easing } from "remotion";
import { C, M, TEXTE } from "./theme";
import { doux, fmt, go, mix, Mots, num, S, Titre, ttl, Up, useT } from "./lib";

const txt = (s: number, c: string = C.blanc, w = 600): React.CSSProperties => ({ fontFamily: TEXTE, fontWeight: w, fontSize: s, color: c });
const PAPIER = "#EFEBE1", ENCRE = "#1B2129";
/** TICKET DE CAISSE : p.items = {l, a (ancien prix), z (nouveau prix)}. Les nouveaux prix tombent à la phrase 1. p.fin = phrase finale à la place du titre. */
export const Ticket: React.FC<S> = ({ p, b, dur }) => {
  const t = useT(), n = p.items.length, H = 300 + n * 92 + 150, k = go(t, 0.1, 1.6, doux), sum = (q: "a" | "z") => p.items.reduce((s: number, i: any) => s + i[q], 0);
  const t2 = p.fin ? -9 : b(1) + 0.2, tot = go(t, t2 + n * 0.45, 1.2), eur = (v: number) => fmt(v, 2) + "\u202f€";
  return (
    <>
      <div style={{ position: "absolute", left: 1000, top: 90, width: 760, height: H * k, overflow: "hidden", rotate: "1.2deg", scale: String(mix(1, 1.035, t / dur)), filter: "drop-shadow(0 30px 50px rgba(0,0,0,.5))" }}>
        <div style={{ position: "absolute", left: 0, bottom: 0, width: 760, height: H, background: PAPIER, boxSizing: "border-box", padding: "50px 56px", clipPath: `polygon(0 0,100% 0,100% calc(100% - 18px),${Array.from({ length: 39 }, (_, i) => `${100 - ((i + 1) / 40) * 100}% ${i % 2 ? "calc(100% - 18px)" : "100%"}`).join(",")},0 calc(100% - 18px))` }}>
          <div style={{ ...ttl, fontSize: 42, color: ENCRE }}>LE MÊME PANIER</div>
          <div style={{ display: "flex", ...txt(27, "#5C6570"), marginTop: 26, paddingBottom: 18, borderBottom: `3px dashed #9AA0A6` }}><span style={{ flex: 1 }} /><span style={{ width: 170, textAlign: "right" }}>{p.la}</span><span style={{ width: 180, textAlign: "right", opacity: go(t, t2 - 0.2, 0.4) }}>{p.lz}</span></div>
          {p.items.map((it: any, i: number) => { const z = go(t, t2 + i * 0.45, 0.35); return <div key={i} style={{ display: "flex", alignItems: "center", height: 92, ...txt(33, ENCRE) }}><span style={{ flex: 1 }}>{it.l}</span><span style={{ ...num, fontSize: 36, width: 170, textAlign: "right", color: "#5C6570" }}>{eur(it.a)}</span><span style={{ ...num, fontSize: 40, width: 180, textAlign: "right", color: "#B3261E", opacity: z, translate: `${(1 - z) * 24}px 0px` }}>{eur(it.z)}</span></div>; })}
          <div style={{ display: "flex", alignItems: "center", borderTop: `3px dashed #9AA0A6`, paddingTop: 26, ...ttl, fontSize: 42, color: ENCRE }}><span style={{ flex: 1 }}>TOTAL</span><span style={{ ...num, fontSize: 42, width: 170, textAlign: "right", color: "#5C6570" }}>{eur(sum("a"))}</span><span style={{ ...num, fontSize: 48, width: 200, textAlign: "right", color: "#B3261E", opacity: tot }}>{eur(mix(sum("a"), sum("z"), tot))}</span></div>
        </div>
      </div>
      <div style={{ position: "absolute", left: M, top: 330, width: 800 }}>
        {p.fin ? <><Mots t={p.fin[0]} a={b(0) + 0.4} size={92} /><div style={{ height: 50 }} /><Mots t={p.fin[1]} a={b(1) + 0.3} size={92} c={C.ambre} /></>
          : <><Up a={0.5} style={txt(38, C.texte2, 500)}>{p.label}</Up><div style={{ ...num, fontSize: 190, color: C.rouge, lineHeight: 1, marginTop: 30, opacity: go(t, t2 + n * 0.45, 0.4) }}>+{fmt(tot * (sum("z") / sum("a") - 1) * 100, 1)}<span style={{ fontSize: 120 }}>{"\u202f"}%</span></div><Up a={t2 + n * 0.45 + 0.4} style={{ ...txt(34, C.texte2, 500), marginTop: 30 }}>{p.sub}</Up></>}
      </div>
    </>
  );
};
/** TABLEAU DES SUSPECTS. p.on = suspect éclairé ; p.v = verdicts déjà rendus (null = en cours) ; p.tous = les cartes se retournent phrase par phrase. */
export const Suspects: React.FC<S> = ({ p, b }) => {
  const t = useT(), N = p.noms ?? ["L'énergie", "Les marges", "Les salaires", "La monnaie"], g = 36, w = (1680 - 3 * g) / 4;
  const ic = ["M70 10L25 78H62L50 130L105 55H68Z", "M15 120V80H40V120ZM55 120V50H80V120ZM95 120V15H120V120Z", "M67 15A25 25 0 1 1 66 15ZM15 125Q15 78 67 78Q120 78 120 125Z", "M67 15A52 52 0 1 1 66 15ZM67 35A32 32 0 1 0 68 35Z"];
  return <><Titre t={p.title} u={p.unit} />{N.map((n: string, i: number) => {
    const on = p.on === i, neuf = p.on === i && p.verdict, v = neuf ? p.verdict : p.v?.[i], a = p.intro ? 0.3 + i * 0.14 : 0.15 + i * 0.07, vu = p.intro ? go(t, b(1) + 0.1 + i * 1.05, 0.5) : 1, av = neuf ? b(p.vb ?? 1) + 0.3 : a + 0.3, op = p.on === undefined || on ? 1 : 0.42, k = go(t, av, 0.3, Easing.in(Easing.quad));
    return <Up key={i} a={a} style={{ position: "absolute", left: M + i * (w + g), top: 330 }}><div style={{ opacity: op, width: w, height: 480, background: C.nuit2, borderTop: `8px solid ${on ? C.vert : C.acier}`, boxSizing: "border-box", padding: 36, position: "relative" }}>
      {p.intro ? <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", ...ttl, fontSize: 200, color: C.nuit3, opacity: 1 - vu }}>?</div> : null}<div style={{ opacity: vu }}>
      <svg width={135} height={135}><path d={ic[i]} fill={on || p.on === undefined ? C.blanc : C.acier} fillRule="evenodd" /></svg>
      <div style={{ ...num, fontSize: 30, color: C.acier, marginTop: 30 }}>Suspect n° {i + 1}</div><div style={{ ...ttl, fontSize: 47, color: C.blanc, marginTop: 10 }}>{n}</div></div>
      {v ? <div style={{ position: "absolute", left: 24, right: 24, bottom: 30, textAlign: "center", rotate: neuf ? "-3deg" : "0deg", opacity: k, scale: String(neuf ? 1.9 - 0.9 * k : 1), ...ttl, fontSize: 36, padding: "14px 0", background: v.c === "red" ? C.rouge : v.c === "amber" ? C.ambre : C.vert, color: C.nuit }}>{v.t}</div> : null}
    </div></Up>; })}
    {p.q ? <div style={{ position: "absolute", left: M, top: 880 }}><Mots t={p.q} a={b(2)} size={62} /></div> : null}</>;
};
/** LE BILLET QUI FOND : 100 cases = 1 000 €. p.r = [{t: taux, n: cases restantes}] ; une étape par phrase. */
export const Fonte: React.FC<S> = ({ p, b }) => {
  const t = useT(), c = 20, W = 1030, s = W / c, E = p.r, i = Math.max(0, E.reduce((m: number, _: any, j: number) => (t >= b(j + 1) ? j : m), -1)), deb = t < b(1), reste = (j: number) => E[j].n;
  const k = deb ? 0 : go(t, b(i + 1) + 0.2, 1.8, doux), cur = deb ? 100 : mix(i ? reste(i - 1) : 100, reste(i), k);
  return <><Titre t={p.title} u={p.unit} />
    <div style={{ position: "absolute", left: M, top: 400, width: W, height: s * 5 * 1.55 }}>{Array.from({ length: 100 }, (_, j) => { const o = Math.max(0, Math.min(1, cur - (99 - ((j * 37) % 100)))); return <div key={j} style={{ position: "absolute", left: (j % c) * s, top: Math.floor(j / c) * s * 1.55, width: s - 7, height: s * 1.55 - 7, background: C.vert, opacity: (0.1 + 0.9 * o) * go(t, 0.2 + j * 0.006, 0.4), translate: `0px ${(1 - o) * 14}px` }} />; })}</div>
    <div style={{ position: "absolute", left: 1270, top: 390 }}><div style={txt(34, C.texte2)}>{deb ? "Aujourd’hui" : "Après 20 ans, à"}</div><div style={{ ...num, fontSize: 74, color: C.ambre, height: 96, marginTop: 8 }}>{deb ? "" : E[i].t}</div><div style={{ ...num, fontSize: 168, color: C.blanc, lineHeight: 1 }}>{fmt(cur * 10)}<span style={{ fontSize: 92 }}>{"\u202f"}€</span></div><div style={{ ...txt(32, C.acier, 500), marginTop: 24 }}>de pouvoir d’achat</div></div></>;
};
/** L'ADDITION : une facture passe de main en main. p.qui = 3 acteurs ; p.dit = ce que chacun fait. */
export const Addition: React.FC<S> = ({ p, b, dur }) => {
  const t = useT(), w = 480, g = 120, X = [0, 1, 2].map((i) => M + i * (w + g)), y = 560;
  const pas = [b(0) + 1.2, b(1) + 0.3, b(2) + 0.3], m = go(t, pas[1], 1.1, doux) + go(t, pas[2], 1.1, doux), x = X[0] + w / 2 + m * (w + g), ar = Math.sin((m % 1) * Math.PI) * 60;
  return <><Titre t={p.title} u={p.unit} />{p.qui.map((q: string, i: number) => { const on = Math.round(m) === i && t > pas[0]; return <Up key={i} a={0.2 + i * 0.15} style={{ position: "absolute", left: X[i], top: y, width: w, height: 300, background: C.nuit2, border: `3px solid ${on ? C.rouge : C.nuit3}`, boxSizing: "border-box", padding: 36 }}><div style={{ ...ttl, fontSize: 48, color: C.blanc }}>{q}</div><div style={{ ...txt(34, C.texte2, 500), lineHeight: 1.35, marginTop: 24, opacity: go(t, pas[i] + (i ? 0.9 : 0), 0.5) }}>{p.dit[i]}</div></Up>; })}
    {[0, 1].map((i) => <svg key={i} width={g} height={60} style={{ position: "absolute", left: X[i] + w, top: y + 120 }}><path d="M20 30H96M76 10L98 30L76 50" fill="none" stroke={C.rouge} strokeWidth={7} pathLength={1} strokeDasharray={`${go(t, pas[i + 1], 0.8, doux)} 2`} /></svg>)}
    <Up a={pas[0] - 0.4} style={{ position: "absolute", left: x - 130, top: 300 - ar }}><div style={{ width: 260, height: 200, background: PAPIER, rotate: `${-4 + 3 * Math.sin((t / dur) * 9)}deg`, boxSizing: "border-box", padding: "26px 28px", boxShadow: "0 20px 40px rgba(0,0,0,.45)" }}><div style={{ ...ttl, fontSize: 32, color: ENCRE }}>{p.facture}</div><div style={{ height: 4, background: "#9AA0A6", margin: "20px 0 12px", width: "70%" }} /><div style={{ height: 4, background: "#9AA0A6", width: "48%" }} /><div style={{ ...num, fontSize: 42, color: "#B3261E", textAlign: "right" }}>+ cher</div></div></Up></>;
};
