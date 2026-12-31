import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { back, Bill, Bubble, C, Cal, Car, Char, Check, Clock, Coin, Cross, Dumb, ease, eur, Jar, Phone, Pop, st, T, Tag, Tv, Watch } from "./kit";
type P = { b: number[]; dur: number };
type S = React.FC<P>;
const Floor: React.FC<{ c?: string }> = ({ c = "#00000012" }) => <rect y={880} width={1920} height={200} fill={c} />;
// taux 5 %/an ; versement mensuel 50 x (annee-1), plafonne a 500
const M5 = Math.pow(1.05, 1 / 12) - 1;
export const sim = (() => { let v = 0, c = 0; const o = [{ v: 0, c: 0 }]; for (let y = 1; y <= 20; y++) { const p = 50 * Math.min(y - 1, 10); for (let m = 0; m < 12; m++) { v = v * (1 + M5) + p; c += p; } o.push({ v, c }); } return o; })();

const hook: S = ({ b }) => { const f = useCurrentFrame(); const day = Math.min(20, Math.max(1, Math.floor(1 + (f - b[1]) / 2.6))); const bal = Math.max(0, 1800 * (1 - ease(f, b[1], 50)));
  return (<><Floor />
    <Pop at={2} x={420} y={620}><path d="M-190 210 V120 H-90 V210 Z M-60 210 V30 H40 V210 Z M70 210 V-80 H170 V210 Z" fill={C.green} {...st} /><path d="M-200 40 L-40 -60 L60 -130 L170 -230 M100 -232 L172 -232 L168 -160" fill="none" {...st} strokeWidth={16} stroke={C.coral} /></Pop>
    <Pop at={8} x={420} y={250}><T z={76}>Ton salaire</T></Pop>
    <Char x={960} who="leo" mood={f > b[1] + 20 ? "worry" : "joy"} L={f > b[1] + 20 ? [-60, -345] : [-130, -400]} R={f > b[1] + 20 ? [120, -160] : [130, -400]} s={1.15} />
    <Pop at={b[1]} x={1470} y={360}><Cal d={day} /></Pop>
    <Pop at={b[1] + 6} x={1470} y={660}><Tag w={440} h={150} c={bal < 1 ? C.red : C.white} tc={bal < 1 ? C.white : C.ink} z={86}>{eur(bal)}</Tag></Pop></>); };

const piege: S = ({ b }) => { const f = useCurrentFrame(); const sn = ease(f, b[1] + 30, 4); return (<>
  <Pop at={3} x={960} y={420} out={b[1] - 5}><Tag w={900} h={220} z={130}>SALAIRE</Tag></Pop>{f < b[1] - 4 && <g transform="translate(960 420)"><Cross at={26} s={170} /></g>}
  <Pop at={b[1]} x={960} y={620}><rect x={-420} y={0} width={840} height={70} rx={14} fill="#C98B52" {...st} /><g transform="translate(-60 -50)"><Bill v="+100 €" /></g><path d="M250 0 V-40 H190" fill="none" {...st} strokeWidth={14} /><g transform={`rotate(${-20 - 146 * sn} 120 0)`}><path d="M120 0 H350 V-34" fill="none" stroke={C.ink} strokeWidth={24} strokeLinejoin="round" strokeLinecap="round" /></g><circle cx={120} cy={0} r={22} fill={C.grey} {...st} /></Pop>
  <Pop at={b[1] + 6} x={960} y={290}><T z={150} c={C.red} o={C.white}>C’est un piège</T></Pop></>); };

const duo: S = ({ b }) => { const f = useCurrentFrame(); const z = f >= b[2]; return (<><Floor />
  <Char x={400} who="leo" at={20} s={1.2} mood={z ? "sad" : "ok"} L={z ? [-90, -120] : [-150, -380]} /><Char x={1520} who="nina" at={36} s={1.2} mood={z ? "joy" : "ok"} R={z ? [150, -400] : [150, -380]} />
  <Pop at={28} x={400} y={955}><Tag w={250} h={90} c={C.coral} tc={C.white}>Léo</Tag></Pop><Pop at={44} x={1520} y={955}><Tag w={270} h={90} c={C.green} tc={C.white}>Nina</Tag></Pop>
  {["même âge", "même métier", "même salaire", "mêmes augmentations"].map((t, i) => <Pop key={t} at={b[1] + i * 21} out={b[2] - 6} x={960} y={300 + i * 130}><Tag w={660} h={104} z={48}>{"=  " + t}</Tag></Pop>)}
  <Pop at={b[2] + 32} x={400} y={140}><Tag w={300} h={130} c={C.red} tc={C.white} z={84}>0 €</Tag></Pop><Pop at={b[2] + 88} x={1520} y={140}><Tag w={520} h={130} c={C.yellow} z={84}>+30 000 €</Tag></Pop>
  <Pop at={b[3]} x={960} y={500}><Tag w={440} h={250} c={C.ink} tc={C.white} z={230}>1</Tag></Pop><Pop at={b[3] + 12} x={960} y={690}><T z={66}>seule décision</T></Pop></>); };

