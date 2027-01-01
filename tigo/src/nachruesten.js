// Nachrüsten: Texte und Verläufe, gemeinsam für Webseite, PowerPoint und PDF.
// Die Kurven sind eine vereinfachte Darstellung, keine Messwerte.
const N=60,mk=f=>Array.from({length:N+1},(_,i)=>f(i/N));
export const NACHBAR=mk(t=>.92-.07*t);
const saw=t=>{const g=[[0,.34],[.34,.68],[.68,1.02]].find(([a,b])=>t>=a&&t<b),k=(t-g[0])/(g[1]-g[0]);return .92-.07*t-.3*Math.min(1,k/.93)**1.25*(k>.93?(1-k)/.07:1)};
export const FAELLE=[
 {k:'alt',c:'#ffc145',t:'Alterung',d:'Das Solarmodul lässt über Jahre schneller nach als seine Nachbarn.',n:'Mit dem Verlauf in der Hand können Sie die Leistungsgarantie prüfen lassen.',v:mk(t=>.92-.07*t-.34*t**1.5)},
 {k:'schmutz',c:'#5cc3f2',t:'Verschmutzung',d:'Die Leistung sinkt langsam und steigt nach Regen oder Reinigung wieder.',n:'Sie reinigen dann, wenn es sich lohnt.',v:mk(saw)},
 {k:'defekt',c:'#ff6f59',t:'Defekt',d:'Die Leistung bricht plötzlich ein und kommt nicht zurück.',n:'Sie tauschen gezielt ein Solarmodul statt lange zu suchen.',v:mk(t=>t<.58?.92-.07*t:.92-.07*t-.68*Math.min(1,(t-.58)/.04))}];
export const T={titel:'Gealtert, verschmutzt oder defekt?',lead:'Der Verlauf zeigt, ob ein Solarmodul hinter seinen Nachbarn zurückbleibt, und gibt einen Hinweis auf die Ursache.',
 bleibt:['Das bleibt','Solarmodule, Unterkonstruktion und meist auch der Wechselrichter'],dazu:['Das kommt dazu','Ein TS4 hinter jedem Solarmodul, dazu Access Point und Cloud Connect'],
 hinweis:'Vereinfachte Darstellung. Die genaue Ursache prüft Ihr Installateur vor Ort. Vor dem Nachrüsten prüft er auch, ob Solarmodule, Stecker und Wechselrichter passen.',
 haus:['Ihre Anlage läuft schon seit Jahren?','TS4 lässt sich an vielen bestehenden Anlagen nachrüsten, auch auf ganz einfachen Dächern ohne Schatten. Danach sehen Sie jedes Modul einzeln und nicht nur die Summe am Wechselrichter.','Anlage in Rückholz im Allgäu: seit 2017 mit TS4, später mit neuem Wechselrichter'],
 halle:['Auch ältere Anlagen lassen sich nachrüsten.','In der Summe am Wechselrichter fällt ein schwaches Solarmodul kaum auf. Mit TS4 sehen Sie es, auch auf einem Dach ganz ohne Schatten.','Gewerbedach mit Tigo Technik'],
 wert:['Der Gewinn wuchs mit dem Alter der Module.',[['3 %','in den ersten zwei Jahren'],['4,5 %','im Schnitt über siebeneinhalb Jahre']],'Zurückgeholter Strom („Reclaimed Energy“) laut Tigo-Projektbericht, 15 Solarmodule in Rückholz. Der erste Wert ist gerundet.'],
 kaffee:['Eine Kaffeerösterei in Australien nutzt TS4 seit fast zehn Jahren. Kleine Fehler wurden automatisch gemeldet und schnell behoben.','Quelle: Tigo-Projektbericht 2023, 30 kW in North Ryde']};
export const pfad=(v,w,h)=>v.map((y,i)=>(i?'L':'M')+(i/N*w).toFixed(1)+' '+((1-y)*h).toFixed(1)).join('');
export const flaeche=(v,w,h)=>pfad(NACHBAR,w,h)+v.map((_,i)=>{const j=N-i;return 'L'+(j/N*w).toFixed(1)+' '+((1-v[j])*h).toFixed(1)}).join('')+'Z';
