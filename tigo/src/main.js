import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import tsImg from './img/ts4-front.webp';import invImg from './img/inverter.webp';import batImg from './img/bat-front.webp';import linkImg from './img/link.webp';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const V=(x,y,z)=>new T.Vector3(x,y,z),de=(n,d=1)=>n.toLocaleString('de-DE',{minimumFractionDigits:d,maximumFractionDigits:d});
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');

/* ---------- Szene ---------- */
const scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,200);
let gl;try{gl=new T.WebGLRenderer({canvas:$('#stage'),antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){console.warn('Kein WebGL',e)}
const brand=new T.Color(css('--brand'));
scene.fog=new T.Fog('#e3f1e4',32,75);
if(gl){gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.toneMapping=T.ACESFilmicToneMapping;
 const p=new T.PMREMGenerator(gl);scene.environment=p.fromScene(new RoomEnvironment(),.04).texture}
const hemi=new T.HemisphereLight('#dff1ff','#6f8f5a',1),sun=new T.DirectionalLight('#fff',3);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;
Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,far:80});scene.add(hemi,sun);
const mat=(color,roughness=.85,o={})=>new T.MeshStandardMaterial({color,roughness,...o});
const tex=(w,h,draw,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
const add=(geo,m,pos,parent=scene)=>{const o=new T.Mesh(geo,m);o.castShadow=o.receiveShadow=true;if(pos)o.position.copy(pos);parent.add(o);return o};
const box=(w,h,d)=>new T.BoxGeometry(w,h,d);
const solids=[];const solid=o=>(solids.push(o),o);

const ground=add(new T.CircleGeometry(90,64),mat('#7fa65c',1));ground.rotation.x=-Math.PI/2;ground.castShadow=false;
const terrace=add(box(13,.08,3.4),mat('#cfcac0'),V(-1,.04,5.2));terrace.castShadow=false;
add(box(3,.08,8),mat('#cfcac0'),V(-6.5,.04,-.5)).castShadow=false;

const A=40*Math.PI/180,C=Math.cos(A),S=Math.sin(A),tan=S/C;
const wall=mat('#f5f1e8',.95),wood=mat('#a77b51'),dark=mat('#2b3234',.5),steel=mat('#dfe4e4',.35,{metalness:.5});
const gable=(half,h,len)=>{const s=new T.Shape();s.moveTo(-half,0);s.lineTo(half,0);s.lineTo(half,h);s.lineTo(0,h+half*tan-.14);s.lineTo(-half,h);return new T.ExtrudeGeometry(s,{depth:len,bevelEnabled:false})};
const main=solid(add(gable(3.5,3,10),wall,V(-5,0,0)));main.rotation.y=Math.PI/2;
solid(add(gable(2,3,4),wall,V(2.8,0,2.5)));
const tiles=(rx,ry)=>mat('#fff',.8,{map:tex(128,128,(g,w,h)=>{g.fillStyle='#8c4636';g.fillRect(0,0,w,h);for(let i=0;i<4;i++){const l=g.createLinearGradient(i*32,0,i*32+32,0);l.addColorStop(0,'#70362a');l.addColorStop(.45,'#a95b46');l.addColorStop(1,'#7c3d30');g.fillStyle=l;g.fillRect(i*32,0,31,h)}g.fillStyle='#48231cc0';for(let i=0;i<4;i++)g.fillRect(0,i*32,w,5)},rx,ry)});
// Dachflächen: o = Traufmitte, u = entlang der Traufe, v = hangaufwärts, n = Normale
const F={S:{o:V(0,3,3.5),v:V(0,S,-C),n:V(0,C,S)},N:{o:V(0,3,-3.5),v:V(0,S,C),n:V(0,C,-S)},E:{o:V(4.8,3,0),v:V(-C,S,0),n:V(S,C,0)},W:{o:V(.8,3,0),v:V(C,S,0),n:V(-S,C,0)}};
for(const f of Object.values(F)){f.u=f.v.clone().cross(f.n);f.q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(f.u,f.v,f.n))}
const put=(o,f,a,b,h)=>{o.position.copy(f.o).addScaledVector(f.u,a).addScaledVector(f.v,b).addScaledVector(f.n,h);o.quaternion.copy(f.q);return o};
const over=.45;
for(const k of ['S','N'])solid(put(add(box(10.8,3.5/C+over,.14),tiles(9,4.5)),F[k],0,(3.5/C-over)/2,-.07));
for(const k of ['E','W'])solid(put(add(box(5.4,2/C+over,.14),tiles(4.5,2.8)),F[k],(k==='E'?-1:1)*4.2,(2/C-over)/2,-.07));
add(box(10.9,.14,.3),mat('#6d3528'),V(0,3+3.5*tan+.02,0));add(box(.3,.14,5.4),mat('#6d3528'),V(2.8,3+2*tan+.02,4.2));
// Kamin
solid(add(box(.75,2.5,.75),mat('#a5695a'),V(.12,6.1,.85)));add(box(.95,.14,.95),dark,V(.12,7.4,.85));
// Gaube
solid(add(box(1.7,2,2.6),wall,V(-2.2,3.9,1.3)));
for(const s of [-1,1]){const r=solid(add(box(1.3,.1,2.9),tiles(1,2.4),V(-2.2+s*.5,5.22,1.35)));r.rotation.z=-s*.62}
// Fenster und Tür
const glass=new T.MeshStandardMaterial({color:'#33505c',roughness:.1,metalness:.5,emissive:'#ffc46b',emissiveIntensity:0});
const win=(w,h,x,y,z,r=0)=>{const g=new T.Group();add(box(w+.16,h+.16,.1),mat('#fff',.5),null,g);add(box(w,h,.12),glass,null,g);add(box(.06,h,.14),mat('#fff',.5),null,g);g.position.set(x,y,z);g.rotation.y=r;scene.add(g)};
win(1.1,.85,-2.2,4.3,2.6);win(1.7,1.4,-3.4,1.6,3.5);win(2.1,2.1,2.8,1.15,6.5);win(.9,.9,2.8,3.5,6.5);win(1.4,1.2,5,1.7,0,Math.PI/2);
add(box(1.05,2.2,.14),wood,V(-.6,1.1,3.52));
// Baum
const tree=new T.Group();scene.add(tree);tree.position.set(8.7,0,3.4);tree.scale.setScalar(1.25);
add(new T.CylinderGeometry(.16,.3,3.2,9),mat('#6b4d36'),V(0,1.6,0),tree);
[[0,4.4,0,1.7],[-.9,3.7,.5,1.15],[.9,3.8,-.3,1.25],[.2,5.7,.1,1.2],[.1,3.6,1,1]].forEach(([x,y,z,r],i)=>{let g=new T.IcosahedronGeometry(r,7);g.deleteAttribute('uv');g.deleteAttribute('normal');g=mergeVertices(g,1e-3);const p=g.attributes.position;
 for(let j=0;j<p.count;j++){const v=V(p.getX(j),p.getY(j),p.getZ(j)),k=1+.07*Math.sin(v.x*9+i)*Math.sin(v.y*8)*Math.sin(v.z*9+2)+.04*Math.sin(v.x*23+v.y*19);p.setXYZ(j,v.x*k,v.y*k,v.z*k)}g.computeVertexNormals();
 const m=add(g,mat(['#4f8038','#5f9344','#467433','#6ba04c','#568a3e'][i],1),V(x,y,z),tree);const s=new T.Mesh(new T.IcosahedronGeometry(r*.97,1));s.position.set(x,y,z);s.visible=false;tree.add(s);solid(s)});