const Scale: React.FC<{ a: string; d: string; at: number; at2: number; y?: number }> = ({ a, d, at, at2, y = 0 }) => { const f = useCurrentFrame(); const t = (ease(f, at, 14) - ease(f, at2, 22)) * -9; const r = (t * Math.PI) / 180, dx = 340 * Math.cos(r), dy = 340 * Math.sin(r); return (<g transform={`translate(960 ${430 + y})`}><path d="M0 0 V400 M-130 404 H130" {...st} strokeWidth={20} /><path d={`M${-dx} ${-dy} L${dx} ${dy}`} {...st} strokeWidth={18} /><circle r={26} fill={C.yellow} {...st} />{[[-dx, -dy, a, C.green, at, "gagné"], [dx, dy, d, C.coral, at2, "dépensé"]].map((q: any) => <g key={q[5]} transform={`translate(${q[0]} ${q[1]})`}><path d="M0 0 L-120 150 H120 Z" fill="none" {...st} strokeWidth={5} /><path d="M-170 150 H170 Q150 220 0 220 Q-150 220 -170 150 Z" fill={C.white} {...st} /><Pop at={q[4]} y={90}><Tag w={300} h={110} c={q[3]} tc={C.white} z={64}>{q[2]}</Tag></Pop><T y={265} z={44}>{q[5]}</T></g>)}</g>); };
const depart: S = ({ b }) => (<><Floor /><Char x={250} who="leo" /><Char x={1670} who="nina" /><Pop at={2} x={960} y={190}><T z={90}>1 800 € nets / mois</T></Pop><Scale a={"1 800 €"} d={"1 800 €"} at={20} at2={b[1]} /></>);

const augment: S = ({ b }) => { const f = useCurrentFrame(); const g = f >= b[3]; return (<><Floor /><Char x={480} who="leo" s={1.25} mood={g ? "sad" : f > b[0] + 30 ? "joy" : "ok"} L={g ? [-110, -140] : [-140, -390]} R={g ? [110, -140] : [150, -390]} />
  <Pop at={b[0] + 42} out={b[1] - 4} x={740} y={300} r={-8}><Bill v="+100 €" w={320} /></Pop>
  <Pop at={b[1]} out={b[2] - 4} x={1210} y={270}><Bubble w={760}>Enfin, je vais souffler !</Bubble></Pop>
  {[<Phone key="a" />, <Dumb key="b" />, <Tv key="c" />].map((o, i) => <g key={i}><Pop at={b[2] + 20 + i * 30} x={1000 + i * 320} y={i ? 520 : 500} s={1.05}>{o}</Pop><Pop at={b[2] + 28 + i * 30} x={1000 + i * 320} y={730}><Tag w={210} h={86} c={C.coral} tc={C.white} z={48}>{["−25 €", "−45 €", "−30 €"][i]}</Tag></Pop></g>)}
  <Pop at={b[3] + 12} x={1320} y={185}><Tag w={760} h={130} c={C.ink} tc={C.white} z={66}>100 € − 100 € = 0 €</Tag></Pop></>); };

const hedon: S = ({ b }) => { const f = useCurrentFrame(); const k = ease(f, b[1], 105); const pts = [...Array(61)].map((_, i) => { const t = i / 60; const y = t < 0.12 ? 0 : t < 0.24 ? (t - 0.12) / 0.12 : Math.exp(-(t - 0.24) * 7); return [330 + t * 1000, 760 - y * 330] as const; }); const n = Math.max(1, Math.floor(k * 60)); const dn = ease(f, b[2] + 45, 16); return (<>
  <Pop at={2} x={960} y={150}><T z={96}>L’adaptation hédonique</T></Pop>
  <path d="M330 340 V840 H1390" fill="none" {...st} strokeWidth={10} /><T x={330} y={290} z={42} a="start">Bonheur</T><T x={1390} y={890} z={42} a="end">Temps</T>
  <path d="M330 760 H1390" stroke={C.ink} strokeWidth={4} strokeDasharray="14 14" opacity={0.5} /><T x={350} y={800} z={34} a="start" w={600}>ton niveau normal</T>
  <path d={"M" + pts.slice(0, n + 1).map((p) => p.join(" ")).join(" L")} fill="none" stroke={C.coral} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
  <circle cx={pts[n][0]} cy={pts[n][1]} r={20} fill={C.yellow} {...st} />
  {dn > 0 && <path d={`M1330 760 L${1330 + 40 * dn} ${760 + 70 * dn}`} stroke={C.red} strokeWidth={16} strokeLinecap="round" />}
  <Pop at={b[1] + 26} x={690} y={385}><T z={50}>waouh !</T></Pop><Pop at={b[1] + 85} x={1130} y={680}><T z={50}>…bof</T></Pop>
  <Char x={1620} who="leo" mood={f > b[2] ? "sad" : f > b[1] + 80 ? "ok" : f > b[1] ? "joy" : "ok"} R={f > b[1] && f < b[1] + 80 ? [140, -400] : [105, -150]} s={1.15} /></>); };

