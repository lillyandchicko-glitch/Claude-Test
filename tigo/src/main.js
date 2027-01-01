import HEAD from './img/bat-head.webp';import MOD from './img/bat-mod.webp';import BASE from './img/bat-base.webp';
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const de=(n,d=0)=>n.toLocaleString('de-DE',{minimumFractionDigits:d,maximumFractionDigits:d});
import {tr} from './lang.js';import {NACHBAR,FAELLE,T as NT,pfad,flaeche} from './nachruesten.js';
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;document.documentElement.classList.add('js');
const press=(btns,on)=>{btns.forEach(b=>b.setAttribute('aria-pressed',b===on));const p=btns[0]&&btns[0].parentElement;if(p&&p.classList.contains('sl')){p.style.setProperty('--n',btns.length);p.style.setProperty('--i',Math.max(0,btns.indexOf(on)))}};

/* ---------- Welten und Navigation ---------- */
let world='start',secs=[];
const fit=()=>{if(world==='start')return;if(world==='haus')batSize();$$('#'+world+' .fit').forEach(e=>{e.style.zoom=1;e.style.width='';if(innerWidth>900){const pad=e.closest('.stage')?110:e.closest('.retro')?innerHeight*.13+84:innerHeight<=760?136:184;let z=Math.min(1,(innerHeight-pad)/e.scrollHeight);e.style.zoom=z;if(z<1&&!e.closest('.hero,.house,.case')){e.style.width=100/z+'%';e.style.maxWidth='none';const r=e.scrollHeight;z=Math.min(1,(innerHeight-pad)/r);e.style.zoom=z;e.style.width=100/z+'%'}}})};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!e.target.classList.contains('in')){e.target.classList.add('in');count(e.target)}}),{threshold:0,rootMargin:'0px 0px -22% 0px'});
const cur=()=>{let b=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.5)b=i});return b};
const go=i=>{const s=secs[Math.max(0,Math.min(secs.length-1,i))];if(s)scrollTo({top:s.offsetTop,behavior:still?'auto':'smooth'})};
const open=(w,x=innerWidth/2,y=innerHeight/2)=>{if(w===world)return go(0);
 const old=$('#'+world),neu=$('#'+w),top=scrollY;world=w;document.body.dataset.world=w;
 $$('.world').forEach(e=>e.classList.remove('enter','ghost'));neu.hidden=false;
 if(!still){old.classList.add('ghost');if(old.id!=='start')old.scrollTop=top;neu.style.setProperty('--x',x+'px');neu.style.setProperty('--y',y+'px');neu.classList.add('enter');setTimeout(()=>{if(world===w){neu.classList.remove('enter');old.classList.remove('ghost');old.hidden=true}},1120)}else old.hidden=true;
 document.documentElement.style.scrollBehavior='auto';scrollTo(0,0);document.documentElement.style.scrollBehavior='';
 secs=w==='start'?[]:$$('section',neu);$('#nav').replaceChildren(...secs.map((s,i)=>{const a=document.createElement('a');a.href='#';a.textContent=s.dataset.nav;a.onclick=e=>{e.preventDefault();go(i)};return a}));
 const sw=$$('.switch button');press(sw,sw.find(b=>b.dataset.go===w));if(w==='start')document.body.dataset.bg='';secs.forEach(s=>io.observe(s));fit();stages.forEach(s=>s.size());try{history.replaceState(null,'',w==='start'?location.pathname:'#'+w)}catch(e){/* in eingebetteten Vorschauen gesperrt */}onScroll()};