for(const [x,z,s] of [[-20,-20,1.5],[14,-19,1.6],[22,-9,1.3],[-30,-9,1.3],[2,-27,1.8]]){const t=tree.clone();t.rotation.y=x;t.position.set(x,0,z);t.scale.setScalar(s);scene.add(t)}

/* ---------- Module ---------- */
const PW=1,PH=1.62,cell=tex(256,416,(g,w,h)=>{g.fillStyle='#0c1722';g.fillRect(0,0,w,h);for(let x=0;x<6;x++)for(let y=0;y<10;y++){const l=g.createLinearGradient(0,y*41,w,y*41+41);l.addColorStop(0,'#14273a');l.addColorStop(1,'#1c3550');g.fillStyle=l;g.fillRect(x*42+4,y*41+4,39,38);g.fillStyle='#ffffff18';for(let k=1;k<4;k++)g.fillRect(x*42+4+k*10,y*41+4,1,38)}});
const pv=mat('#fff',.18,{map:cell,metalness:.3}),frame=mat('#14181a',.4,{metalness:.6});
const spots=[['S',-4.45,1],['S',-3.4,1,1],['S',-.95,1],['S',.1,1],['S',-4.45,2.72],['S',-.95,2.72],['S',1.15,3.45],['S',2.2,3.45],['S',3.25,3.45],['S',4.3,3.45],
 ['W',4.05,1.3],['W',5.1,1.3],['W',6.15,1.3],['E',-4.05,1.3],['E',-5.1,1.3],['E',-6.15,1.3]];