const tapis: S = ({ b }) => { const f = useCurrentFrame(); const v = f > b[2] ? 0.6 : f > b[1] ? 0.42 : 0.28; const sp = Math.round(4 + ease(f, b[1], 160) * 14); return (<><Floor />
  <g transform="translate(960 0)"><path d="M400 800 L470 430 H380" fill="none" {...st} strokeWidth={24} /><rect x={300} y={330} width={210} height={120} rx={18} fill={C.ink} /><T x={405} y={390} z={44} c={C.yellow}>{sp + " km/h"}</T><rect x={-440} y={800} width={900} height={76} rx={38} fill={C.ink} />{[...Array(12)].map((_, i) => <rect key={i} x={-410 + ((((i * 72 - f * v * 45) % 840) + 840) % 840)} y={806} width={20} height={10} fill={C.grey} />)}</g>
  <Char x={920} y={800} who="leo" run={v} mood={f > b[2] ? "worry" : "ok"} s={1.05} />
  <Pop at={b[1]} x={330} y={380}><Tag w={400} c={C.green} tc={C.white}>Salaire ↑</Tag></Pop><Pop at={b[1] + 42} x={330} y={530}><Tag w={400} c={C.coral} tc={C.white}>Dépenses ↑</Tag></Pop>
  <Pop at={b[2] + 40} x={960} y={130}><T z={100} c={C.red} o={C.white}>0 mètre parcouru</T></Pop></>); };

const dixans: S = ({ b }) => { const f = useCurrentFrame(); return (<><path d="M260 850 H1330" {...st} strokeWidth={10} />{[...Array(11)].map((_, i) => { const h = (1800 + i * 100) / 5.4; const a = ease(f, 4 + i * 5, 12) * h, d = ease(f, b[1] + i * 3, 12) * h; return <g key={i} transform={`translate(${290 + i * 93} 850)`}><rect y={-a} width={66} height={a} rx={8} fill={C.green} {...st} />{d > 2 && <rect x={0} y={-d} width={66} height={d} rx={8} fill={C.coral} {...st} />}</g>; })}
  <T x={323} y={905} z={38}>an 0</T><T x={1253} y={905} z={38}>an 10</T><Pop at={55} x={1160} y={250}><Tag w={330} h={104} c={C.green} tc={C.white} z={60}>2 800 €</Tag></Pop><Pop at={b[1] + 25} x={770} y={250}><Tag w={400} h={104} c={C.coral} tc={C.white} z={46}>dépensés : tout</Tag></Pop>
  <Char x={1610} who="leo" s={1.05} mood={f > b[1] ? "sad" : "ok"} /><Pop at={b[2] + 40} x={1610} y={215}><Tag w={480} h={130} c={C.red} tc={C.white} z={60}>Épargne : 0 €</Tag></Pop></>); };

const fuites: S = ({ b }) => { const f = useCurrentFrame(); return (<><Floor /><Char x={330} who="leo" s={1.15} mood="worry" L={[-150, -250]} R={[150, -250]} />
  <Pop at={b[0] + 34} out={b[1] - 4} x={1200} y={480}><T z={130}>Rien de fou.</T></Pop><Pop at={b[1]} out={b[2] - 5} x={920} y={480} s={1.2}><Car /></Pop><Pop at={b[1] + 38} out={b[2] - 5} x={1480} y={480} s={1.15}><Watch /></Pop>
  {f < b[2] - 4 && <><g transform="translate(920 470)"><Cross at={b[1] + 14} s={150} /></g><g transform="translate(1480 480)"><Cross at={b[1] + 52} s={150} /></g></>}
  <Pop at={b[2]} x={1150} y={560}><path d="M-230 -220 H230 L180 220 H-180 Z" fill="#9DC3F2" {...st} strokeWidth={10} /><path d={`M${-226 + 30 * ease(f, b[2], 80)} ${-180 + 220 * ease(f, b[2], 80)} H${226 - 30 * ease(f, b[2], 80)} L178 214 H-178 Z`} fill={C.yellow} /><T y={90} z={60}>1 800 €</T>{[[-200, 60], [196, -20], [190, 130], [-190, 160]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={11} fill={C.ink} />{[0, 1, 2].map((j) => { const t = ((f + i * 7 + j * 11) % 33) / 33; return <g key={j} opacity={1 - t * 0.6} transform={`translate(${x + Math.sign(x) * t * 170} ${y + t * t * 300})`}><Coin r={20} /></g>; })}</g>)}</Pop></>); };

const abo: S = ({ b }) => { const f = useCurrentFrame(); const v = 15 + ease(f, b[1], 18) * 165 + ease(f, b[2], 22) * 1620; const n = Math.round(ease(f, b[1], 20) * 12 + ease(f, b[2], 45) * 108); return (<>
  <Pop at={4} x={430} y={400} s={1.5}><Tv /></Pop><Pop at={14} x={430} y={620}><Tag w={360}>15 € / mois</Tag></Pop>
  {[...Array(n)].map((_, i) => <rect key={i} x={800 + (i % 20) * 50} y={290 + Math.floor(i / 20) * 58} width={40} height={46} rx={8} fill={i < 12 ? C.yellow : C.coral} stroke={C.ink} strokeWidth={4} />)}
  <Pop at={b[1]} x={1295} y={735}><T z={150} c={C.coral} o={C.white}>{eur(v)}</T></Pop><Pop at={b[1] + 4} x={1295} y={210}><T z={56}>{f >= b[2] ? "10 ans" : "1 an"}</T></Pop>
  <Pop at={b[3]} x={960} y={925}><Tag w={1160} h={120} c={C.ink} tc={C.yellow} z={62}>= 1 mois entier de travail</Tag></Pop></>); };

