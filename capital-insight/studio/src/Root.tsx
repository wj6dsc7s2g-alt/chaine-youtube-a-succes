import React from "react";
import { AbsoluteFill, Composition, Folder, Still } from "remotion";
import { Film, FilmProps, Scene, SceneDef } from "./Film";
import { Compteur, doux, go, useT } from "./lib";
import { Nom, Sigle, Volet } from "./marque";
import { Bandeau } from "./documentaire";
import { MiniBillet, MiniCourbe, MiniDeparts, MiniDuel, MiniExtremes, MiniFonte, MiniIronie, MiniPanier, MiniPhoto, MiniSolde, MiniSuspects, MiniTicket } from "./miniatures";
import { C, M, TEXTE } from "./theme";
import catalogue from "./catalogue.json";
import film01 from "../../documentaires/01-crises/film.json";
import film02 from "../../documentaires/02-monnaie/film.json";
import timing02 from "../../documentaires/02-monnaie/timing.json";
import film03 from "../../documentaires/03-investir-jeune/film.json";
import timing03 from "../../documentaires/03-investir-jeune/timing.json";
import film04 from "../../documentaires/04-inflation/film.json";
import timing04 from "../../documentaires/04-inflation/timing.json";
import courts01 from "../../documentaires/01-crises/shorts/timing.json";
import { Court, Tps } from "./court";
import timing01 from "../../documentaires/01-crises/timing.json";