$$('[data-go]').forEach(b=>b.onclick=e=>open(b.dataset.go,e.clientX||undefined,e.clientY||undefined));$('#home').onclick=e=>open('start',e.clientX,e.clientY);
const stops=()=>secs.flatMap(s=>(s.dataset.stops||'0').split(',').map(k=>Math.round(s.offsetTop+k*Math.max(0,s.offsetHeight-innerHeight))));
let goal=null,gt;addEventListener('keydown',e=>{if(world==='start'||e.target.matches('input')||(e.key===' '&&e.target.matches('button,a')))return;const d={ArrowDown:1,ArrowRight:1,PageDown:1,' ':1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[e.key];if(!d)return;e.preventDefault();const y=goal??scrollY,l=stops(),n=d>0?l.find(v=>v>y+8):l.filter(v=>v<y-8).pop();if(n===undefined)return;goal=n;scrollTo({top:n,behavior:still?'auto':'smooth'});clearTimeout(gt);gt=setTimeout(()=>goal=null,900)});
const onScroll=()=>{const c=cur(),s=secs[c];$$('#nav a').forEach((a,i)=>a.classList.toggle('on',i===c));if(s)document.body.dataset.bg=s.dataset.bg};addEventListener('scroll',onScroll,{passive:true});
/* Weich nachlaufende Scroll-Szenen */
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),io3=t=>t*t*(3-2*t),seg=(p,a,b)=>io3(cl((p-a)/(b-a)));let soft=null;
const scenes=()=>{requestAnimationFrame(scenes);if(world==='start'||document.hidden)return;const H=innerHeight,y=scrollY;soft=soft===null||still||Math.abs(y-soft)>H*2?y:soft+(y-soft)*.16;
 for(const s of secs){const t=s.offsetTop,h=s.offsetHeight;if(t>y+H*1.2||t+h<y-H*.2)continue;
  const f=$('.frame',s);if(f&&!still){const k=Math.max(cl((t-y)/H),cl(1-(t+h-y)/H));f.style.clipPath=k<.002?'none':`inset(${k*5}% ${k*9}% round ${Math.min(1,k*6)*46}px)`;$('.bg',s).style.transform=`translateY(${(y-t)*.085}px)`}
  if(s.classList.contains('pin')){const p=cl((soft-t)/(h-H));s.classList.contains('ts')?tsScene(s,p):batScene(p)}
  if(s.classList.contains('app')&&!still){const q=cl((t-soft)/H,-1,1);$('.fit>img',s).style.transform=`rotateY(${-q*38-8*(1-Math.abs(q))}deg) rotateX(${q*16}deg) translateY(${q*60}px)`}}};
const count=s=>{if(still)return;$$('[data-n]',s).forEach(e=>{const n=+e.dataset.n,u=e.dataset.u??=e.textContent.includes('%')?' %':'',t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1300);e.textContent=Math.round(n*(1-(1-k)**4))+u;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})};

/* ---------- Luftbild mit echten Modulen ---------- */
// Ecken im Foto (oben links, oben rechts, unten rechts, unten links), Spalten, Zeilen
const ROOF={
 haus:{w:1500,h:977,view:[245,85,790,790],strings:14,label:true,fields:[
  [[343,122],[891,122],[893,181],[336,184],5,1],[[447,184],[782,183],[781,245],[442,245],3,1],[[498,263],[726,263],[726,328],[494,327],2,1],
  [[273,260],[356,258],[360,397],[278,399],1,2],[[278,399],[333,399],[337,598],[284,598],1,3],[[284,600],[364,600],[367,741],[286,731],1,2],
  [[579,600],[693,598],[694,657],[580,659],1,1],[[527,676],[752,675],[753,729],[529,731],2,1],[[468,747],[796,743],[797,797],[474,798],3,1],[[367,798],[903,797],[904,845],[374,847],5,1]],
  bad:[[12,'Modul 13 liefert keinen Strom','Steckverbindung oder Modul prüfen']],shadow:105},
 halle:{w:1500,h:1125,view:[130,170,1060,660],strings:20,fields:[[[243,219],[643,376],[560,583],[156,420],20,5],[[664,385],[1140,570],[1060,785],[580,590],24,5],[[1140,570],[1160,578],[1128,665],[1106,657],1,2]],
  bad:[[47,'Modul 48 liefert keinen Strom','Ersatzmodul einplanen'],[133,'Modul 134 liegt 35 % unter den Nachbarn','Verschmutzung oder Schaden prüfen'],[201,'Modul 202 meldet sich nicht','Verbindung am TS4 prüfen']],shadow:165}};
const ICON={opt:'<path d="M6 36 17 24l8 7L39 11M29 11h10v10"/>',mon:'<path d="M3 22S10 9 22 9s19 13 19 13-7 13-19 13S3 22 3 22Z"/><circle cx="22" cy="22" r="6"/>',off:'<path d="M22 5v17M12 11a16 16 0 1 0 20 0"/>'};
const TXT={opt:['Optimieren','Schatten bleibt, wo er ist.','Ein verschattetes Modul bremst im Strang auch die anderen. Mit TS4 liefert jedes Modul, was es gerade kann.'],
 mon:['Überwachen','Jedes Modul meldet sich selbst.','Sie sehen live, welches Modul wie viel liefert. Tippen Sie eine Meldung oder ein Modul an.'],
 off:['Abschalten','Im Brandfall vom Netz, Modul für Modul.','Bei Auslösung trennt jeder TS4 sein Modul. Die langen Leitungen übers Dach und durchs Haus stehen nicht mehr unter voller Spannung.']};