const cinq: S = ({ b }) => { const f = useCurrentFrame(); return (<>
  {["Vidéo", "Musique", "Sport", "Stockage", "Livraison"].map((t, i) => <Pop key={t} at={b[0] + (i ? 32 + i * 8 : 4)} x={330 + i * 315} y={330}><rect x={-130} y={-120} width={260} height={240} rx={40} fill={[C.coral, C.green, C.blue, C.yellow, "#B58CF0"][i]} {...st} /><T y={-24} z={48}>{t}</T><T y={48} z={52} c={C.white} o={C.ink}>15 €</T></Pop>)}
  <Pop at={b[1]} x={600} y={620} out={b[2] - 4}><Tag w={560} h={150} z={76}>75 € / mois</Tag></Pop><Pop at={b[1] + 58} x={1310} y={620} out={b[2] - 4}><Tag w={620} h={150} c={C.red} tc={C.white} z={62}>9 000 € en 10 ans</Tag></Pop>
  {f >= b[2] && [...Array(6)].map((_, i) => <Pop key={i} at={b[2] + 80 + i * 11} x={360 + i * 240} y={650}><Tag w={200} h={90} c={C.red} tc={C.white} z={50}>−75 €</Tag></Pop>)}
  <Pop at={b[2] + 50} x={960} y={840}><T z={70}>Elle revient. Sans te demander la permission.</T></Pop></>); };

const cent: S = ({ b }) => { const f = useCurrentFrame(); return (<>
  <Pop at={2} out={b[2] - 4} x={480} y={330}><circle r={130} fill={C.white} {...st} /><circle r={80} fill="#F3E2C0" {...st} strokeWidth={4} /><path d="M-190 -110 V110 M-215 -110 V-50 Q-190 -20 -165 -50 V-110 M190 110 V-110 Q150 -60 190 0" fill="none" {...st} strokeWidth={10} /></Pop>
  <Pop at={16} out={b[2] - 4} x={480} y={570}><T z={64}>Payé 1 fois</T></Pop>
  <Pop at={b[1]} out={b[2] - 4} x={1400} y={330} s={0.95}><Car c={C.blue} /></Pop><Pop at={b[1] + 90} out={b[2] - 4} x={1400} y={570}><T z={64} c={C.red}>Payé pendant des années</T></Pop>
  {f < b[2] - 4 && [...Array(1 + Math.floor(ease(f, b[1] + 85, 60) * 47))].map((_, i) => <g key={i} transform={`translate(${i === 0 && f < b[1] ? 480 : 1130 + (i % 12) * 50} ${i === 0 && f < b[1] ? 690 : 670 + Math.floor(i / 12) * 62})`}><Coin r={21} /></g>)}
  {f < b[2] - 4 && f >= b[1] && <g transform="translate(480 690)"><Coin r={40} /></g>}
  <Pop at={b[2]} x={520} y={480}><Tag w={560} h={190} z={90}>prix / mois</Tag></Pop><Pop at={b[2] + 75} x={1090} y={480}><T z={170} c={C.coral} o={C.white}>× 120</T></Pop><Pop at={b[2] + 125} x={1560} y={480}><Tag w={440} h={190} c={C.yellow} z={64}>coût 10 ans</Tag></Pop>
  <Pop at={b[2] + 135} x={960} y={730}><T z={56} w={600}>Ex. 50 € / mois × 120 = 6 000 €</T></Pop></>); };

const heures: S = ({ b }) => (<><Floor /><Char x={430} who="nina" s={1.25} mood="joy" R={[150, -390]} /><Pop at={b[0] + 30} out={b[1] - 4} x={1250} y={450}><g><circle cy={-30} r={140} fill={C.yellow} {...st} strokeWidth={10} /><path d="M-52 110 H52 V170 H-52 Z" fill={C.grey} {...st} /><path d="M-40 -30 L0 10 L40 -30 M0 10 V108" fill="none" {...st} /></g></Pop>
  <Pop at={b[1]} x={960} y={440} s={3}><Coin /></Pop><g transform="translate(960 440)"><Cross at={b[1] + 24} s={120} /></g><Pop at={b[1] + 40} x={1460} y={440} s={1.15}><Clock sp={9} /></Pop><Pop at={b[1] + 46} x={1460} y={710}><T z={70}>heures de vie</T></Pop></>);