spots[1]=['S',-3.4,1];spots.push(['S',1.15-2.1-1.05-2.45,-9]);spots.pop();
spots.splice(5,0,['S',-3.4,2.72]);
const mods=spots.map(([k,a,b],i)=>{const g=new T.Group();
 add(box(PW,PH,.045),frame,null,g);const f=add(new T.PlaneGeometry(PW-.05,PH-.05),pv,V(0,0,.024),g);f.castShadow=false;
 const tint=new T.Mesh(new T.PlaneGeometry(PW-.05,PH-.05),new T.MeshBasicMaterial({transparent:true,opacity:0,color:brand,depthWrite:false,toneMapped:false}));tint.position.z=.03;g.add(tint);
 put(g,F[k],a,b,.13);scene.add(g);
 const pts=[];for(const x of [-.38,0,.38])for(const y of [-.62,0,.62])pts.push(V(x,y,.06));
 g.updateMatrixWorld();return{i,k,a,b,g,tint,n:F[k].n,pts:pts.map(p=>p.applyMatrix4(g.matrixWorld)),y:0,day:0}});

/* ---------- Sonnenstand und String-Modell ---------- */
const LAT=50*Math.PI/180,DEC=10*Math.PI/180;
const sunDir=h=>{const H=(h-13.2)*15*Math.PI/180;return V(-Math.cos(DEC)*Math.sin(H),Math.sin(LAT)*Math.sin(DEC)+Math.cos(LAT)*Math.cos(DEC)*Math.cos(H),Math.sin(LAT)*Math.cos(DEC)*Math.cos(H)-Math.cos(LAT)*Math.sin(DEC))};
const ray=new T.Raycaster();scene.updateMatrixWorld(true);
const light=h=>{const s=sunDir(h),air=s.y<=0?0:Math.pow(.72,1/(s.y+.05))*1.28;return mods.map(m=>{if(!air)return 0;const c=m.n.dot(s);let lit=0;
 if(c>0)for(const p of m.pts){ray.set(p,s);if(!ray.intersectObjects(solids,false).length)lit++}
 return Math.min(1,air*(.14+.86*Math.max(0,c)*lit/m.pts.length))})};
// Ohne TS4: bester gemeinsamer Strom, schwächere Module werden über Bypass-Dioden umgangen.
const string=g=>{let best=0,at=0;[...g].sort((a,b)=>b-a).forEach((x,i)=>{if(x*(i+1)>best){best=x*(i+1);at=x}});return{sum:best,each:g.map(x=>x>=at?at:0)}};
const WP=.44;for(let h=6.5;h<20;h+=.5)light(h).forEach((g,i)=>mods[i].day+=g*WP*.5);
let withTs4=true,lastHour=-1,nowG=[];
const compute=h=>{nowG=light(h);show()};
const show=()=>{const s=string(nowG),on=nowG.reduce((a,b)=>a+b,0);mods.forEach((m,i)=>m.y=withTs4?nowG[i]:s.each[i]);
 $('#kw').textContent=de((withTs4?on:s.sum)*WP);const d=(on-s.sum)*WP;$('#diff').textContent=withTs4?`${de(d)} kW mehr als ohne TS4`:`${de(d)} kW bleiben liegen`};