const stages=$$('.stage').map(sec=>{const key=sec.dataset.stage,R=ROOF[key],photo=$('.photo',sec),img=$('img',photo);
 const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox',`0 0 ${R.w} ${R.h}`);const cam=document.createElement('div');cam.className='cam';cam.append(img,svg);photo.append(cam);
 svg.innerHTML=`<defs><radialGradient id="sh-${key}"><stop offset=".35" stop-color="#021018" stop-opacity=".78"/><stop offset="1" stop-color="#021018" stop-opacity="0"/></radialGradient></defs><g class="m"></g><g class="t"></g><ellipse fill="url(#sh-${key})" rx="${R.shadow*1.9}" ry="${R.shadow*1.35}" pointer-events="none"/>`;
 const mods=[];for(const [a,b,c,d,nx,ny] of R.fields){const P=(u,v)=>[0,1].map(k=>(a[k]*(1-u)+b[k]*u)*(1-v)+(d[k]*(1-u)+c[k]*u)*v);
  for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const q=[P(x/nx,y/ny),P((x+1)/nx,y/ny),P((x+1)/nx,(y+1)/ny),P(x/nx,(y+1)/ny)],el=document.createElementNS(NS,'polygon'),i=mods.length;
   el.setAttribute('points',q.map(p=>p.map(v=>v.toFixed(1))).join(' '));$('.m',svg).append(el);const cx=q.reduce((s,p)=>s+p[0],0)/4,cy=q.reduce((s,p)=>s+p[1],0)/4;let tx;
   if(R.label){tx=document.createElementNS(NS,'text');tx.setAttribute('x',cx);tx.setAttribute('y',cy);$('.t',svg).append(tx)}
   mods.push({el,tx,cx,cy,w:Math.round(318+((i*37)%23))});el.onclick=()=>{if(mode==='mon')select(i)}}}
 const side=document.createElement('div');side.className='side';side.innerHTML=`<div class="fit"><div class="tabs sl">${Object.keys(TXT).map(k=>`<button data-m="${k}"><svg viewBox="0 0 44 44">${ICON[k]}</svg>${TXT[k][0]}</button>`).join('')}</div><h2></h2><p></p><div class="act"></div></div>`;sec.append(side);
 const tip=document.createElement('div');tip.className='tip';tip.hidden=true;photo.append(tip);
 let mode='opt',ts4=true,cut=false,sel=-1,scale=1,ox=0,oy=0;const act=$('.act',side),cloud=$('ellipse',svg);
 const path=key==='haus'?[[520,150],[720,170],[620,300],[380,340],[330,600],[480,790],[700,770],[640,650]]:[[260,320],[430,390],[600,470],[760,540],[930,610],[1060,660],[880,560],[640,440],[400,340]];
 const paint=(m,c,o)=>{m.el.style.fill=c;m.el.style.fillOpacity=o};
 const place=()=>{if(sel<0||mode!=='mon'){tip.hidden=true;return}const m=mods[sel];tip.hidden=false;tip.style.left=Math.max(125,Math.min(photo.clientWidth-125,ox+m.cx*scale))+'px';tip.style.top=Math.max(170,oy+m.cy*scale)+'px'};
 const select=i=>{sel=i;mods.forEach((m,j)=>m.el.classList.toggle('sel',j===i));const b=R.bad.findIndex(x=>x[0]===i);tip.innerHTML=b>=0?`<b>${R.bad[b][1]}</b>${R.bad[b][2]}`:`<b>Modul ${i+1}</b>${mods[i].w} W, alles in Ordnung`;{const al=$$('.alarm button',act);press(al,al[b])}place()};
 const size=()=>{const w=photo.clientWidth,h=photo.clientHeight;if(!w)return;const [vx,vy,vw,vh]=R.view;scale=Math.max(w/R.w,h/R.h,Math.min(w/vw,(h-90)/vh)*.94);ox=Math.min(0,Math.max(w-R.w*scale,w/2-(vx+vw/2)*scale));oy=Math.min(0,Math.max(h-R.h*scale,(h+50)/2-(vy+vh/2)*scale));
  for(const e of [img,svg])Object.assign(e.style,{left:ox+'px',top:oy+'px',width:R.w*scale+'px',height:R.h*scale+'px'});place()};
 // Ohne TS4: bester gemeinsamer Strom je Strang, schwächere Module werden überbrückt
 const model=g=>{const each=[];for(let s=0;s<g.length;s+=R.strings){const a=g.slice(s,s+R.strings);let best=0,at=0;[...a].sort((x,y)=>y-x).forEach((v,i)=>{if(v*(i+1)>best){best=v*(i+1);at=v}});a.forEach(v=>each.push(v>=at?at:0))}return each};
 const tick=t=>{if(mode!=='opt')return;const a=t/3400,j=Math.floor(a)%path.length,f=(1-Math.cos((a%1)*Math.PI))/2,A=path[j],B=path[(j+1)%path.length],x=A[0]+(B[0]-A[0])*f,y=A[1]+(B[1]-A[1])*f;cloud.setAttribute('cx',x);cloud.setAttribute('cy',y);
  const g=mods.map(m=>{const d=Math.hypot((m.cx-x)/1.4,m.cy-y)/R.shadow;return d>1.15?1:.22+.78*Math.max(0,(d-.45)/.7)**1.5}),o=model(g),v=ts4?g:o;
  mods.forEach((m,i)=>{const q=Math.round(v[i]*100)/100;if(m.q===q)return;m.q=q;paint(m,q>.9?'#33aa29':q>.55?'#d9a514':'#e0432b',q>.9?.6:.74);if(m.tx)m.tx.textContent=Math.round(q*100)+' %'});
  const avg=z=>z.reduce((s,x)=>s+x,0)/z.length*100;[[o,'#e0432b'],[g,'#33aa29']].forEach(([z],i)=>{const r=$$('.bars div',act)[i];if(!r)return;$('u',r).style.width=avg(z)+'%';r.lastChild.textContent=de(avg(z))+' %'})};
 const set=k=>{mode=k;sel=-1;cut=false;sec.classList.remove('dark');tip.hidden=true;press($$('.tabs button',side),$(`[data-m=${k}]`,side));$('h2',side).textContent=TXT[k][1];$('.fit>p',side).textContent=TXT[k][2];cloud.style.display=k==='opt'?'':'none';svg.classList.toggle('live',k==='opt');mods.forEach(m=>{m.q=null;m.el.classList.remove('sel','bad');m.el.style.transitionDelay='0s';if(m.tx)m.tx.textContent=''});
  if(k==='opt'){act.innerHTML=`<div class="seg sl"><button>Ohne TS4</button><button>Mit TS4</button></div><div class="bars"><div>Ohne TS4<i><u style="background:#e0432b"></u></i><span></span></div><div>Mit TS4<i><u style="background:#33aa29"></u></i><span></span></div></div><small>Vereinfachtes Modell mit wanderndem Schatten, keine Ertragsprognose.</small>`;const b=$$('.seg button',act);press(b,b[+ts4]);b.forEach((x,i)=>x.onclick=()=>{ts4=!!i;press(b,x);tick(performance.now())});tick(performance.now())}
  if(k==='mon'){mods.forEach((m,i)=>{const bad=R.bad.some(b=>b[0]===i);paint(m,bad?'#e0432b':'#33aa29',bad?.95:.6);m.el.classList.toggle('bad',bad);if(m.tx)m.tx.textContent=bad?'0 W':m.w+' W'});act.innerHTML=`<div class="alarm">${R.bad.map(b=>`<button><b>${b[1]}</b>${b[2]}</button>`).join('')}</div><small style="margin-top:12px">${key==='haus'?'Beispielwerte. In dieser Anlage in Oranienburg wurde ein defektes Modul tatsächlich so gefunden.':'Beispielwerte auf einem echten Hallendach mit über 200 Modulen.'}</small>`;$$('.alarm button',act).forEach((b,i)=>b.onclick=()=>select(R.bad[i][0]));select(R.bad[0][0])}
  if(k==='off'){mods.forEach(m=>paint(m,'#33aa29',.6));act.innerHTML=`<button class="off">Anlage abschalten</button><div class="state"><span>Leitungen zum Wechselrichter</span><span class="st">unter Spannung</span></div><small>In Deutschland heute nicht allgemein vorgeschrieben, in den USA auf Gebäuden schon Pflicht. Wer jetzt damit baut, ist vorbereitet. Am Modul selbst liegt bei Licht weiter Spannung an.</small>`;
   const b=$('.off',act);b.onclick=()=>{cut=!cut;b.classList.toggle('done',cut);b.textContent=cut?'Wieder einschalten':'Anlage abschalten';$('.st',act).textContent=cut?'abgeschaltet':'unter Spannung';sec.classList.toggle('dark',cut);const [vx,,vw]=R.view;mods.forEach(m=>{m.el.style.transitionDelay=still?'0s':((m.cx-vx)/vw*1.1)+'s';paint(m,cut?'#0b1512':'#33aa29',cut?.9:.6);})}}
  fit()};
 $$('.tabs button',side).forEach(b=>b.onclick=()=>set(b.dataset.m));
 let vis=false;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(sec);let n=0;const loop=t=>{requestAnimationFrame(loop);if(vis&&!document.hidden&&n++%3===0)tick(t)};if(!still)requestAnimationFrame(loop);
 return{size,init:()=>set('opt')}});

