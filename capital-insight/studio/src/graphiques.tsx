import React from "react";
import { Easing } from "remotion";
import { geoNaturalEarth1, geoPath, geoGraticule10 } from "d3-geo";
import { feature } from "topojson-client";
import monde from "world-atlas/countries-110m.json";
import series from "./data/series.json";
import { C, M, TEXTE, TITRE, col } from "./theme";
import { Avant, Compteur, doux, Etiquette, fmt, go, mix, num, S, Titre, Up, useT } from "./lib";

type Pt = [string, number];
const DATA = series as unknown as Record<string, Pt[]>;
/** Données : nom d'une série de data/series.json, ou points donnés directement [["2020-01", 12], …]. */
export const pts = (s: any): Pt[] => (Array.isArray(s.d) ? s.d : DATA[s.d]).filter((r: Pt) => (!s.from || r[0] >= s.from) && (!s.to || r[0] <= s.to));
const an = (m: string) => +m.slice(0, 4) + ((+m.slice(5, 7) || 1) - 1) / 12;
const pas = (range: number, n = 4) => { const r = range / n, p = 10 ** Math.floor(Math.log10(r)); return [1, 2, 2.5, 5, 10].map((q) => q * p).find((q) => q >= r)!; };
const axe: React.CSSProperties = { fontFamily: TEXTE, fontWeight: 500, fontSize: 26, fontVariantNumeric: "tabular-nums" };

