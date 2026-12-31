import React from "react";
import { Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/fonts";

export const fontFamily = "Bricolage";
loadFont({ family: fontFamily, url: staticFile("bricolage.woff2"), weight: "200 800" });
export const C = { ink: "#22223B", cream: "#F9EED9", coral: "#FF6B4A", green: "#2BA66F", yellow: "#FFC83D", blue: "#4C86E0", white: "#FFFDF7", grey: "#B9B4AA", red: "#E23D4B", skin: "#F6C9A0", skin2: "#A9683F" };
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = (f: number, a: number, d = 14) => interpolate(f, [a, a + d], [0, 1], { ...cl, easing: Easing.bezier(0.3, 0, 0.2, 1) });
export const back = (f: number, a: number, d = 13) => interpolate(f, [a, a + d], [0, 1], { ...cl, easing: Easing.bezier(0.34, 1.56, 0.64, 1) });
export const eur = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") + " €";
type K = { children?: React.ReactNode };
export const Pop: React.FC<K & { at?: number; x?: number; y?: number; s?: number; r?: number; out?: number }> = ({ at = 0, x = 0, y = 0, s = 1, r = 0, out, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = back(f, at) * (out === undefined ? 1 : 1 - ease(f, out, 9));
  if (k <= 0) return null;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * k})`}>{children}</g>;
};
export const T: React.FC<K & { x?: number; y?: number; z?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; o?: string }> = ({ x = 0, y = 0, z = 64, c = C.ink, a = "middle", w = 800, o, children }) => (
  <text x={x} y={y} fontSize={z} fill={c} textAnchor={a} fontWeight={w} fontFamily={fontFamily} dominantBaseline="central" stroke={o} strokeWidth={o ? z / 5 : 0} strokeLinejoin="round" paintOrder="stroke" letterSpacing={-z / 60}>{children}</text>
);
export const st = { stroke: C.ink, strokeWidth: 7, strokeLinejoin: "round", strokeLinecap: "round" } as const;
export const Tag: React.FC<K & { w: number; h?: number; c?: string; tc?: string; z?: number }> = ({ w, h = 100, c = C.white, tc = C.ink, z = 54, children }) => (
  <g><rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={h / 4} fill={C.ink} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 4} fill={c} {...st} /><T z={z} c={tc}>{children}</T></g>
);
export const Bill: React.FC<{ v?: string; c?: string; w?: number }> = ({ v = "100 €", c = "#8FD6A9", w = 260 }) => (
  <g><rect x={-w / 2} y={-65} width={w} height={130} rx={14} fill={c} {...st} /><rect x={-w / 2 + 16} y={-49} width={w - 32} height={98} rx={8} fill="none" stroke={C.ink} strokeWidth={3} opacity={0.4} /><T z={54}>{v}</T></g>
);
export const Coin: React.FC<{ r?: number }> = ({ r = 44 }) => (<g><circle r={r} fill={C.yellow} {...st} /><T z={r * 1.15}>€</T></g>);
export const Phone: React.FC = () => (<g><rect x={-85} y={-160} width={170} height={320} rx={28} fill={C.ink} {...st} /><rect x={-70} y={-138} width={140} height={270} rx={12} fill={C.blue} /><rect x={-50} y={-115} width={40} height={40} rx={10} fill={C.yellow} /><rect x={8} y={-115} width={40} height={40} rx={10} fill={C.coral} /><rect x={-50} y={-60} width={40} height={40} rx={10} fill={C.white} /><rect x={8} y={-60} width={40} height={40} rx={10} fill="#8FD6A9" /></g>);
export const Dumb: React.FC = () => (<g><rect x={-90} y={-12} width={180} height={24} fill={C.grey} {...st} />{[-1, 1].map((d) => <g key={d}><rect x={d * 85 - 20} y={-65} width={40} height={130} rx={10} fill={C.blue} {...st} /><rect x={d * 122 - 14} y={-42} width={28} height={84} rx={8} fill={C.blue} {...st} /></g>)}</g>);
export const Tv: React.FC = () => (<g><rect x={-120} y={-80} width={240} height={150} rx={16} fill={C.ink} {...st} /><rect x={-104} y={-64} width={208} height={118} rx={8} fill={C.coral} /><path d="M-22 -36 L34 -5 L-22 26 Z" fill={C.white} /><path d="M-50 90 H50 M0 70 V90" {...st} /></g>);
export const Car: React.FC<{ c?: string }> = ({ c = C.red }) => (<g><path d="M-190 30 Q-190 -20 -120 -28 L-60 -80 Q-50 -88 -30 -88 H50 Q70 -88 85 -72 L125 -28 Q190 -20 190 30 Z" fill={c} {...st} /><path d="M-85 -28 L-45 -66 H10 V-28 Z M30 -28 V-66 H55 L88 -28 Z" fill="#CFE6FF" {...st} strokeWidth={5} />{[-105, 105].map((x) => <g key={x}><circle cx={x} cy={32} r={38} fill={C.ink} /><circle cx={x} cy={32} r={16} fill={C.grey} /></g>)}</g>);
export const Watch: React.FC = () => (<g><rect x={-34} y={-150} width={68} height={300} rx={14} fill="#8C5A3C" {...st} /><circle r={78} fill={C.yellow} {...st} /><circle r={56} fill={C.white} {...st} strokeWidth={4} /><path d="M0 0 V-38 M0 0 L26 14" {...st} /></g>);
export const Clock: React.FC<{ r?: number; sp?: number }> = ({ r = 150, sp = 4 }) => { const f = useCurrentFrame(); return (<g><circle r={r} fill={C.white} {...st} strokeWidth={10} />{[...Array(12)].map((_, i) => <rect key={i} x={-3} y={-r + 16} width={6} height={18} fill={C.ink} transform={`rotate(${i * 30})`} />)}<path d={`M0 0 V${-r * 0.45}`} {...st} strokeWidth={13} transform={`rotate(${(f * sp) / 12 + 40})`} /><path d={`M0 0 V${-r * 0.68}`} {...st} stroke={C.coral} transform={`rotate(${f * sp})`} /><circle r={11} fill={C.ink} /></g>); };
export const Cross: React.FC<{ at: number; s?: number }> = ({ at, s = 110 }) => { const f = useCurrentFrame(); const a = ease(f, at, 6), b = ease(f, at + 5, 6); return <g stroke={C.red} strokeWidth={22} strokeLinecap="round">{a > 0 && <path d={`M${-s} ${-s} L${-s + 2 * s * a} ${-s + 2 * s * a}`} />}{b > 0 && <path d={`M${s} ${-s} L${s - 2 * s * b} ${-s + 2 * s * b}`} />}</g>; };
export const Check: React.FC<{ r?: number }> = ({ r = 46 }) => (<g><circle r={r} fill={C.green} {...st} /><path d={`M${-r * 0.42} 2 L${-r * 0.1} ${r * 0.34} L${r * 0.45} ${-r * 0.32}`} fill="none" stroke={C.white} strokeWidth={r / 4} strokeLinecap="round" strokeLinejoin="round" /></g>);
export const Bubble: React.FC<K & { w: number; h?: number; z?: number; flip?: boolean }> = ({ w, h = 150, z = 50, flip, children }) => { const d = flip ? -1 : 1; return (<g><path d={`M${-w / 2 + 40} ${-h / 2} H${w / 2 - 40} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 40} V${h / 2 - 40} Q${w / 2} ${h / 2} ${w / 2 - 40} ${h / 2} H${-w / 2 + 40} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 40} V${-h / 2 + 40} Q${-w / 2} ${-h / 2} ${-w / 2 + 40} ${-h / 2} Z`} fill={C.white} {...st} /><path d={`M${d * (-w / 2 + 60)} ${h / 2 - 4} L${d * (-w / 2 + 35)} ${h / 2 + 55} L${d * (-w / 2 + 120)} ${h / 2 - 4}`} fill={C.white} {...st} /><rect x={d > 0 ? -w / 2 + 64 : w / 2 - 116} y={h / 2 - 12} width={52} height={12} fill={C.white} /><T z={z}>{children}</T></g>); };
export const Jar: React.FC<{ lv: number; c?: string }> = ({ lv, c = C.yellow }) => (<g><rect x={-104} y={-240 * lv} width={208} height={240 * lv} rx={26} fill={c} /><rect x={-110} y={-260} width={220} height={264} rx={34} fill="#FFFFFF55" {...st} /><rect x={-90} y={-292} width={180} height={36} rx={10} fill={C.grey} {...st} /></g>);
export const Cal: React.FC<{ d: string | number; t?: string }> = ({ d, t = "MOIS" }) => (<g><rect x={-120} y={-120} width={240} height={250} rx={24} fill={C.white} {...st} /><path d="M-120 -50 V-96 Q-120 -120 -96 -120 H96 Q120 -120 120 -96 V-50 Z" fill={C.coral} {...st} /><T y={-84} z={38} c={C.white}>{t}</T><T y={42} z={118}>{d}</T></g>);

type Pt = [number, number];
type CharP = { x: number; y?: number; s?: number; who: "leo" | "nina"; mood?: "ok" | "joy" | "sad" | "worry"; L?: Pt; R?: Pt; run?: number; at?: number };
export const Char: React.FC<CharP> = ({ x, y = 880, s = 1, who, mood = "ok", L = [-105, -150], R = [105, -150], run = 0, at }) => {
  const f = useCurrentFrame();
  const leo = who === "leo", col = leo ? C.coral : C.green, sk = leo ? C.skin : C.skin2, hair = leo ? "#5B3A29" : "#1B1524";
  const ph = f * run, sw = run ? Math.sin(ph) : 0, bob = run ? Math.abs(Math.cos(ph)) * -16 : Math.sin(f / 13 + (leo ? 0 : 2)) * 4;
  const l: Pt = run ? [-70 - sw * 55, -215 + sw * 30] : L, r: Pt = run ? [70 - sw * 55, -215 - sw * 30] : R;
  const blink = (f + (leo ? 10 : 47)) % 95 < 4 ? 0.1 : 1, lean = run ? 6 : 0;
  const arm = (sx: number, p: Pt) => { const d = `M${sx} -285 Q${sx * 1.75} ${(-285 + p[1]) / 2 + 26} ${p[0]} ${p[1]}`; return (<g><path d={d} fill="none" stroke={C.ink} strokeWidth={50} strokeLinecap="round" /><path d={d} fill="none" stroke={col} strokeWidth={36} strokeLinecap="round" /><circle cx={p[0]} cy={p[1]} r={23} fill={sk} {...st} strokeWidth={6} /></g>); };
  const leg = (sx: number, d: number) => { const fx = sx + d * 62, fy = run ? -Math.max(0, d) * 32 : 0; return (<g><path d={`M${sx} -145 Q${sx + d * 40 + (run ? 14 : 0)} -75 ${fx} ${fy - 14}`} fill="none" stroke={C.ink} strokeWidth={42} strokeLinecap="round" /><path d={`M${sx + fx * 0 - 14} ${fy} `} /><path d={`M${fx - 18} ${fy + 4} h40 q22 0 22 -18 q0 -18 -30 -18 h-32 Z`} fill={C.white} {...st} strokeWidth={6} /></g>); };
  const k = at === undefined ? 1 : back(f, at); if (k <= 0) return null;
  const mouth = { ok: "M-20 30 Q0 44 20 30", joy: "M-28 24 Q0 66 28 24 Z", sad: "M-22 44 Q0 22 22 44", worry: "M-22 38 Q-11 28 0 38 Q11 48 22 38" }[mood];
  const by = mood === "sad" || mood === "worry" ? -9 : -2;
  return (<g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <ellipse cx={0} cy={6} rx={120} ry={14} fill={C.ink} opacity={0.14} />
    {leg(-32, sw)}{leg(32, -sw)}
    <g transform={`translate(0 ${bob}) rotate(${lean} 0 -150)`}>
      {!leo && <path d="M-84 -420 Q-110 -300 -78 -268 Q0 -240 78 -268 Q110 -300 84 -420 Z" fill={hair} {...st} />}
      {arm(-62, l)}
      <path d="M-78 -135 Q-88 -240 -72 -290 Q-60 -326 0 -326 Q60 -326 72 -290 Q88 -240 78 -135 Q0 -118 -78 -135 Z" fill={col} {...st} />
      {leo ? <path d="M-34 -200 H34 L42 -152 H-42 Z M-14 -318 V-278 M14 -318 V-278" fill="none" stroke={C.ink} strokeWidth={5} strokeLinecap="round" opacity={0.6} /> : <path d="M-76 -205 H76 M-77 -180 H77" stroke={C.white} strokeWidth={12} />}
      {arm(62, r)}
      <g transform="translate(0 -410)">
        <circle r={88} fill={sk} {...st} />
        {leo ? <path d="M-90 -8 Q-98 -100 -10 -104 Q30 -124 62 -84 Q104 -60 90 -6 Q70 -30 62 -50 Q10 -30 -50 -52 Q-70 -36 -90 -8 Z" fill={hair} {...st} /> : <path d="M-92 14 Q-104 -104 0 -106 Q104 -104 92 14 Q76 -44 20 -58 Q-60 -52 -92 14 Z" fill={hair} {...st} />}
        {[-30, 34].map((e, i) => <g key={e}><ellipse cx={e} cy={2} rx={9} ry={12 * blink} fill={C.ink} /><path d={i ? `M${e - 14} ${-26 + by / 2} L${e + 14} ${-26 - by}` : `M${e - 14} ${-26 - by} L${e + 14} ${-26 + by / 2}`} transform={by < 0 ? "translate(0 -4) scale(1 1)" : ""} stroke={C.ink} strokeWidth={6} strokeLinecap="round" /></g>)}
        <circle cx={-54} cy={26} r={12} fill={C.coral} opacity={0.35} /><circle cx={56} cy={26} r={12} fill={C.coral} opacity={0.35} />
        <path d={mouth} fill={mood === "joy" ? "#8C2437" : "none"} stroke={C.ink} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        {mood === "worry" && <path d="M96 -30 q-16 24 0 32 q16 -8 0 -32" fill="#8CC8F5" stroke={C.ink} strokeWidth={4} />}
      </g>
    </g></g>);
};