const tel: S = ({ b }) => { const f = useCurrentFrame(); const n = Math.floor(ease(f, b[2] + 48, 42) * 12); return (<>
  <Pop at={6} out={b[1] - 4} x={560} y={430}><Clock r={170} /></Pop><Pop at={b[0] + 85} out={b[1] - 4} x={960} y={430}><T z={150}>=</T></Pop><Pop at={b[0] + 100} out={b[1] - 4} x={1370} y={430}><Tag w={480} h={190} c={C.yellow} z={110}>≈ 11,90 €</Tag></Pop><Pop at={b[0] + 12} out={b[1] - 4} x={960} y={760}><T z={46} w={600}>1 800 € ÷ 151,67 h (temps plein, 35 h / semaine)</T></Pop>
  <Pop at={b[1]} x={400} y={460} s={1.5}><Phone /></Pop><Pop at={b[1] + 10} x={400} y={800}><Tag w={340} h={120} z={70}>1 000 €</Tag></Pop>{f >= b[1] && <g transform="translate(400 800)"><Cross at={b[1] + 48} s={60} /></g>}
  <Pop at={b[2]} x={1240} y={250}><T z={150} c={C.coral} o={C.white}>84 heures</T></Pop>{[...Array(n)].map((_, i) => <g key={i} transform={`translate(${900 + (i % 6) * 140} ${470 + Math.floor(i / 6) * 160})`}><rect x={-56} y={-62} width={112} height={124} rx={16} fill={C.white} {...st} /><rect x={-56} y={-62} width={112} height={34} rx={12} fill={C.green} {...st} /><T y={18} z={50}>{i + 1}</T></g>)}
  <Pop at={b[2] + 88} x={1250} y={800}><T z={64}>12 journées de travail</T></Pop></>); };

const question: S = ({ b }) => { const f = useCurrentFrame(); return (<><Floor /><Char x={330} who="nina" s={1.2} mood={f > b[3] ? "joy" : "ok"} L={f < b[3] ? [40, -330] : [-105, -150]} R={f > b[4] ? [150, -400] : [105, -150]} />
  <Pop at={4} out={b[1] - 4} x={1150} y={430}><T z={360} c={C.coral} o={C.white}>?</T></Pop>
  <Pop at={b[1]} out={b[3] - 4} x={1170} y={280}><Bubble w={1060} z={64}>« Est-ce que j’ai les moyens ? »</Bubble></Pop>{f < b[3] - 4 && f > b[1] && <g transform="translate(1170 280)"><Cross at={b[1] + 48} s={75} /></g>}
  <Pop at={b[2]} out={b[3] - 4} x={1170} y={600}><Tag w={1180} h={190} c={C.yellow} z={58}>« Suis-je prête à travailler 12 jours ? »</Tag></Pop>
  <Pop at={b[3]} x={850} y={440}><Tag w={440} h={330} c={C.green} tc={C.white} z={130}>OUI</Tag></Pop><Pop at={b[3] + 40} x={850} y={690}><T z={48}>achète, et profite</T></Pop>
  <Pop at={b[4]} x={1430} y={440}><Tag w={440} h={330} c={C.coral} tc={C.white} z={130}>NON</Tag></Pop><Pop at={b[4] + 45} x={1430} y={690}><T z={48}>+12 jours de liberté</T></Pop></>); };

const moitie: S = ({ b }) => { const f = useCurrentFrame(); const k = ease(f, b[1] + 72, 14); return (<><Floor /><Char x={960} who="nina" s={1.1} mood="joy" L={[-140, -330 - k * 60]} R={[140, -330 - k * 60]} />
  <Pop at={2} out={b[1] - 4} x={960} y={220}><T z={110}>LA décision</T></Pop>
  {f >= b[1] && [-1, 1].map((d) => <g key={d} transform={`translate(${960 + d * (k * 420)} ${230 + k * 140}) rotate(${d * k * 5}) scale(1.7)`}><clipPath id={"h" + d}><rect x={d < 0 ? -160 : 0} y={-90} width={160} height={180} /></clipPath>{k < 0.5 ? <g clipPath={`url(#h${d})`}><Bill w={280} v="100 €" /></g> : <Bill w={180} v="50 €" c={d < 0 ? C.yellow : "#8FD6A9"} />}</g>)}
  {f >= b[1] + 60 && k < 1 && <path d={`M960 100 V${100 + 270 * ease(f, b[1] + 60, 12)}`} stroke={C.red} strokeWidth={8} strokeDasharray="20 16" />}
  <Pop at={b[2]} x={400} y={610}><Tag w={520} h={130} c={C.yellow} z={54}>Vivre mieux</Tag></Pop><Pop at={b[2] + 48} x={1520} y={610}><Tag w={520} h={130} c={C.green} tc={C.white} z={54}>Ton futur</Tag></Pop></>); };