/* ---------- TS4 am Modul ---------- */
const star=mods[2],home=star.g.position.clone(),homeQ=star.g.quaternion.clone();
const back=new T.Group();star.g.add(back);back.position.z=-.024;back.rotation.y=Math.PI;
add(new T.PlaneGeometry(PW-.06,PH-.06),mat('#eef1f0',.6),V(0,0,.003),back);
for(const x of [-1,1])add(box(.03,PH,.03),frame,V(x*(PW/2-.015),0,.012),back);for(const y of [-1,1])add(box(PW,.03,.03),frame,V(0,y*(PH/2-.015),.012),back);
add(new RoundedBoxGeometry(.12,.07,.022,3,.008),dark,V(0,.36,.015),back);
const photo=(src,o={})=>{const t=new T.TextureLoader().load(src);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.MeshStandardMaterial({map:t,roughness:.6,alphaTest:.5,...o})};
const ts=new T.Group();back.add(ts);ts.position.set(0,.67,.03);
const black=mat('#171b1c',.45);add(new RoundedBoxGeometry(.136,.108,.02,4,.009),black,V(0,-.016,0),ts);
const face=add(new T.PlaneGeometry(.1445,.15),new T.MeshBasicMaterial({map:photo(tsImg).map,alphaTest:.5,toneMapped:false}),V(0,0,.0112),ts);face.castShadow=false;
const cable=(pts,p,r=.004)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>V(...a))),60,r,8),mat('#0e1112',.6),null,p);
for(const s of [-1,1]){cable([[s*.03,.36,.02],[s*.1,.38,.035],[s*.07,.46,.04],[s*.02,.5,.05],[s*.018,.62,.03]],back);cable([[s*.045,.62,.03],[s*.06,.46,.045],[s*.16,.3,.04],[s*.3,.24,.03],[s*.47,.27,.02]],back);
 const c=add(new T.CylinderGeometry(.009,.009,.07,12),black,V(s*.25,.255,.034),back);c.rotation.z=Math.PI/2}

/* ---------- Wechselrichter und Batterie (Westwand) ---------- */
const WX=-5.02,white=mat('#f3f5f4',.35);
const facePlate=(src,w,h,pos,p,o)=>{const m=add(new T.PlaneGeometry(w,h),photo(src,o),pos,p);m.rotation.y=-Math.PI/2;m.castShadow=false;return m};
const inv=new T.Group();scene.add(inv);inv.position.set(WX-.11,1.95,-.85);
add(new RoundedBoxGeometry(.2,.5,.58,4,.045),white,null,inv);facePlate(invImg,.6,.518,V(-.102,0,0),inv);
add(new RoundedBoxGeometry(.19,.47,.54,4,.02),white,V(0,-.52,0),inv);facePlate(linkImg,.56,.485,V(-.097,-.52,0),inv);
// Maße aus dem Datenblatt: 510 x 365 mm, 138 mm je Modul, BMS 197 mm, Sockel 90 mm
const bats=new T.Group();scene.add(bats);const unit=new RoundedBoxGeometry(.365,.137,.51,4,.018),headG=new RoundedBoxGeometry(.365,.197,.51,4,.018),baseG=box(.36,.09,.505),bx=WX-.24,green=mat('#00573b',.5);
const headTex=new T.TextureLoader().load(batImg);headTex.colorSpace=T.SRGBColorSpace;headTex.anisotropy=8;headTex.repeat.set(.94,.165);headTex.offset.set(.03,.825);
const headM=new T.MeshStandardMaterial({map:headTex,roughness:.5,transparent:true});
const stack=n=>{bats.clear();const cols=n>9?2:1;let left=n;
 for(let c=0;c<cols;c++){const k=c?left:Math.ceil(n/cols);left-=k;const z=.1+c*.68;add(baseG,green,V(bx,.125,z),bats);
  for(let i=0;i<k;i++){const u=add(unit,white,V(bx,.24+i*.138,z),bats);u.userData={in:performance.now()+i*45,y:u.position.y}}
  const t=add(headG,white,V(bx,.269+k*.138,z),bats);t.userData={in:performance.now()+k*45,y:t.position.y};
  const f=add(new T.PlaneGeometry(.47,.18),headM,V(-.1835,0,0),t);f.rotation.y=-Math.PI/2;f.castShadow=false;
 }};