/* ---------- Service ---------- */
const way=(t,c,l)=>`<div class="way ${c}"><h3>${t}</h3><ol>${l.map(([a,b,x])=>`<li class="${x||''}"><b>${a}</b>${b}</li>`).join('')}</ol></div>`;
$('#haus .ways').innerHTML=way('Ohne Modulüberwachung','',[['Stromrechnung','Der Fehler fällt spät auf'],['Erste Anfahrt','Termin und Leiter','x'],['Suchen','Modul für Modul messen'],['Teil bestellen','Warten'],['Zweite Anfahrt','Endlich repariert','x']])+way('Mit Tigo','good',[['Meldung','Modul 13 liefert nichts'],['Blick in die App','Ursache eingrenzen'],['Teil einpacken','Passend zum Modul'],['Eine Anfahrt','Direkt zum richtigen Modul']]);
$('#halle .ways').innerHTML=way('Ohne Modulüberwachung','',[['Anfahrt','Nur zum Nachsehen','x'],['Suche','Hunderte Module messen'],['Anfahrt','Mit Ersatzteil','x']])+way('Mit Tigo','good',[['Alarm','Mit Modul und Position'],['Ferndiagnose','Vom Schreibtisch aus'],['Eine Anfahrt','Mit dem richtigen Teil']]);
const SL=[['Anlagen','',1,100,1,20],['Anfahrten je Anlage und Jahr','',1,12,1,3],['Kosten je Anfahrt',' €',50,800,10,250],['Davon aus der Ferne lösbar',' %',10,90,5,40]];
$('#sl').innerHTML=SL.map(([t,u,a,b,s,v],i)=>`<label for="s${i}">${t}<output></output></label><input id="s${i}" type="range" min="${a}" max="${b}" step="${s}" value="${v}">`).join('');
const calc=()=>{const v=SL.map((s,i)=>{const x=+$('#s'+i).value;$$('#sl output')[i].textContent=de(x)+s[1];return x}),n=v[0]*v[1]*v[3]/100;$('#eur').textContent=de(n*v[2])+' €';$('#trips').textContent=de(n)+' Anfahrten weniger'};$('#sl').oninput=calc;calc();