const ecart: S = ({ b }) => { const f = useCurrentFrame(); const g = ease(f, 6, 50), h = ease(f, b[1], 40), a = ease(f, b[2] + 6, 20); const x0 = 300, W = 1050, y0 = 720; return (<>
  {a > 0 && <path d={`M${x0} ${y0} L${x0 + W} ${y0 - 460} V${y0 - 230} Z`} fill={C.yellow} opacity={a} />}
  <path d="M300 250 V850 H1400" fill="none" {...st} strokeWidth={10} />
  <path d={`M${x0} ${y0} L${x0 + W * g} ${y0 - 230 * g}`} stroke={C.coral} strokeWidth={16} strokeLinecap="round" /><path d={`M${x0} ${y0} L${x0 + W * h} ${y0 - 460 * h}`} stroke={C.green} strokeWidth={h > 0 ? 16 : 0} strokeLinecap="round" />
  <Pop at={40} x={1130} y={640}><Tag w={300} h={84} c={C.coral} tc={C.white} z={44}>Dépenses</Tag></Pop><Pop at={b[1] + 30} x={990} y={270}><Tag w={280} h={84} c={C.green} tc={C.white} z={44}>Salaire</Tag></Pop>
  <Pop at={b[2] + 80} x={1130} y={455}><T z={70}>RICHESSE</T></Pop><Char x={1640} who="nina" mood="joy" s={1.15} L={f > b[2] ? [-150, -330] : [-105, -150]} /></>); };

const Row: React.FC<{ x: number; at: number; a: string; d: string; r: string; rc: string; rat: number }> = ({ x, at, a, d, r, rc, rat }) => (<><Pop at={at} x={x} y={260}><Tag w={620} h={120} c={C.green} tc={C.white} z={60}>{"Gagne " + a}</Tag></Pop><Pop at={at + 40} x={x} y={410}><Tag w={620} h={120} c={C.coral} tc={C.white} z={60}>{"Dépense " + d}</Tag></Pop><Pop at={rat} x={x} y={640}><Tag w={700} h={190} c={rc} tc={rc === C.yellow ? C.ink : C.white} z={76}>{r}</Tag></Pop></>);
const compare: S = ({ b }) => (<><path d="M960 180 V900" {...st} strokeDasharray="24 24" /><Row x={490} at={4} a="5 000 €" d="5 000 €" r="0 € de marge" rc={C.red} rat={b[0] + 88} /><Row x={1430} at={b[1]} a="2 000 €" d="1 700 €" r="+300 € / mois" rc={C.yellow} rat={b[1] + 88} /><Pop at={b[0] + 100} x={490} y={830}><T z={52}>à un mois du mur</T></Pop><Pop at={b[1] + 100} x={1430} y={830}><T z={52}>achète de la liberté</T></Pop></>);

const neige: S = ({ b }) => { const f = useCurrentFrame(); const k = ease(f, 0, 220); return (<><path d="M0 420 L1920 900 V1080 H0 Z" fill={C.white} {...st} /><g transform={`translate(${200 + k * 1250} ${440 + k * 262 - k * 110}) rotate(${k * 900})`}><circle r={50 + k * 115} fill="#DDEBFA" {...st} strokeWidth={9} /><path d={`M${-20 - k * 50} -20 q30 -30 60 0 M0 ${20 + k * 50} q30 20 50 -10`} fill="none" stroke={C.blue} strokeWidth={8} strokeLinecap="round" /></g>
  {[["Année 2", "50 €"], ["Année 3", "100 €"], ["Année 4", "150 €"]].map(([y, v], i) => <Pop key={y} at={b[1] + [8, 78, 112][i]} x={700 + i * 440} y={190}><Tag w={390} h={170} c={[C.white, C.yellow, "#8FD6A9"][i]} z={88}>{v}</Tag><T y={-125} z={44}>{y}</T></Pop>)}
  <Pop at={b[2]} x={730} y={960}><T z={54}>La moitié de chaque augmentation. Rien de plus.</T></Pop></>); };

const courbe: S = ({ b }) => { const f = useCurrentFrame(); const a = ease(f, b[0], 40) * 10 + ease(f, b[2], 70) * 10, g = ease(f, b[1], 24); const X = (y: number) => 260 + y * 62, Y = (v: number) => 860 - (v / 130000) * 600; const n = Math.floor(a); return (<>
  <path d="M250 230 V864 H1560" fill="none" {...st} strokeWidth={10} />{[5, 10, 15, 20].map((y) => <T key={y} x={X(y) - 24} y={908} z={36}>{y + " ans"}</T>)}
  {sim.slice(1, n + 1).map((q, i) => { const y = i + 1; const vv = q.c + (q.v - q.c) * g; return <g key={i}><rect x={X(y) - 48} y={Y(vv)} width={46} height={860 - Y(vv)} rx={6} fill={C.yellow} {...st} strokeWidth={5} /><rect x={X(y) - 48} y={Y(q.c)} width={46} height={860 - Y(q.c)} rx={6} fill={C.green} {...st} strokeWidth={5} /></g>; })}
  <T x={340} y={270} z={44} a="start" c={C.green}>■ versé</T>{g > 0 && <T x={340} y={330} z={44} a="start" c="#B97F00">■ intérêts (hyp. 5 % / an)</T>}
  <Pop at={b[0] + 36} out={b[1] - 4} x={840} y={600}><Tag w={400} h={120} c={C.green} tc={C.white} z={64}>27 000 €</Tag></Pop><Pop at={b[1] + 70} out={b[2] - 4} x={840} y={590}><Tag w={440} h={120} c={C.yellow} z={64}>≈ 31 600 €</Tag></Pop>
  <Pop at={b[2] + 80} x={1330} y={170}><Tag w={560} h={140} c={C.yellow} z={80}>≈ 129 000 €</Tag></Pop><Pop at={b[3]} x={760} y={470}><Tag w={600} h={130} c={C.ink} tc={C.yellow} z={60}>+41 700 € gagnés</Tag></Pop>
  <Char x={1740} who="nina" s={0.95} mood="joy" R={[120, -390]} L={[-120, -390]} /></>); };