const KWH=[,,7.3,11,14.7,18.4,22.1,25.8,29.4,33.1,36.8,40.5,44.2,47.9],KW=[,,3.5,5.3,7.1,8.9,10.7,12.5,14.3,16.1,17.9,19.7,21.5,23.3];
const setBat=()=>{const n=+$('#bat').value;$('#kwh').textContent=de(KWH[n]);$('#mods').textContent=`${de(KW[n])} kW Nennleistung`;$('#batOut').textContent=n;stack(n)};
$('#bat').oninput=setBat;setBat();
// Energiefluss
const flows=[[[-4.45,4.2,2.4],[-5.45,3.1,2.3],[-5.1,2.75,1],[-5.06,2.6,-.6],[-5.12,2.15,-.85]],[[-5.1,1.3,-.75],[-5.1,.95,-.68],[-5.12,.55,-.5],[-5.24,.45,-.12]],[[-5.1,1.3,-.98],[-5.1,.98,-1.1],[-5.06,1.05,-1.6],[-5.06,1.45,-1.95]]].map((p,i)=>{const c=new T.CatmullRomCurve3(p.map(a=>V(...a)));const t=add(new T.TubeGeometry(c,60,.018,8),mat('#39413f',.6));
 const dots=Array.from({length:i?5:10},()=>{const d=new T.Mesh(new T.SphereGeometry(.032,14,14),new T.MeshBasicMaterial({color:brand,toneMapped:false}));scene.add(d);return d});return{c,dots,sp:.22/(c.getLength()/2)}});
add(new RoundedBoxGeometry(.1,.55,.4,3,.02),mat('#d5dad8',.5),V(-5.05,1.6,-2));

/* ---------- Kamerafahrt ---------- */
const views=[
 {p:V(-8,8.8,20.5),t:V(-.1,3,1),h:10},
 {p:V(-6.5,12.5,14.5),t:V(-.4,3.9,1.8),h:9.5},
 {p:V(-1.7,5.75,6.1),t:V(-.95,6.0,4.15),h:14},
 {p:V(-9.5,2.1,1.1),t:V(-5,1.25,-.1),h:16.2},
 {p:V(-11,7,25),t:V(0,2.2,1),h:21.3},
 {p:V(-9,10,15),t:V(-.5,3.6,1),h:11.5},
 {p:V(-4,14,20),t:V(0,3,1),h:12}];
const cases=[
 {n:'Kamin',t:'Der Kaminschatten bleibt eine Kleinigkeit',d:'Nur die Module im Schatten liefern gerade weniger. Alle anderen arbeiten mit voller Leistung weiter. Die Fläche rund um den Kamin wird damit nutzbar.',p:V(-4.2,9.4,8.5),a:V(.1,5.2,1),h:14.8},
 {n:'Gaube',t:'Auch kleine Restflächen zählen',d:'Neben und unter Gauben passen oft nur ein paar Module. Mit TS4 dürfen sie mit in den String, ohne den Rest auszubremsen.',p:V(-7.5,8.4,10),a:V(-2.6,4.2,2),h:11},
 {n:'Baum',t:'Der Baum darf stehen bleiben',d:'Sein Schatten wandert über den Tag. Jeder TS4 passt sich laufend an, Modul für Modul.',p:V(13,10.5,16),a:V(4.2,3.4,3),h:8.9},
 {n:'Mehrere Richtungen',t:'Ost, Süd und West gemeinsam',d:'Auf verwinkelten Dächern bekommt jede Fläche zu anderer Zeit Sonne. Die Optimierung am Modul gleicht die Unterschiede im String aus.',p:V(2.8,14,14),a:V(2.5,3.6,3),h:12.6},
 {n:'Anlage ist schon da',t:'Nachrüsten geht auch',d:'Der TS4 wird an den Modulrahmen geklemmt und passt auch an bestehende Anlagen. Ob Ihre dazu geeignet ist, prüfen wir vorab.',p:V(-7,10,11),a:V(-1,4,2),h:13}];
let cs=0;cases.forEach((c,i)=>{const b=document.createElement('button');b.textContent=c.n;b.onclick=()=>{cs=i;pick()};$('#chips').append(b)});
const pick=()=>{const c=cases[cs];[...$('#chips').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===cs));$('#aT').textContent=c.t;$('#aP').textContent=c.d;Object.assign(views[5],{p:c.p,t:c.a,h:c.h})};pick();

