// rend 2 images par scene pour controle visuel. usage: node apercus.mjs <projet> <sortie>
import {createRequire} from 'module'; import fs from 'fs'; import {spawnSync} from 'child_process';
const [p,o]=process.argv.slice(2); const t=JSON.parse(fs.readFileSync(p+'/src/timing.json')); const fr=[];
for(const s of t.scenes){ if(s.id==='card'){fr.push(s.start+40);continue;} s.beats.forEach((b,i)=>{const e=(s.beats[i+1]??s.dur)-8; fr.push(s.start+e);}); }
fs.mkdirSync(o,{recursive:true}); fs.writeFileSync(o+'/frames.json',JSON.stringify(fr));
const r=createRequire(p+'/package.json'); const {selectComposition,openBrowser,renderStill}=r('@remotion/renderer');
const u=p+'/build'; const br=await openBrowser('chrome',{chromiumOptions:{},browserExecutable:process.env.CHROME});
const c=await selectComposition({serveUrl:u,id:'Film',puppeteerInstance:br}); let i=0;
await Promise.all([0,1,2,3].map(async()=>{while(i<fr.length){const f=fr[i++]; await renderStill({serveUrl:u,composition:c,frame:f,output:`${o}/${String(f).padStart(6,'0')}.jpeg`,imageFormat:'jpeg',scale:.34,puppeteerInstance:br});}}));
await br.close({silent:true}).catch(()=>{}); process.exit(0);