const attention: S = ({ b }) => { const f = useCurrentFrame(); const w = [0, -40, 20, -90, -20, -130, -60, -200, -120, -90, -210, -260]; const n = 2 + Math.floor(ease(f, b[1], 60) * 10); return (<>
  <Pop at={2} out={b[1] - 4} x={960} y={400}><path d="M0 -200 L230 180 H-230 Z" fill={C.yellow} {...st} strokeWidth={16} /><T y={60} z={220}>!</T></Pop><Pop at={20} out={b[1] - 4} x={960} y={730}><T z={78}>5 % = hypothèse, pas promesse</T></Pop>
  {f >= b[1] && f < b[2] - 4 && <><path d={"M" + w.slice(0, n).map((q, i) => `${400 + i * 100} ${640 + q}`).join(" L")} fill="none" stroke={C.coral} strokeWidth={16} strokeLinejoin="round" strokeLinecap="round" /><path d="M330 240 V800 H1600" fill="none" {...st} strokeWidth={10} /><T x={960} y={890} z={60}>Ça monte, ça baisse. Et l’inflation existe.</T></>}
  {f >= b[2] && <Floor />}<Char x={330} who="leo" at={b[2]} mood="sad" /><Char x={1590} who="nina" at={b[2]} mood="joy" R={[130, -390]} />
  <Pop at={b[2]} x={700} y={870} s={1.3}><Jar lv={0} /></Pop><Pop at={b[2]} x={1220} y={870} s={1.3}><Jar lv={0.88 * ease(f, b[2] + 20, 40)} /></Pop><Pop at={b[2] + 55} x={1220} y={360}><Tag w={400} h={120} c={C.yellow} z={66}>27 000 €</Tag></Pop><Pop at={b[2] + 120} x={700} y={360}><Tag w={260} h={120} c={C.red} tc={C.white} z={66}>0 €</Tag></Pop><Pop at={b[2] + 8} x={960} y={170}><T z={72}>Même à 0 % de rendement</T></Pop></>); };

const Step: React.FC<{ n: number; t: string; at?: number }> = ({ n, t, at = 2 }) => <Pop at={at} x={960} y={150}><circle cx={-520} r={72} fill={C.ink} /><T x={-520} z={90} c={C.yellow}>{n}</T><T x={-410} z={76} a="start">{t}</T></Pop>;
const etape1: S = ({ b }) => { const f = useCurrentFrame(); return (<><Pop at={2} out={b[1] - 4} x={960} y={450}><T z={130}>Par où commencer ?</T></Pop><Step n={1} t="Liste tes prélèvements" at={b[1]} />
  <Pop at={b[1] + 6} x={960} y={580}><rect x={-430} y={-320} width={860} height={680} rx={30} fill={C.white} {...st} strokeWidth={10} /></Pop>
  {[["Loyer", "650 €"], ["Téléphone", "25 €"], ["Vidéo", "15 €"], ["Salle de sport (jamais vu)", "35 €"], ["Assurances", "60 €"]].map(([a, v], i) => <Pop key={a} at={b[1] + 14 + i * 11} x={960} y={330 + i * 120}><T x={-370} z={50} a="start" w={600}>{a}</T><T x={370} z={54} a="end">{v}</T></Pop>)}
  {f >= b[2] && <path d={`M570 690 H${570 + 780 * ease(f, b[2] + 8, 14)}`} stroke={C.red} strokeWidth={18} strokeLinecap="round" />}<Pop at={b[2] + 24} x={1590} y={690}><Tag w={330} h={130} c={C.green} tc={C.white} z={46}>+420 € / an</Tag></Pop></>); };

const etape2: S = ({ b }) => { const f = useCurrentFrame(); const l = ease(f, 20, 40) * 0.33 + ease(f, b[0] + 125, 24) * 0.6; return (<><Floor /><Step n={2} t="Matelas de sécurité" /><Pop at={8} x={480} y={870} s={1.7}><Jar lv={l} c={C.green} /></Pop><Pop at={b[0] + 80} x={870} y={740}><Tag w={300} z={50}>1 mois</Tag></Pop><Pop at={b[0] + 125} x={870} y={520}><Tag w={300} c={C.green} tc={C.white} z={50}>3 mois</Tag></Pop>
  <Pop at={b[1]} x={1460} y={800} s={1.25}><Car c={C.blue} /></Pop>{f > b[1] + 25 && [0, 1, 2].map((i) => { const t = ((f + i * 14) % 42) / 42; return <circle key={i} cx={1290 - t * 40} cy={730 - t * 200} r={18 + t * 40} fill={C.grey} stroke={C.ink} strokeWidth={5} opacity={1 - t} />; })}<Pop at={b[1] + 70} x={1470} y={380}><Tag w={620} h={120} c={C.yellow} z={50}>Juste un contretemps</Tag></Pop></>); };