/* ---------- Nachrüsten ---------- */
for(const w of ['haus','halle']){const s=$('#'+w+' .retro'),[a,b,c]=NT[w];$('.fit',s).innerHTML=`<h2>${a}</h2><p>${b}</p>`+(w==='haus'?`<dl><dt class="gw">${NT.wert[0]}</dt>${NT.wert[1].map(([n,t])=>`<div><dt>${n}</dt><dd>${t}</dd></div>`).join('')}</dl><small>${NT.wert[2]}</small>`:`<p class="bsp">${NT.kaffee[0]}</p><small>${NT.kaffee[1]}</small>`);$('.cap',s).textContent=c;
 const e=$('#'+w+' .check'),[W,H]=[600,330];$('.fit',e).innerHTML=`<div class="ct"><h2>${NT.titel}</h2><p class="lead">${NT.lead}</p></div><div class="cases">${FAELLE.map(f=>`<button style="--k:${f.c}"><b>${f.t}</b><span><i>${f.d}<em>${f.n}</em></i></span></button>`).join('')}</div>
 <figure><div class="leg"><span>Nachbarmodule</span><span>Dieses Modul</span></div><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path class="ar"/><path class="nb" d="${pfad(NACHBAR,W,H)}"/><path class="me"/><path class="dot"/></svg><div class="ax"><span>Leistung</span><span>Zeit</span></div></figure>
 <div class="keep">${[NT.bleibt,NT.dazu].map(([t,d])=>`<p><b>${t}</b>${d}</p>`).join('')}<small>${NT.hinweis}</small></div>`;
 const bs=$$('.cases button',e),fig=$('figure',e);let now=NACHBAR.slice(),id=0;const draw=v=>{now=v;$('.me',fig).setAttribute('d',pfad(v,W,H));$('.ar',fig).setAttribute('d',flaeche(v,W,H));$('.dot',fig).setAttribute('d',`M${W} ${(1-v.at(-1))*H}h.01`)};
 const pick=i=>{press(bs,bs[i]);fig.style.setProperty('--k',FAELLE[i].c);const from=now,to=FAELLE[i].v,t0=performance.now(),me=++id;if(still)return draw(to);const f=t=>{if(me!==id)return;const k=io3(cl((t-t0)/900));draw(from.map((a,j)=>a+(to[j]-a)*k));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
 bs.forEach((b,i)=>b.onclick=()=>pick(i));draw(now);press(bs,bs[0]);fig.style.setProperty('--k',FAELLE[0].c);new IntersectionObserver((x,o)=>{if(x[0].isIntersecting){o.disconnect();if(!id)pick(0)}},{threshold:.5}).observe(fig)}

/* ---------- Batterie, Werte aus dem Datenblatt ---------- */
const KWH=[,,7.3,11,14.7,18.4,22.1,25.8,29.4,33.1,36.8,40.5,44.2,47.9],KW=[,,3.5,5.3,7.1,8.9,10.7,12.5,14.3,16.1,17.9,19.7,21.5,23.3],TW=$$('.tower'),br=$('#batr');
TW.forEach(t=>t.innerHTML='<img class="hd" alt="" src="'+HEAD+'">'+Array(9).fill('<img class="mo" alt="" src="'+MOD+'">').join('')+'<img class="bs" alt="" src="'+BASE+'">');
let bn=0;const bat=n=>{if(n===bn)return;bn=n;const a=n>9?Math.ceil(n/2):n;[a,n-a].forEach((k,i)=>{TW[i].classList.toggle('zero',!k);$$('.mo',TW[i]).forEach((m,j)=>m.classList.toggle('no',j<9-k))});$('#kwh').textContent=de(KWH[n],1);$('#kwn').textContent=de(KW[n],1)+' kW Nennleistung';$('#batOut').textContent=n;br.value=n};
const batScene=p=>bat(2+Math.round(cl((p-.04)/.9)*11));
const batSize=()=>{const b=$('.towers'),h=b.clientHeight,w=innerWidth>900?innerWidth*.3:innerWidth*.8;if(h)b.style.setProperty('--u',Math.min(h/1545,w/1160))};
br.oninput=()=>{const s=$('.battery'),n=+br.value;scrollTo({top:s.offsetTop+(.04+(n-2)/11*.9)*(s.offsetHeight-innerHeight),behavior:'instant'})};bat(2);

/* ---------- TS4-Szene ---------- */
const WD=['opt','mon','off'],HC=['#33aa29','#1f9ad6','#e5432d'];
$$('.words').forEach(w=>w.innerHTML=WD.map(k=>`<div><b>${TXT[k][0]}</b><span>${TXT[k][1]}</span></div>`).join(''));
const tsScene=(s,p)=>{const a=seg(p,0,.26),z=innerWidth>900?2.5:1.9,i=p<.2?-1:p<.46?0:p<.76?1:2;
 $('.dev',s).style.transform=`scale(${z-(z-1)*a}) rotate(${-14+14*a+(p-.5)*6}deg)`;$('.huge',s).style.transform=`scale(${1.25-.25*a}) translateX(${(.5-p)*9}%)`;$('.halo',s).style.opacity=.25+.45*a;s.style.setProperty('--h',HC[Math.max(0,i)]);
 $$('.words div',s).forEach((d,j)=>{d.classList.toggle('on',j===i);d.classList.toggle('was',j<i)})};

/* ---------- App ---------- */
$('#apps').innerHTML=[['Module','Leistung jedes einzelnen Moduls, live und im Verlauf'],['Speicher','Ladestand, Eigenverbrauch und Reserve für den Notfall'],['Wallbox','Sonnenstrom oder schnell laden, mit Zeitplan'],['Wärmepumpe','Heizen, wenn die Sonne scheint'],['Strompreis','Dynamische Tarife nutzen, in Deutschland verfügbar']].map(([a,b])=>`<button><b>${a}</b><span><i>${b}</i></span></button>`).join('');
const ab=$$('#apps button');let ai=0;const lit=i=>{ai=i;ab.forEach((b,j)=>b.classList.toggle('on',j===i))};ab.forEach((b,i)=>b.onmouseenter=b.onclick=()=>lit(i));lit(0);if(!still)setInterval(()=>{if(!$('#apps:hover'))lit((ai+1)%ab.length)},2600);

/* ---------- Varianten ---------- */
const FN={o:'Optimieren',m:'Überwachen',a:'Abschalten'},VR=[['oma','#ffe600','Der Alleskönner für Schatten, verschiedene Ausrichtungen und ungleiche Strings.','TS4-A-O bis 725 W, TS4-X-O bis 800 W'],['ma','#ff6b80','Für freie Dächer ohne Schatten, wenn Überblick und Sicherheit zählen.','TS4-A-S bis 725 W, TS4-X-S bis 800 W'],['a','#ffb43a','Die schlanke Lösung, wenn es nur um die Abschaltung geht.','TS4-A-F bis 725 W, TS4-X-F bis 800 W'],['a','#ff7a1c','Ein Gerät für zwei Module. Weniger Stecker, schneller montiert.','TS4-A-2F, zweimal bis 700 W']],vb=$$('#vars button');
const vari=i=>{press(vb,vb[i]);const [f,,t,w]=VR[i];$('#detail').innerHTML=`<div class="pop"><p>${t}</p><ul>${Object.keys(FN).map(k=>`<li class="${f.includes(k)?'':'no'}">${FN[k]}</li>`).join('')}</ul><small>${w}</small></div>`};
vb.forEach((b,i)=>{b.style.setProperty('--k',VR[i][1]);b.onclick=()=>vari(i)});vari(0);

/* ---------- Sprache: alles wird deutsch geschrieben und vor dem Zeichnen übersetzt ---------- */
let lang='de';const seen=new WeakMap(),lb=$$('#lang button');
const one=n=>{const p=n.parentElement;if(!p||/^(SCRIPT|STYLE)$/.test(p.tagName)||p.closest('#lang'))return;let r=seen.get(n);if(!r||r.v!==n.nodeValue)r={o:n.nodeValue};const v=tr(r.o,lang);r.v=v;seen.set(n,r);if(n.nodeValue!==v)n.nodeValue=v};
const all=e=>{if(e.nodeType===3)return one(e);const w=document.createTreeWalker(e,4);while(w.nextNode())one(w.currentNode)};
new MutationObserver(l=>{if(lang!=='de')for(const m of l)m.type==='characterData'?one(m.target):m.addedNodes.forEach(all)}).observe(document.body,{childList:true,characterData:true,subtree:true});
const setLang=l=>{lang=l;document.documentElement.lang=l;document.title=tr('Tigo für schwierige Dächer',l);press(lb,lb.find(b=>b.dataset.l===l));all(document.body);const w={de:'de.tigoenergy.com',en:'www.tigoenergy.com',it:'it.tigoenergy.com'}[l];$$('.web').forEach(a=>{a.href='https://'+w;a.textContent=w});fit();try{localStorage.setItem('tigo-lang',l)}catch(e){/* in Vorschauen gesperrt */}};
lb.forEach(b=>b.onclick=()=>{const c=$('#lang'),small=innerWidth<=900&&world!=='start';if(small&&!c.classList.contains('open')){c.classList.add('open');return}c.classList.remove('open');setLang(b.dataset.l)});
addEventListener('click',e=>{if(!e.target.closest('#lang'))$('#lang').classList.remove('open')});

stages.forEach(s=>s.init());
try{setLang({en:'en',it:'it'}[localStorage.getItem('tigo-lang')]||'de')}catch(e){setLang('de')}
addEventListener('resize',()=>{fit();stages.forEach(s=>s.size());onScroll()});document.fonts.ready.then(fit);addEventListener('load',fit);
const h=location.hash.slice(1);if(h==='haus'||h==='halle')open(h);

requestAnimationFrame(scenes);
