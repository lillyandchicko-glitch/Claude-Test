// Baut alles (3D, Schrift, Bilder) in eine einzige, offline lauffähige HTML-Datei.
import {build} from 'esbuild';import fs from 'node:fs';import path from 'node:path';
const r=await build({entryPoints:['src/main.js'],bundle:true,minify:true,write:false,format:'iife',target:'es2020',loader:{'.webp':'dataurl'}});
const js=r.outputFiles[0].text.replace(/<\/script/gi,'<\\/script');
const b64=f=>fs.readFileSync(f).toString('base64');
const font=b64('node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2');
const mime={'.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml'};
const css=fs.readFileSync('src/style.css','utf8').replace('FONT',()=>`data:font/woff2;base64,${font}`);
const html=fs.readFileSync('src/index.html','utf8')
 .replace(/src="(img\/[^"]+)"/g,(_,f)=>`src="data:${mime[path.extname(f)]};base64,${b64('src/'+f)}"`)
 .replace(/<!--LOGO-->/g,()=>fs.readFileSync('src/img/logo.svg','utf8').replace(/fill="#3E634C"/gi,'fill="currentColor"'))
 .replace('/*CSS*/',()=>css).replace('/*JS*/',()=>js);
fs.writeFileSync('Tigo-Onepager.html',html);console.log((html.length/1024|0)+' KB');