const etape3: S = ({ b }) => { const f = useCurrentFrame(); const two = f >= b[1] && f < b[2]; return (<><Floor /><Step n={3} t="Virement automatique" /><Pop at={8} x={330} y={470}><Cal d={two ? 30 : 1} /></Pop><Pop at={18} x={330} y={690}><T z={50}>{two ? "fin de mois" : "jour de paye"}</T></Pop>
  <Pop at={14} x={860} y={560}><rect x={-170} y={-110} width={340} height={220} rx={26} fill={C.blue} {...st} /><T y={-46} z={42} c={C.white}>Compte</T><T y={32} z={68} c={C.white}>{two ? "0 €" : f >= b[2] ? "+100 €" : "1 900 €"}</T></Pop>
  <Pop at={24} x={1500} y={740} s={1.25}><Jar lv={0.25 + 0.5 * interpolate(f, [30, b[2] + 90], [0, 1], { extrapolateRight: "clamp" })} /></Pop><T x={1500} y={810} z={44}>Futur</T>
  {!two && f > 30 && [0, 1, 2].map((i) => { const t = ((f + i * 15) % 45) / 45; return <g key={i} transform={`translate(${1050 + t * 450} ${540 - Math.sin(t * Math.PI) * 180 + t * 30})`}><Coin r={30} /></g>; })}
  {two && <Pop at={b[1] + 40} x={1190} y={560}><T z={46} c={C.red} o={C.white}>rien ne part</T></Pop>}<Pop at={b[2] + 30} x={960} y={300}><Tag w={800} h={104} c={C.green} tc={C.white} z={48}>Moitié de l’augmentation → futur</Tag></Pop></>); };

const final: S = ({ b }) => { const f = useCurrentFrame(); const q = f >= b[2]; return (<><Floor /><Char x={480} who="leo" s={1.15} mood={f > b[1] ? "sad" : "ok"} /><Char x={1440} who="nina" s={1.15} mood={f > b[1] ? "joy" : "ok"} R={f > b[1] + 50 ? [150, -390] : [105, -150]} />
  <Pop at={b[1] + 4} out={b[2] - 4} x={260} y={330} s={0.8}><Phone /></Pop><Pop at={b[1] + 10} out={b[2] - 4} x={500} y={165} s={0.85}><Tv /></Pop><Pop at={b[1] + 16} out={b[2] - 4} x={720} y={360} s={0.7}><Watch /></Pop><Pop at={b[1] + 52} out={b[2] - 4} x={1740} y={260} s={0.8}><Clock sp={8} /></Pop>
  {q && <Pop at={b[2]} x={960} y={230}><Bill v="+100 €" w={340} /></Pop>}<Pop at={b[2] + 60} x={960} y={490}><T z={210} c={C.coral} o={C.white}>?</T></Pop></>); };

const outro: S = ({ b }) => (<><Floor /><Char x={230} who="leo" mood="joy" L={[-120, -390]} /><Char x={1690} who="nina" mood="joy" R={[120, -390]} />
  <Pop at={b[0]} out={b[1] - 4} x={960} y={400}><Bubble w={960} h={220} z={62}>Je supprime en premier…</Bubble></Pop>
  <Pop at={b[1]} x={960} y={150}><Tag w={620} h={130} c={C.red} tc={C.white} z={70}>S’abonner</Tag></Pop>
  <Pop at={b[1] + 50} x={960} y={500}><rect x={-440} y={-247} width={880} height={495} rx={30} fill={C.ink} {...st} /><T y={-70} z={60} c={C.yellow}>Prochaine vidéo</T><T y={40} z={84} c={C.white}>Bonne dette,</T><T y={135} z={84} c={C.white}>mauvaise dette</T></Pop>
  <Pop at={b[1] + 80} x={960} y={955}><T z={32} w={600}>Contenu éducatif, pas un conseil en investissement. Investir comporte un risque de perte en capital.</T></Pop></>);

export const SC: Record<string, S> = { hook, piege, duo, depart, augment, hedon, tapis, dixans, fuites, abo, cinq, cent, heures, tel, question, moitie, ecart, compare, neige, courbe, attention, etape1, etape2, etape3, final, outro };
export const Card: React.FC<{ n: number; ch: string }> = ({ n, ch }) => { const f = useCurrentFrame(); return (<><circle cx={960} cy={540} r={1200 * back(f, 0, 16)} fill={C.ink} /><Pop at={5} x={960} y={390}><T z={260} c={C.yellow}>{n}</T></Pop><Pop at={11} x={960} y={620}><T z={120} c={C.white}>{ch}</T></Pop><rect x={960 - 200 * ease(f, 18)} y={722} width={400 * ease(f, 18)} height={14} rx={7} fill={C.coral} /></>); };
export { Check };