/** COURBE : bourse, indice, inflation, dette… Données actualisables. */
export const Courbe: React.FC<S> = ({ p, b, dur }) => {
  const t = useT(), big = p.big, w = big ? 1130 : 1590, h = 580, X = M + 90, Y = 312;
  const L = p.series.map((s: any) => ({ ...s, q: pts(s).map((r) => [an(r[0]), r[1]] as [number, number]) }));
  const all = L.flatMap((s: any) => s.q), x0 = Math.min(...all.map((q: any) => q[0])), x1 = Math.max(...all.map((q: any) => q[0]));
  const vmax = Math.max(...all.map((q: any) => q[1])), vmin = Math.min(...all.map((q: any) => q[1]));
  const st = pas(vmax - (p.zero === false ? vmin : 0)), lo = p.zero === false ? Math.floor(vmin / st) * st : Math.min(0, Math.floor(vmin / st) * st), hi = Math.ceil((vmax * 1.02) / st) * st;
  const sx = (v: number) => X + ((v - x0) / (x1 - x0)) * w, sy = (v: number) => Y + h - ((v - lo) / (hi - lo)) * h;
  // Tracé : en une fois, ou par étapes (stops) calées sur les phrases
  const stops: number[] = (p.stops ?? [null]).map((s: any) => (s ? (an(s) - x0) / (x1 - x0) : 1));
  let k = 0;
  stops.forEach((s, i) => { const prev = i ? stops[i - 1] : 0; k += (s - prev) * go(t, b(i) + 0.15, Math.min(4.2, Math.max(2, dur * 0.42 / stops.length + 1)), doux); });
  const cur = x0 + (x1 - x0) * k, yr = pas(x1 - x0, big ? 5 : 7) < 1 ? 1 : Math.max(1, Math.round(pas(x1 - x0, big ? 5 : 7)));
  const years: number[] = []; for (let y = Math.ceil(x0 / yr) * yr; y <= x1 + 0.01; y += yr) years.push(y);
  const vs: number[] = []; for (let v = lo; v <= hi + 1e-6; v += st) vs.push(v);
  const at = (q: [number, number][], x: number) => { let i = q.findIndex((r) => r[0] >= x); if (i < 0) return q[q.length - 1][1]; if (!i) return q[0][1]; const [a, z] = [q[i - 1], q[i]]; return mix(a[1], z[1], (x - a[0]) / (z[0] - a[0] || 1)); };
  return (
    <>
      <Titre t={p.title} u={p.unit} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {vs.map((v, i) => <g key={i} opacity={go(t, 0.1 + i * 0.05, 0.5)}><line x1={X} x2={X + w} y1={sy(v)} y2={sy(v)} stroke={v === 0 ? C.acier : C.nuit3} strokeWidth={v === 0 ? 2 : 1.5} /><text x={X - 20} y={sy(v) + 9} textAnchor="end" fill={C.acier} {...{ style: axe }}>{fmt(v, st % 1 ? 1 : 0)}</text></g>)}
        {years.map((y) => <text key={y} x={sx(y)} y={Y + h + 44} textAnchor="middle" fill={C.acier} opacity={go(t, 0.2, 0.6)} style={axe}>{y}</text>)}
        {L.map((s: any, i: number) => {
          const q = s.q.filter((r: any) => r[0] <= cur), hy = at(s.q, cur), c = col(s.c); if (k <= 0) return null;
          const d = "M" + [...q.map((r: any) => `${sx(r[0]).toFixed(1)} ${sy(r[1]).toFixed(1)}`), `${sx(cur).toFixed(1)} ${sy(hy).toFixed(1)}`].join("L");
          return <g key={i}>
            <defs><linearGradient id={`g${i}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={c} stopOpacity=".28" /><stop offset="1" stopColor={c} stopOpacity="0" /></linearGradient></defs>
            {L.length === 1 ? <path d={`${d}L${sx(cur)} ${sy(Math.max(lo, 0))}L${sx(x0)} ${sy(Math.max(lo, 0))}Z`} fill={`url(#g${i})`} /> : null}
            <path d={d} fill="none" stroke={c} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
            <circle cx={sx(cur)} cy={sy(hy)} r={18 + 5 * Math.sin(t * 4)} fill={c} opacity={0.22} /><circle cx={sx(cur)} cy={sy(hy)} r={10} fill={c} stroke={C.nuit} strokeWidth={3} />
            {s.l ? <text x={sx(cur) + (k > 0.8 ? -24 : 26)} textAnchor={k > 0.8 ? "end" : "start"} y={sy(hy) - 28} fill={c} style={{ ...axe, fontWeight: 700, fontSize: 32 }}>{s.l}</text> : null}
          </g>;
        })}
        {(p.marks ?? []).map((m: any, i: number) => { const x = an(m.x), y = at(L[0].q, x), o = cur >= x - 0.02 ? 1 : 0; return <g key={i} opacity={o}><circle cx={sx(x)} cy={sy(y)} r={11} fill={C.nuit} stroke={C.blanc} strokeWidth={4} /><text x={sx(x) + (m.dx ?? 24)} y={sy(y) + (m.below ? 10 : -18)} fill={C.blanc} style={{ ...axe, fontWeight: 700, fontSize: 30 }}>{m.l}</text></g>; })}
      </svg>
      {big ? <div style={{ position: "absolute", left: X + w + 80, top: 390 }}>
        <Up a={b(big.beat)} style={{ fontFamily: TEXTE, fontWeight: 600, fontSize: 32, color: C.texte2, marginBottom: 16 }}>{big.label}</Up>
        <Compteur to={big.to} from={big.from} a={b(big.beat) + 0.3} d={3} pre={big.pre} suffix={big.suffix} size={128} color={big.to < 0 ? C.rouge : C.blanc} />
        <Up a={b(big.beat) + 0.6} style={{ fontFamily: TEXTE, fontWeight: 500, fontSize: 27, color: C.acier, marginTop: 20 }}>{big.sub}</Up>
        {p.tag ? <Etiquette a={b(p.tag.beat) + 0.3} c={col(p.series[0].c)} style={{ marginTop: 44 }}>{p.tag.t}</Etiquette> : null}
      </div> : p.tag ? <Etiquette a={b(p.tag.beat) + 1.6} c={col(p.series[0].c)} style={{ position: "absolute", top: 330, ...(L[0].q[L[0].q.length - 1][1] > L[0].q[0][1] && !p.tag.right ? { left: X + 40 } : { right: M + 10 }) }}>{p.tag.t}</Etiquette> : null}
    </>
  );
};

/** BARRES verticales ; b = phrase où la barre apparaît. */
export const Barres: React.FC<S> = ({ p, b }) => {
  const t = useT(), n = p.items.length, H = 500, Y = 860, W = 1680, max = p.max ?? Math.max(...p.items.map((i: any) => i.v)) * 1.08, gap = n > 3 ? 56 : 120, bw = Math.min(330, (W - gap * (n - 1)) / n), tot = bw * n + gap * (n - 1), x0 = M + (n <= 3 ? (W - tot) / 2 : 0);
  return (
    <>
      <Titre t={p.title} u={p.unit} />
      <Avant p={p} fin={b(p.items[0].b ?? 0)} />
      <div style={{ position: "absolute", left: M, right: M, top: Y, height: 2, background: C.acier }} />
      {p.items.map((it: any, i: number) => {
        const a = it.b !== undefined ? b(it.b) + 0.2 : b(0) + 0.3 + i * 0.28, k = go(t, a, 1.3), c = it.hl ? col(p.c) : C.acier, h = (it.v / max) * H * k;
        return <React.Fragment key={i}>
          <div style={{ position: "absolute", left: x0 + i * (bw + gap), width: bw, top: Y - h, height: h, background: `linear-gradient(${c}, ${c}cc)` }} />
          <div style={{ position: "absolute", left: x0 + i * (bw + gap) - 60, width: bw + 120, top: Y - h - 82, display: "flex", justifyContent: "center" }}><Compteur to={it.v} a={a} d={1.3} dec={p.dec} pre={it.pre} suffix={p.suffix} size={it.hl ? (n > 4 ? 58 : 66) : n > 4 ? 50 : 54} color={it.hl ? c : C.blanc} /></div>
          <Up a={a - 0.1} style={{ position: "absolute", left: x0 + i * (bw + gap) - 60, width: bw + 120, top: Y + 24, textAlign: "center", fontFamily: TEXTE, fontWeight: 600, fontSize: 33, color: it.hl ? C.blanc : C.texte2 }}>{it.l}</Up>
        </React.Fragment>;
      })}
      {p.tag ? <Etiquette a={b(p.tag.beat) + 2.2} c={col(p.c)} style={{ position: "absolute", left: M, top: 262 }}>{p.tag.t}</Etiquette> : null}
    </>
  );
};

/** ANNEAU (répartition). Une seule part mise en valeur, les autres en dégradé d'acier. */
export const Anneau: React.FC<S> = ({ p, b }) => {
  const t = useT(), tot = p.items.reduce((s: number, i: any) => s + i.v, 0), r = 235, L = 2 * Math.PI * r, k = go(t, b(0) + 0.2, 1.8, doux); let acc = 0;
  const nu = [C.vert, "#B9C4CE", "#8795A5", "#5E6E7E", "#3D4E5D"];
  return (
    <>
      <Titre t={p.title} u={p.unit} />
      <svg width={760} height={760} style={{ position: "absolute", left: 150, top: 235, rotate: "-90deg" }}>
        {p.items.map((it: any, i: number) => { const f = it.v / tot, a = acc; acc += f; const vis = Math.max(0, Math.min(f, k - a)); return <circle key={i} cx={380} cy={380} r={r} fill="none" stroke={nu[i]} strokeWidth={i ? 92 : 116} strokeDasharray={`${Math.max(0, vis * L - (vis >= f ? 5 : 0))} ${L}`} strokeDashoffset={-a * L} />; })}
      </svg>
      <div style={{ position: "absolute", left: 150, top: 235, width: 760, height: 760, display: "grid", placeItems: "center" }}><Compteur to={(p.items[0].v / tot) * 100} a={b(0) + 0.3} suffix=" %" size={112} color={C.vert} /></div>
      <div style={{ position: "absolute", left: 1010, top: 350, width: 790 }}>{p.items.map((it: any, i: number) => <Up key={i} a={b(0) + 0.5 + i * 0.25} style={{ display: "flex", alignItems: "center", gap: 24, padding: "20px 0", borderBottom: `1.5px solid ${C.nuit3}`, fontFamily: TEXTE, fontSize: 36, fontWeight: i ? 500 : 700, color: i ? C.texte2 : C.blanc }}><span style={{ width: 24, height: 24, background: nu[i] }} />{it.l}<span style={{ marginLeft: "auto", ...num, fontSize: 40, color: C.blanc }}>{fmt((it.v / tot) * 100)}{"\u202f"}%</span></Up>)}</div>
    </>
  );
};

/** DEUX PÉRIODES superposées, base 100 au sommet (ou au départ). */
export const Superposition: React.FC<S> = ({ p, b }) => {
  const t = useT(), X = M + 90, w = 1480, Y = 300, h = 600, A = [p.a, p.b].map((s: any) => { const q = pts(s).slice(0, p.months + 1), z = q[0][1]; return q.map((r) => (r[1] / z) * 100); });
  const sp = p.split / p.months, k = sp * go(t, b(0) + 1.2, Math.max(2.5, b(1) - b(0) - 1.6), doux) + (1 - sp) * go(t, b(1) + 0.1, 3, doux), m = k * p.months;
  const sx = (i: number) => X + (i / p.months) * w, sy = (v: number) => Y + h - (v / 110) * h, cs = [C.ambre, C.vert];
  return (
    <>
      <Titre t={p.title} u={p.unit} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {[0, 25, 50, 75, 100].map((v) => <g key={v}><line x1={X} x2={X + w} y1={sy(v)} y2={sy(v)} stroke={v ? C.nuit3 : C.acier} strokeWidth={1.5} /><text x={X - 20} y={sy(v) + 9} textAnchor="end" fill={C.acier} style={axe}>{v}</text></g>)}
        {[0, 12, 24, 36, 48, 60].filter((x) => x <= p.months).map((x) => <text key={x} x={sx(x)} y={Y + h + 44} textAnchor="middle" fill={C.acier} style={axe}>{x ? `${x} mois` : "Sommet"}</text>)}
        <g opacity={go(t, b(1), 0.6)}><line x1={sx(p.split)} x2={sx(p.split)} y1={Y} y2={Y + h} stroke={C.blanc} strokeWidth={2} strokeDasharray="6 10" /><text x={sx(p.split) + 18} y={Y + 26} fill={C.blanc} style={{ ...axe, fontWeight: 600 }}>{p.splitLabel ?? "Les chemins se séparent"}</text></g>
        {A.map((q, i) => { if (m <= 0) return null; const n = Math.floor(m), y = q[n + 1] === undefined ? q[n] : mix(q[n], q[n + 1], m - n), d = "M" + [...q.slice(0, n + 1).map((v, j) => `${sx(j)} ${sy(v)}`), `${sx(m)} ${sy(y)}`].join("L"); return <g key={i}><path d={d} fill="none" stroke={cs[i]} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" /><circle cx={sx(m)} cy={sy(y)} r={11} fill={cs[i]} stroke={C.nuit} strokeWidth={3} /></g>; })}
      </svg>
      {A.map((q, i) => { const v = q[Math.min(q.length - 1, Math.floor(m))]; return <div key={i} style={{ position: "absolute", left: 1180 + i * 330, top: 92, opacity: go(t, b(0) + 0.6, 0.6) }}><div style={{ display: "flex", gap: 14, alignItems: "center", fontFamily: TEXTE, fontWeight: 600, fontSize: 30, color: C.texte2 }}><span style={{ width: 30, height: 7, background: cs[i] }} />{[p.a, p.b][i].l}</div><div style={{ ...num, fontSize: 78, color: cs[i] }}>{fmt(v - 100)}{"\u202f"}%</div></div>; })}
    </>
  );
};

const terre: any = feature(monde as any, (monde as any).objects.countries);
terre.features = terre.features.filter((f: any) => f.properties.name !== "Antarctica");
export const CarteFond: React.FC<{ w: number; h: number; o?: number }> = ({ w, h, o = 1 }) => {
  const path = React.useMemo(() => geoPath(geoNaturalEarth1().fitSize([w, h], terre)), [w, h]);
  const d = React.useMemo(() => [path(terre)!, path(geoGraticule10())!], [path]);
  return <g opacity={o}><path d={d[1]} fill="none" stroke={C.nuit3} strokeWidth={1} opacity={0.6} /><path d={d[0]} fill="#2B3D4C" stroke={C.nuit} strokeWidth={1.2} /></g>;
};
/** CARTE DU MONDE avec flux. from=[lon,lat], to=[[lon,lat,"Ville"],…] */
export const Carte: React.FC<S> = ({ p, b, dur }) => {
  const t = useT(), w = 1680, h = 760, pr = React.useMemo(() => geoNaturalEarth1().fitSize([w, h], terre), []), z = 1 + 0.05 * go(t, 0, dur, (x) => x);
  const [ox, oy] = pr(p.from)!;
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform={`translate(${M} 236) translate(${w / 2} ${h / 2}) scale(${z}) translate(${-w / 2} ${-h / 2})`}>
        <CarteFond w={w} h={h} o={go(t, 0, 1)} />
        {p.to.map((c: any, i: number) => {
          const a = b(0) + 0.5 + i * 0.22, k = go(t, a, 1.5, doux), [x, y] = pr([c[0], c[1]])!, D = Math.hypot(x - ox, y - oy), qx = (x + ox) / 2, qy = (y + oy) / 2 - D * 0.24;
          const line = `M${ox} ${oy}Q${qx} ${qy} ${x} ${y}`, u = Math.max(0, ((t - a - 1.5) * 0.45 + i * 0.17) % 1), g = [ox, oy].map((o, n) => (1 - u) ** 2 * o + 2 * u * (1 - u) * [qx, qy][n] + u * u * [x, y][n]), dy = c[3] ?? -20;
          return <g key={i}><path d={line} fill="none" stroke={C.vert} strokeWidth={3.5} pathLength={1} strokeDasharray={`${k} 2`} opacity={0.85} />
            {t > a + 1.5 ? <circle cx={g[0]} cy={g[1]} r={6} fill={C.blanc} /> : null}
            <circle cx={x} cy={y} r={9 * go(t, a + 1.2, 0.5)} fill={C.vert} /><circle cx={x} cy={y} r={9 + 24 * ((t * 0.6 + i * 0.3) % 1)} fill="none" stroke={C.vert} strokeWidth={2} opacity={go(t, a + 1.3, 0.4) * (1 - ((t * 0.6 + i * 0.3) % 1))} />
            <text x={x + (c[4] ?? 14)} y={y + dy} fill={C.blanc} opacity={go(t, a + 1.2, 0.5)} stroke={C.nuit} strokeWidth={7} paintOrder="stroke" style={{ ...axe, fontWeight: 600, fontSize: 25 }}>{c[2]}</text></g>;
        })}
        <circle cx={ox} cy={oy} r={15} fill={C.rouge} opacity={go(t, 0.4, 0.5)} /><text x={ox - 22} y={oy + 48} textAnchor="end" fill={C.blanc} stroke={C.nuit} strokeWidth={7} paintOrder="stroke" opacity={go(t, 0.4, 0.5)} style={{ ...axe, fontWeight: 700, fontSize: 30 }}>{p.fromLabel ?? "New York"}</text>
      </g></svg>
      <Titre t={p.title} u={p.unit} />
    </>
  );
};

/** FRISE chronologique, avec barre de progression. */
export const Frise: React.FC<S> = ({ p, b }) => {
  const t = useT(), n = p.items.length, w = 1680, seg = w / n, cur = p.items.reduce((s: number, it: any, i: number) => s + go(t, b(it.b ?? i) + 0.05, 1.1, doux), 0);
  return (
    <>
      <Titre t={p.title} u={p.unit} />
      <div style={{ position: "absolute", left: M, top: 560, width: w, height: 4, background: C.nuit3 }}><div style={{ height: 4, width: Math.max(0, cur - 0.93) * seg + Math.min(1, cur) * 12, background: C.vert }} /></div>
      {p.items.map((it: any, i: number) => { const a = b(it.b ?? i) + 0.2, last = i === n - 1 && it.q !== false && !/\d/.test(it.y); return <div key={i} style={{ position: "absolute", left: M + i * seg, top: 360, width: seg - 30 }}>
        <Up a={a} style={{ ...num, fontSize: n > 4 ? 76 : 118, height: 150, display: "flex", alignItems: "flex-end", color: last ? C.vert : C.blanc, lineHeight: 1 }}>{it.y}</Up>
        <div style={{ width: 28, height: 28, marginTop: 38, borderRadius: 99, background: go(t, a, 0.3) > 0.5 ? C.vert : C.nuit3, border: `5px solid ${C.nuit}`, scale: String(0.6 + 0.6 * go(t, a, 0.6)) }} />
        <Up a={a + 0.2} style={{ fontFamily: TEXTE, fontWeight: 500, fontSize: n > 4 ? 29 : 35, lineHeight: 1.35, color: C.texte2, marginTop: 26 }}>{it.l}</Up></div>; })}
    </>
  );
};

/** PATRIMOINES : barres horizontales comparées. */
export const Horizontales: React.FC<S> = ({ p, b }) => {
  const t = useT(), max = Math.max(...p.items.map((i: any) => i.v)), n = p.items.length, rh = n < 3 ? 240 : Math.min(150, 640 / n);
  return <><Titre t={p.title} u={p.unit} />{p.items.map((it: any, i: number) => { const a = b(0) + 0.3 + i * 0.25, k = go(t, a, 1.3); return <div key={i} style={{ position: "absolute", left: M, top: 300 + i * rh }}>
    <Up a={a - 0.1} style={{ position: "absolute", width: 380, top: rh * 0.2, fontFamily: TEXTE, fontWeight: 600, fontSize: 34, color: it.hl ? C.blanc : C.texte2 }}>{it.l}</Up>
    <div style={{ position: "absolute", left: 410, top: 6, height: rh - 44, width: (it.v / max) * 950 * k, background: it.hl ? C.vert : C.acier }} />
    <div style={{ position: "absolute", left: 434 + (it.v / max) * 950 * k, top: (rh - 44) / 2 - 20 }}><Compteur to={it.v} a={a} d={1.3} suffix={p.suffix} dec={p.dec} size={52} color={it.hl ? C.vert : C.blanc} /></div></div>; })}</>;
};
export { TITRE, Easing };
