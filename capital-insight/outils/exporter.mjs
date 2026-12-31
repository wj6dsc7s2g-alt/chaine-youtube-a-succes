// Exporte toute la bibliothèque. node exporter.mjs <dossier_exports> [filtre]   (après « npx remotion bundle » dans studio/)
import { createRequire } from "module"; import path from "path"; import fs from "fs"; import { fileURLToPath } from "url";
const P = path.join(path.dirname(fileURLToPath(import.meta.url)), "../studio"), { getCompositions, renderMedia } = createRequire(P + "/package.json")("@remotion/renderer");
const [out, filtre = ""] = process.argv.slice(2), serveUrl = P + "/build", browserExecutable = process.env.CHROME;
fs.mkdirSync(out + "/mp4", { recursive: true }); fs.mkdirSync(out + "/transparents", { recursive: true });
for (const c of await getCompositions(serveUrl, { browserExecutable })) {
  const m = c.id.startsWith("modele-"), a = c.id.startsWith("alpha-"); if ((!m && !a) || !c.id.includes(filtre)) continue;
  const base = { composition: c, serveUrl, inputProps: c.props, browserExecutable, concurrency: 3, overwrite: true, muted: true };
  await renderMedia(m ? { ...base, codec: "h264", crf: 20, imageFormat: "jpeg", jpegQuality: 92, outputLocation: `${out}/mp4/${c.id.slice(7)}.mp4` }
    : { ...base, codec: "prores", proResProfile: "4444", imageFormat: "png", pixelFormat: "yuva444p10le", outputLocation: `${out}/transparents/${c.id.slice(6)}.mov` });
  console.log(c.id);
}
