// Rend une image par modèle (catalogue) ou plusieurs par scène (film). node apercus.mjs <catalogue|film|images|shorts> <sortie> [filtre] [échelle]
import { createRequire } from "module"; import path from "path"; import fs from "fs"; import { fileURLToPath } from "url";
const P = path.join(path.dirname(fileURLToPath(import.meta.url)), "../studio"), req = createRequire(P + "/package.json");
const { openBrowser, selectComposition, getCompositions, renderStill } = req("@remotion/renderer");
const [mode, out, filtre = "", ech = "0.34"] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const serveUrl = P + "/build", browserExecutable = process.env.CHROME, comps = await getCompositions(serveUrl, { browserExecutable }), jobs = [];
if (mode === "film") { const c = comps.find((x) => x.id === (process.env.FILM ?? "01-crises")), { scenes, timing } = c.props;
  scenes.forEach((s, i) => { const z = timing.scenes[i]; if (filtre && !filtre.split(",").includes(s.id)) return; const B = z.beats.length ? z.beats : [0]; B.forEach((b, j) => { const e = j + 1 < B.length ? B[j + 1] : z.dur; jobs.push([c, Math.round((z.start + e - (z.beats.length ? 0.25 : 1)) * c.fps), `${String(i).padStart(2, "0")}_${s.id}_${j}`]); }); });
} else if (mode === "shorts") { for (const c of comps.filter((x) => x.id.startsWith("short-") && x.id.includes(filtre))) { const { beats, dur } = c.props.timing; [0, ...beats.map((b, j) => (beats[j + 1] ?? dur) - 0.3)].forEach((x, j) => jobs.push([c, Math.round(x * c.fps), `${c.id}_${String(j).padStart(2, "0")}`])); }
} else for (const c of comps) { const m = c.id.startsWith("modele-"); if (mode === "catalogue" ? m : !m && c.durationInFrames === 1) if (!filtre || c.id.includes(filtre)) jobs.push([c, m ? Math.min(c.durationInFrames - 1, Math.round(c.durationInFrames * (c.id.includes("ouverture") && !c.id.includes("crise") ? 0.8 : 0.93))) : 0, c.id]); }
const N = 3; let i = 0;
await Promise.all(Array.from({ length: N }, async () => { const b = await openBrowser("chrome", { browserExecutable }); while (i < jobs.length) { const [c, f, n] = jobs[i++]; await renderStill({ composition: c, serveUrl, output: `${out}/${n}.png`, frame: f, scale: mode === "images" && ech === "0.34" ? 1 : +ech, puppeteerInstance: b, inputProps: c.props, browserExecutable }); } await b.close({ silent: true }); }));
console.log(jobs.length, "images");
