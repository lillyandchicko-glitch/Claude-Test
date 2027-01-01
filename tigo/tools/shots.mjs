// Erzeugt die Luftbilder mit Modulzuständen aus der Webseite (für Präsentation und Druck).
import {createRequire} from 'node:module';import fs from 'node:fs';const {chromium}=createRequire(import.meta.url)('playwright');
const b=await chromium.launch(),out={};
await Promise.all(['haus','halle'].map(async w=>{const p=await b.newPage({viewport:{width:1600,height:1000},deviceScaleFactor:1.6});await p.goto('file://'+process.cwd()+'/Tigo-Onepager.html');
 await p.addStyleTag({content:'.photo{position:fixed!important;inset:0 auto auto 0!important;width:1100px!important;height:1000px!important;border-radius:0!important;z-index:99}.tip{display:none!important}*{transition:none!important;animation:none!important}'});
 await p.click(`.half[data-go=${w}]`,{position:{x:60,y:300}});await p.waitForTimeout(300);await p.evaluate(w=>{scrollTo({top:document.querySelector(`[data-stage=${w}]`).offsetTop,behavior:'instant'});dispatchEvent(new Event('resize'))},w);await p.waitForTimeout(400);
 const v=await p.evaluate(([w,ziel])=>new Promise(r=>{const s=document.querySelector(`[data-stage=${w}]`),raf=requestAnimationFrame.bind(window);let t0=performance.now();const f=t=>{const a=[...s.querySelectorAll('.bars span')].map(e=>parseInt(e.textContent));if(a[1]-a[0]>=ziel||t-t0>24000){performance.now=()=>t;window.requestAnimationFrame=()=>0;r(a)}else raf(f)};raf(f)}),[w,w==='haus'?14:19]);out[w]=v;
 const el=p.locator(`[data-stage=${w}] .photo`),snap=n=>el.screenshot({path:`shots/${w}-${n}.jpg`,type:'jpeg',quality:86});
 const c=s=>p.evaluate(s=>document.querySelector(s).click(),`[data-stage=${w}] ${s}`);
 await snap('mit');await c('.seg button:first-child');out[w]=await p.evaluate(w=>[...document.querySelectorAll(`[data-stage=${w}] .bars span`)].map(e=>parseInt(e.textContent)),w);await snap('ohne');await c('[data-m=mon]');await snap('mon');await c('[data-m=off]');await c('.off');await p.waitForTimeout(200);await snap('off')}));
fs.writeFileSync('shots/werte.json',JSON.stringify(out));console.log(out);await b.close();