const secs=$$('section');secs.forEach(s=>{const a=document.createElement('a');a.href='#'+s.id;a.textContent=s.dataset.nav;$('#nav').append(a)});
const mid=s=>s.offsetTop+s.offsetHeight/2;
const where=()=>{const y=scrollY+innerHeight/2;if(y<=mid(secs[0]))return 0;for(let i=1;i<secs.length;i++){const a=mid(secs[i-1]),b=mid(secs[i]);if(y<b)return i-1+(y-a)/(b-a)}return secs.length-1};
const go=i=>{const s=secs[Math.max(0,Math.min(secs.length-1,i))];scrollTo({top:mid(s)-innerHeight/2,behavior:still?'auto':'smooth'})};
$$('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();go(secs.findIndex(s=>'#'+s.id===a.getAttribute('href')))});
let goal=-1,goalT;addEventListener('keydown',e=>{if(e.target.matches('input')||(e.key===' '&&e.target.matches('button,a')))return;const d={ArrowDown:1,ArrowRight:1,PageDown:1,' ':1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[e.key];if(!d)return;e.preventDefault();goal=Math.max(0,Math.min(secs.length-1,(goal<0?Math.round(where()):goal)+d));go(goal);clearTimeout(goalT);goalT=setTimeout(()=>goal=-1,900)});
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{rootMargin:'-28% 0px -28% 0px'});secs.forEach(s=>io.observe(s));
$('#hour').oninput=e=>{views[1].h=+e.target.value;const m=Math.round(e.target.value*60);$('#hourOut').textContent=`${m/60|0}:${String(m%60).padStart(2,'0')} Uhr`};
const mode=v=>{withTs4=v;$('#on').setAttribute('aria-pressed',v);$('#off').setAttribute('aria-pressed',!v);show()};$('#on').onclick=()=>mode(true);$('#off').onclick=()=>mode(false);

/* ---------- App ---------- */
$('#day').textContent=de(mods.reduce((a,m)=>a+m.day,0),0);
const top=Math.max(...mods.map(m=>m.day));let sel=-1;
mods.forEach(m=>{const b=document.createElement('button'),q=m.day/top,w=7.6,h=19;let x,y;
 if(m.k==='S'){x=6+(m.a+4.95)*8.6;y=m.b<1.5?34:m.b<3?12:8}else{const j=[4.05,5.1,6.15].indexOf(Math.abs(m.a));x=m.k==='W'?60:79;y=34+j*20}
 b.style.cssText=`left:${x}%;top:${y}%;width:${m.k==='S'?w:15}%;height:${m.k==='S'?h:16}%;background:color-mix(in srgb,var(--deep) ${Math.round(100-q*55)}%,var(--brand))`;
 b.setAttribute('aria-label',`Modul ${m.i+1}`);b.onclick=()=>{sel=m.i;$$('.map button').forEach(o=>o.classList.toggle('sel',o===b));$('#pick').textContent=`Modul ${m.i+1}, ${{S:'Süd',W:'West',E:'Ost'}[m.k]}: ${de(m.day)} kWh heute`};$('#map').append(b)});

/* ---------- Schleife ---------- */
const sky={day:['#79bfe2','#e6f2df'],low:['#e9b989','#f7e6cb'],night:['#0a2530','#2b5a60']};for(const k in sky)sky[k]=sky[k].map(c=>new T.Color(c));
const cp=views[0].p.clone().add(V(-7,5,9)),ct=views[0].t.clone();let hr=8.6,W,H,pos=0,vx=1e9;
const size=()=>{W=innerWidth;H=innerHeight;if(gl){gl.setPixelRatio(Math.min(devicePixelRatio,1.75));gl.setSize(W,H,false)}cam.aspect=W/H;
 vx=1e9;if(W<=900) cam.setViewOffset(W,H,0,H*.2,W,H);cam.fov=W>900?36:54;cam.updateProjectionMatrix()};addEventListener('resize',size);size();
// Inhalte an flache Notebook-Bildschirme anpassen
const fit=()=>$$('.copy,figure,.wrap').forEach(e=>{e.style.zoom=1;if(innerWidth>900)e.style.zoom=Math.min(1,(innerHeight-125)/e.offsetHeight)});addEventListener('resize',fit);fit();document.fonts.ready.then(fit);addEventListener('load',fit);
const mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),sat=x=>Math.max(0,Math.min(1,x)),near=(i,r=.6)=>ease(sat(1-Math.abs(pos-i)/r));
const c1=new T.Color(),c2=new T.Color(),bad=new T.Color('#e2553d'),outQ=new T.Quaternion(),tmp=new T.Color();let last=performance.now();
const frameFn=now=>{requestAnimationFrame(frameFn);if(document.hidden)return;const dt=Math.min(.05,(now-last)/1000);last=now;const t=now/1000,k=still?1:1-Math.exp(-dt*3.2);
 pos=where();const i=Math.min(views.length-2,pos|0),f=ease(sat((pos-i-.12)/.76)),a=views[i],b=views[i+1];
 const wob=still?0:1-near(2)*.85;const p=a.p.clone().lerp(b.p,f).add(V(Math.sin(t*.22)*.7*wob,Math.sin(t*.17)*.2*wob,0)),g=a.t.clone().lerp(b.t,f);
 cp.lerp(p,k);ct.lerp(g,k);cam.position.copy(cp);cam.lookAt(ct);
 hr=mix(hr,mix(a.h,b.h,f),still?1:1-Math.exp(-dt*4));if(Math.abs(hr-lastHour)>.04){lastHour=hr;compute(hr)}
 const s=sunDir(hr),day=sat((s.y+.02)/.3),night=sat((.06-s.y)/.16);
 sun.position.copy(s.y>0?s:V(-.4,.8,.5)).multiplyScalar(35);sun.color.set('#ffb469').lerp(tmp.set('#fff6e6'),day);sun.intensity=s.y>0?mix(.6,3.6,day)*(1-night):.35*night;
 if(s.y<=0)sun.color.set('#9dc4ff');hemi.intensity=mix(1.1,.25,night);scene.environmentIntensity=mix(.45,.1,night);document.documentElement.style.setProperty('--sc',mix(.72,.96,Math.max(near(2),near(3)*.6)));document.body.classList.toggle('end',pos>5.55);const ox=-W*.2*(1-near(4,.9));if(W>900&&Math.abs(ox-vx)>.5){vx=ox;cam.setViewOffset(W,H,ox,0,W,H)}glass.emissiveIntensity=night*2.4;
 c1.copy(sky.low[0]).lerp(sky.day[0],sat(day*1.3)).lerp(sky.night[0],night);c2.copy(sky.low[1]).lerp(sky.day[1],sat(day*1.3)).lerp(sky.night[1],night);scene.fog.color.copy(c2);
 document.documentElement.style.setProperty('--top','#'+c1.getHexString());document.documentElement.style.setProperty('--low','#'+c2.getHexString());document.body.classList.toggle('night',night>.5&&pos<5.6);
 const heat=Math.max(near(1),near(5)*.8);const best=Math.max(.05,...nowG);mods.forEach((m,j)=>{const o=m.tint.material,q=(pos>4.5?nowG[j]:m.y)/best;o.color.copy(bad).lerp(brand,sat(q*1.35-.25));o.opacity=heat*.72;if(near(4)>.1&&sel===j){o.color.copy(brand);o.opacity=near(4)*(.7+.3*Math.sin(t*5))}});
 const l=near(2,.75);star.g.position.copy(home).addScaledVector(F.S.n,l*1.9).add(V(0,l*.25,0));outQ.setFromEuler(new T.Euler(-.12+Math.sin(t*.6)*.03*wob,Math.PI-.3+Math.sin(t*.5)*.06,0));star.g.quaternion.copy(homeQ).slerp(outQ,l);ts.position.z=.03+near(2,.4)*.12;ts.scale.setScalar(1+near(2,.4)*1.7);
 const e=near(3,.7);flows.forEach(({c,dots,sp})=>dots.forEach((d,j)=>{const u=(j/dots.length+t*sp)%1;d.visible=e>.05;d.scale.setScalar(e*Math.min(1,Math.sin(u*Math.PI)*3));c.getPointAt(u,d.position)}));
 for(const u of bats.children)if(u.userData.in)u.position.y=u.userData.y+(1-ease(sat((now-u.userData.in)/300)))*.35;
 $$('#nav a').forEach((n,j)=>n.classList.toggle('on',j===Math.round(pos)));
 if(gl&&pos<6.45)gl.render(scene,cam)};
requestAnimationFrame(frameFn);