const FPS = 30, HD = { width: 1920, height: 1080, fps: FPS };
const Demo: React.FC<{ s: any }> = ({ s }) => <Scene s={{ id: s.id, l: [], ...s } as SceneDef} beats={s.beats ?? []} dur={s.d} fondu={false} />;
const Progression: React.FC<{ n: number; i: number }> = ({ n, i }) => { const t = useT(); return <div style={{ position: "absolute", left: M, right: M, bottom: 60, display: "flex", gap: 12 }}>{Array.from({ length: n }, (_, k) => <div key={k} style={{ flex: 1, height: 10, background: "rgba(135,149,165,.35)" }}><div style={{ height: 10, width: `${(k < i ? 1 : k === i ? go(t, 0.2, 2.5, doux) : 0) * 100}%`, background: C.vert }} /></div>)}</div>; };
const Marque: React.FC<{ clair?: boolean; vertical?: boolean; seul?: boolean }> = ({ clair, vertical, seul }) => <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}><div style={{ display: "flex", flexDirection: vertical ? "column" : "row", alignItems: "center", gap: vertical ? 40 : 60 }}><Sigle s={seul ? 620 : 300} c={clair ? C.nuit : C.blanc} />{seul ? null : <Nom size={132} c={clair ? C.nuit : C.blanc} />}</div></AbsoluteFill>;
const Banniere = () => <AbsoluteFill style={{ background: `radial-gradient(1400px 900px at 50% 50%, #22394A, ${C.nuit})`, alignItems: "center", justifyContent: "center" }}><div style={{ display: "flex", alignItems: "center", gap: 40 }}><Sigle s={190} /><Nom size={84} /></div><div style={{ fontFamily: TEXTE, fontWeight: 500, fontSize: 32, color: C.texte2, marginTop: 34 }}>Comprendre l'argent. Anticiper les marchés. Construire son patrimoine.</div></AbsoluteFill>;
const Profil = () => <AbsoluteFill style={{ background: C.nuit, alignItems: "center", justifyContent: "center" }}><Sigle s={500} /></AbsoluteFill>;
const Transp: React.FC<{ quoi: string }> = ({ quoi }) => <AbsoluteFill>{quoi === "volet" ? <Volet /> : quoi === "bandeau" ? <Bandeau nom="Nom ou lieu" role="Fonction, date ou précision" /> : quoi === "compteur" ? <div style={{ position: "absolute", left: M, top: 400 }}><Compteur to={2500} a={0.2} d={2.6} suffix=" Md€" size={260} color={C.vert} /></div> : quoi === "filigrane" ? <div style={{ position: "absolute", right: 60, top: 50, opacity: 0.85 }}><Sigle s={84} /></div> : <Progression n={5} i={2} />}</AbsoluteFill>;

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="Documentaires">
      {([["01-crises", film01, timing01], ["02-monnaie", film02, timing02], ["03-investir-jeune", film03, timing03], ["04-inflation", film04, timing04]] as const).map(([id, scenes, timing]) => <Composition key={id} id={id} component={Film} {...HD} durationInFrames={Math.ceil(timing.total * FPS)} defaultProps={{ audio: `${id}.m4a`, scenes, timing } as unknown as FilmProps} />)}
    </Folder>
    <Folder name="Shorts">{Object.entries(courts01 as unknown as Record<string, Tps>).map(([id, timing]) => <Composition key={id} id={id} component={Court} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(timing.dur * FPS)} defaultProps={{ id, timing }} />)}</Folder>
    <Folder name="Modeles">{(catalogue as any[]).map((s) => <Composition key={s.id} id={"modele-" + s.id} component={Demo} {...HD} durationInFrames={Math.round(s.d * FPS)} defaultProps={{ s }} />)}</Folder>
    <Folder name="Transparents">{([["volet", 1.2], ["bandeau", 5], ["compteur", 4], ["progression", 4], ["filigrane", 2]] as const).map(([q, d]) => <Composition key={q} id={"alpha-" + q} component={Transp} {...HD} durationInFrames={Math.round(d * FPS)} defaultProps={{ quoi: q as string }} />)}</Folder>
    <Folder name="Miniatures">
      <Still id="miniature-A-duel" component={MiniDuel} width={1280} height={720} defaultProps={{ a: "nyse1.jpg", b: "northernrock.jpg", ya: "1929", yb: "2007", q: "ET LA PROCHAINE ?" }} />
      <Still id="miniature-B-courbes" component={MiniCourbe} width={1280} height={720} defaultProps={{ s1: { d: "sp", from: "1929-09" }, s2: { d: "sp", from: "2007-10" }, l1: "1929", l2: "2007", t1: "MÊME", t2: "CHUTE" }} />
      <Still id="miniature-C-ironie" component={MiniIronie} width={1280} height={720} defaultProps={{ src: "nyse1.jpg", t1: "TOUT", t2: "VA BIEN.", serie: { d: "sp", from: "1927-01", to: "1932-06" } }} />
      <Still id="miniature-02-A-solde" component={MiniSolde} width={1280} height={720} defaultProps={{ v: "+50 000 000 €", l: [["CRÉÉS EN"], ["1 SECONDE", C.vert]] }} />
      <Still id="miniature-02-B-billet" component={MiniBillet} width={1280} height={720} defaultProps={{ l: [["TROP D’ARGENT ?", C.rouge]] }} />
      <Still id="miniature-02-C-banque" component={MiniPhoto} width={1280} height={720} defaultProps={{ src: "boe.jpg", l: [["QUI CRÉE"], ["VOTRE ARGENT ?", C.vert]] }} />
      <Still id="miniature-03-A-departs" component={MiniDeparts} width={1280} height={720} defaultProps={{ l: [["10 ANS"], ["D’ÉCART"]] }} />
      <Still id="miniature-03-B-extremes" component={MiniExtremes} width={1280} height={720} defaultProps={{ a: "−58 %", z: "+151 %", l: [["EN UN AN."], ["ET EN 20 ANS ?", C.vert]] }} />
      <Still id="miniature-03-C-panier" component={MiniPanier} width={1280} height={720} defaultProps={{ l: [["TOUT MISER"], ["SUR UNE SEULE ?", C.rouge]] }} />
      <Still id="miniature-04-A-ticket" component={MiniTicket} width={1280} height={720} defaultProps={{ a: "20 €", z: "25 €", l: [["QUI"], ["FAIT"], ["ÇA ?", C.rouge]] }} />
      <Still id="miniature-04-B-suspects" component={MiniSuspects} width={1280} height={720} defaultProps={{ noms: ["ÉNERGIE", "MARGES", "SALAIRES", "MONNAIE"], l: [["4 SUSPECTS,"], ["1 ADDITION", C.rouge]] }} />
      <Still id="miniature-04-C-fonte" component={MiniFonte} width={1280} height={720} defaultProps={{ l: [["1 000 €"], ["QUI FONDENT", C.rouge]] }} />
    </Folder>
    <Folder name="Marque">
      <Still id="logo-horizontal" component={Marque} width={1400} height={500} defaultProps={{}} />
      <Still id="logo-horizontal-fond-clair" component={Marque} width={1400} height={500} defaultProps={{ clair: true }} />
      <Still id="logo-vertical" component={Marque} width={1000} height={900} defaultProps={{ vertical: true }} />
      <Still id="logo-sigle" component={Marque} width={800} height={800} defaultProps={{ seul: true }} />
      <Still id="chaine-photo-de-profil" component={Profil} width={800} height={800} />
      <Still id="chaine-banniere" component={Banniere} width={2560} height={1440} />
    </Folder>
  </>
);
