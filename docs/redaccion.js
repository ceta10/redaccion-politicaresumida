/* Redacción en vivo · Política Resumida. HTML + SVG + JS, sin dependencias. */
(function(){
'use strict';
const NS='http://www.w3.org/2000/svg';
const $=id=>document.getElementById(id);
const svg=$('svg');
const TW=32,TH=16,OX=500,OY=240,H=150,N=14;
const P=(gx,gy,gz=0)=>[OX+(gx-gy)*TW,OY+(gx+gy)*TH-gz];
const pt=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
function el(tag,at,parent,txt){const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);if(txt!=null)e.textContent=txt;(parent||svg).appendChild(e);return e}
function poly(pts,fill,parent,extra){return el('polygon',Object.assign({points:pt(pts),fill},extra||{}),parent)}
function box(gx,gy,w,d,h,c,parent,z0=0){
  const g=el('g',{},parent);
  poly([P(gx,gy+d,z0),P(gx+w,gy+d,z0),P(gx+w,gy+d,z0+h),P(gx,gy+d,z0+h)],c.l,g);
  poly([P(gx+w,gy,z0),P(gx+w,gy+d,z0),P(gx+w,gy+d,z0+h),P(gx+w,gy,z0+h)],c.r,g);
  poly([P(gx,gy,z0+h),P(gx+w,gy,z0+h),P(gx+w,gy+d,z0+h),P(gx,gy+d,z0+h)],c.t,g);
  return g}
const WOOD={t:'#b9824a',l:'#8a5a30',r:'#704622'};
const DARK={t:'#46506a',l:'#2f3750',r:'#232a40'};
/* ---------- agentes ---------- */
const AG={
 TOM:{n:'Tom',rol:'Editor jefe',desk:[2.3,3.3,2.0,1.0],glass:true,c:'#0f2347',pal:{hair:'#4a2f1a',skin:'#f0c8a0',shirt:'#0f2347',arm:'#0a1a38',pants:'#2a2f3a',shoe:'#111'},opt:{}},
 A2:{n:'A2',rol:'América Latina',desk:[0.7,8.2,2.6,1.1],c:'#2e9e5b',pal:{hair:'#1a1a1a',skin:'#d9a77a',shirt:'#2e9e5b',arm:'#23804a',pants:'#2f3b52',shoe:'#111'},opt:{long:1}},
 A3:{n:'A3',rol:'Estados Unidos',desk:[9.4,1.1,2.6,1.1],c:'#2f6fc4',pal:{hair:'#5b3a1e',skin:'#f0c8a0',shirt:'#2f6fc4',arm:'#2558a0',pants:'#2a2f3a',shoe:'#111'},opt:{glasses:1}},
 A4:{n:'A4',rol:'España y Europa',desk:[0.7,11.6,2.6,1.1],c:'#e0a21b',pal:{hair:'#c9972e',skin:'#f4d2b0',shirt:'#e0a21b',arm:'#bd8613',pants:'#3a3550',shoe:'#111'},opt:{long:1}},
 A5:{n:'A5',rol:'Israel y Mundo',desk:[9.9,5.6,2.6,1.1],c:'#1f8a8a',pal:{hair:'#1b1b1b',skin:'#c99468',shirt:'#1f8a8a',arm:'#176b6b',pants:'#2a2f3a',shoe:'#111',beard:'#1b1b1b'},opt:{beard:1}},
 A6:{n:'A6',rol:'Editor adjunto',desk:[6.9,9.7,2.6,1.1],c:'#7b4fb8',pal:{hair:'#2b2b2b',skin:'#e6b894',shirt:'#7b4fb8',arm:'#613b96',pants:'#2f3b52',shoe:'#111'},opt:{glasses:1,long:1},red:1}
};
const ORDEN=['TOM','A2','A3','A4','A5','A6'];
for(const k of ORDEN){const a=AG[k],[gx,gy,w,d]=a.desk;
  a.seat=[gx+w/2-0.25,gy-0.45];
  a.end=[gx+w+0.55,a.seat[1]];
  a.spot=a.glass?[5.0,6.6]:[gx+w+0.55,gy+d+1.1];
  a.cartelAt=P(gx+w/2,gy+d,10);
}
AG.WEB={n:'Sitio',rol:'Portada y publicación',spot:[7.6,1.7],tv:true};
const HUB=[6.6,7.6];
/* ---------- sala ---------- */
svg.setAttribute('viewBox','0 70 1000 630');
const gFondo=el('rect',{x:0,y:0,width:1000,height:700,fill:'#0f2347'});
const gLayer=el('g',{});
// piso (parqué)
for(let i=0;i<N;i++)for(let j=0;j<N;j++){
  const c=((i+j)%2)?'#d8b68a':'#cfa97a';
  poly([P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)],c,gLayer,{stroke:'#b8935f','stroke-width':.6});
}
poly([P(0,N),P(N,N),P(N,N,-12),P(0,N,-12)],'#8a6a45',gLayer);
poly([P(N,0),P(N,N),P(N,N,-12),P(N,0,-12)],'#6e532f',gLayer);
// paredes
poly([P(0,0),P(N,0),P(N,0,H),P(0,0,H)],'#efe6d2',gLayer);
poly([P(0,0),P(0,N),P(0,N,H),P(0,0,H)],'#d9cfb8',gLayer);
poly([P(0,0,H),P(N,0,H),P(N,0,H-14),P(0,0,H-14)],'#0f2347',gLayer);
poly([P(0,0,H),P(0,N,H),P(0,N,H-14),P(0,0,H-14)],'#0b1a38',gLayer);
poly([P(0,0,H-14),P(N,0,H-14),P(N,0,H-18),P(0,0,H-18)],'#c8102e',gLayer);
poly([P(0,0,H-14),P(0,N,H-14),P(0,N,H-18),P(0,0,H-18)],'#9d0d24',gLayer);
poly([P(0,0),P(N,0),P(N,0,12),P(0,0,12)],'#0f2347',gLayer);
poly([P(0,0),P(0,N),P(0,N,12),P(0,0,12)],'#0b1a38',gLayer);
// cartel de la pared izquierda
(function(){const[x,y]=P(0,10.3,92);
 const g=el('g',{transform:`matrix(1,-0.5,0,1,${x},${y})`},gLayer);
 el('rect',{x:0,y:0,width:150,height:38,fill:'#0f2347',stroke:'#fff','stroke-width':2},g);
 el('rect',{x:6,y:5,width:138,height:2.5,fill:'#c8102e'},g);
 el('text',{x:75,y:21,'text-anchor':'middle','font-family':'Libre Franklin','font-weight':800,'font-size':14.5,fill:'#fff'},g,'POLÍTICA RESUMIDA');
 el('text',{x:75,y:33,'text-anchor':'middle','font-family':'Libre Franklin','font-weight':600,'font-size':9,fill:'#aebbd6','letter-spacing':2},g,'REDACCIÓN');})();
// pantalla en la pared derecha (el sitio)
const tvScreen=(function(){const x0=5.4,x1=9.4,z0=44,z1=118;
 poly([P(x0,0,z0),P(x1,0,z0),P(x1,0,z1),P(x0,0,z1)],'#1a1f2b',gLayer);
 const[x,y]=P(x0+.15,0,z0+6);
 const g=el('g',{transform:`matrix(1,0.5,0,1,${x},${y-(z1-z0-12)})`},gLayer);
 const w=(x1-x0-.3)*TW,h=z1-z0-12;
 const sc=el('rect',{x:0,y:0,width:w,height:h,fill:'#f4efe4'},g);
 el('rect',{x:0,y:0,width:w,height:16,fill:'#0f2347'},g);
 el('text',{x:6,y:12,'font-family':'Libre Franklin','font-weight':800,'font-size':10.5,fill:'#fff'},g,'Política Resumida');
 el('rect',{x:w-34,y:0,width:34,height:16,fill:'#c8102e'},g);
 el('rect',{x:8,y:24,width:w*.5,height:h*.42,fill:'#9fb4d6'},g);
 for(let i=0;i<4;i++)el('rect',{x:w*.5+16,y:26+i*13,width:w*.42-8,height:4,fill:'#0f2347'},g);
 for(let i=0;i<3;i++)el('rect',{x:8+i*(w/3-2),y:h*.42+34,width:w/3-10,height:20,fill:'#d4dbe9'},g);
 return sc})();
// reloj
(function(){const[x,y]=P(4.6,0,112);const g=el('g',{transform:`matrix(1,0.5,0,1,${x},${y})`},gLayer);
 el('circle',{cx:0,cy:0,r:14,fill:'#fff',stroke:'#0f2347','stroke-width':3},g);
 el('line',{x1:0,y1:0,x2:0,y2:-9,stroke:'#0f2347','stroke-width':2},g);el('line',{x1:0,y1:0,x2:7,y2:2,stroke:'#c8102e','stroke-width':2},g);})();
// alfombra
poly([P(4.4,6.9),P(9.3,6.9),P(9.3,9.5),P(4.4,9.5)],'#9d0d24',gLayer);
poly([P(4.7,7.15),P(9.0,7.15),P(9.0,9.25),P(4.7,9.25)],'#0f2347',gLayer);
poly([P(5.0,7.4),P(8.7,7.4),P(8.7,9.0),P(5.0,9.0)],'#c8102e',gLayer);
// biblioteca en pared izquierda
(function(){const g=el('g',{},gLayer);box(0.05,2.2,0.8,3.2,98,{t:'#7a5230',l:'#5e3d20',r:'#8a5f38'},g);
 const cols=['#c8102e','#0f2347','#e0a21b','#2e9e5b','#7b4fb8','#2f6fc4','#f4efe4'];
 for(let s=0;s<3;s++){const z=14+s*30;poly([P(.85,2.35,z),P(.85,5.25,z),P(.85,5.25,z+22),P(.85,2.35,z+22)],'#3f2a16',g);
  for(let b=0;b<9;b++){const a=2.4+b*.31,bz=z+2,bh=14+((b*7+s*3)%8);poly([P(.86,a,bz),P(.86,a+.22,bz),P(.86,a+.22,bz+bh),P(.86,a,bz+bh)],cols[(b+s*2)%cols.length],g)}}})();
// planta y dispensador (decoración)
function planta(gx,gy,s=1){const g=el('g',{},gLayer);box(gx,gy,.6*s,.6*s,12,{t:'#a5502e',l:'#8a3f20',r:'#6f3018'},g);
 const[x,y]=P(gx+.3*s,gy+.3*s,12);for(const[dx,dy,r,c] of [[0,-18,13,'#2e9e5b'],[-11,-8,10,'#23804a'],[11,-9,10,'#2e9e5b'],[0,-6,9,'#1f6f3f']])el('circle',{cx:x+dx*s,cy:y+dy*s,r:r*s,fill:c},g);}
planta(12.6,0.3);planta(0.2,0.3,1.0);planta(12.4,11.8);
(function(){const g=el('g',{},gLayer);box(12.0,3.9,.7,.7,34,{t:'#dfe7f5',l:'#b7c4dc',r:'#9aaac8'},g);box(12.05,3.95,.6,.6,22,{t:'#8dc4ff',l:'#6aaae8',r:'#4d90d4'},g,34);})();
/* ---------- muebles por agente ---------- */
const slots={},sillas={};
function dibujarAgente(k){
 const a=AG[k],[gx,gy,w,d]=a.desk;
 const g=el('g',{id:'ag-'+k},gLayer);
 if(a.glass){ // vidrio trasero
  const x0=1.6,y0=1.6,x1=5.9,y1=5.9,gh=84;
  poly([P(x0,y0),P(x1,y0),P(x1,y0,gh),P(x0,y0,gh)],'#cfe7f7',g,{opacity:.28});
  poly([P(x0,y0),P(x0,y1),P(x0,y1,gh),P(x0,y0,gh)],'#cfe7f7',g,{opacity:.28});
  poly([P(x0,y0),P(x1,y0),P(x1,y1),P(x0,y1)],'#efe9dc',g,{opacity:.55});
  box(x0,y0,x1-x0,.12,5,{t:'#e9f2fb',l:'#9db6cc',r:'#8aa4bb'},g);
 }
 // silla
 box(a.seat[0]-.3,a.seat[1]-.25,.6,.6,16,{t:'#222a3c',l:'#161b29',r:'#10141f'},g,0);
 slots[k]=el('g',{},g);
 // escritorio
 box(gx,gy,w,d,24,WOOD,g);
 box(gx+.15,gy+d-.02,.9,.03,18,{t:'#5b3a1e',l:'#4a2f18',r:'#4a2f18'},g,4); // cajón
 // monitor + teclado + papeles
 box(gx+w/2+.5,gy+.15,.12,.85,17,DARK,g,24);
 const f=P(gx+w/2+.62,gy+.2,26),f2=P(gx+w/2+.62,gy+.95,26),f3=P(gx+w/2+.62,gy+.95,38),f4=P(gx+w/2+.62,gy+.2,38);
 poly([f,f2,f3,f4],a.red?'#ffd6d6':'#7fb8ff',g);
 box(gx+w/2-.3,gy+.45,.5,.25,2,{t:'#cfd6e4',l:'#aab3c7',r:'#8f99b0'},g,24);
 box(gx+.25,gy+.2,.35,.28,1.5,{t:'#fff',l:'#ddd',r:'#ccc'},g,24);
 if(a.glass){ // vidrio frontal con puerta
  const x0=1.6,y1=5.9,x1=5.9,gh=84;
  poly([P(x0,y1),P(4.45,y1),P(4.45,y1,gh),P(x0,y1,gh)],'#cfe7f7',g,{opacity:.22});
  poly([P(5.45,y1),P(x1,y1),P(x1,y1,gh),P(5.45,y1,gh)],'#cfe7f7',g,{opacity:.22});
  poly([P(x1,1.6),P(x1,y1),P(x1,y1,gh),P(x1,1.6,gh)],'#cfe7f7',g,{opacity:.2});
  for(const[ax,ay]of[[x0,y1],[4.45,y1],[5.45,y1],[x1,y1],[x1,1.6]]) el('line',{x1:P(ax,ay)[0],y1:P(ax,ay)[1],x2:P(ax,ay,gh)[0],y2:P(ax,ay,gh)[1],stroke:'#e9f2fb','stroke-width':2.4},g);
  el('polyline',{points:pt([P(x0,y1,gh),P(x1,y1,gh),P(x1,1.6,gh)]),fill:'none',stroke:'#e9f2fb','stroke-width':2.4},g);
 }
 if(k==='A6'){ // pila de la cola + bandeja
  box(gx+.2,gy+.18,.5,.4,3,{t:'#cfd6e4',l:'#9aa3b8',r:'#848ea6'},g,24);
  a.pila=el('g',{},g);
 }
 return g}
const GRUPOS={};
for(const k of['TOM','A3','A2','A5','A4','A6'])GRUPOS[k]=dibujarAgente(k);
const walkers=el('g',{id:'walkers'});
const anillos={};
for(const k of[...ORDEN,'WEB']){const a=AG[k];const p=k==='WEB'?P(a.spot[0],a.spot[1]):P(a.spot[0],a.spot[1]);
 anillos[k]=el('ellipse',{cx:p[0],cy:p[1]+2,rx:26,ry:11,fill:'none',stroke:'#c8102e','stroke-width':3,display:'none',class:'anillo'},walkers);}
/* ---------- sprites pixel ---------- */
const PS=3.7;
function filas(opt,f){
 let r=[
 "...HHHHHH...","..HHHHHHHH..","..HSSSSSSH..",opt.glasses?"..HGEGGEGH..":"..HSESSESH..","..HSSSSSSH..","...SSSSSS...","....SSSS...."];
 if(opt.beard){r[4]="..HSDDDDSH..";r[5]="...SDDDDS...";}
 if(opt.long){for(const i of[4,5])r[i]=r[i].replace(/^\.\./,'.H').replace(/\.\.$/,'H.');r.push(".HTTTTTTTTH.")}
 else r.push("..TTTTTTTT..");
 r.push(".ATTTTTTTTA.",".ATTTTTTTTA.",".ATTTTTTTTA.",".SSTTTTTTSS.","..TTTTTTTT..");
 const piernas=[["..PPPPPPPP..","..PPP..PPP..","..PPP..PPP..","..PPP..PPP..","..BBB..BBB.."],
  ["..PPPPPPPP..","...PP..PPP..","...PP...PP..","..PPP...PPP.","..BBB...BBB."],
  ["..PPPPPPPP..","..PPP..PP...","..PP...PP...","..PPP.PPP...","..BBB.BBB..."]];
 return {top:r,legs:piernas[f]}}
function pixelG(rows,pal,parent){
 const g=el('g',{},parent),map={H:pal.hair,S:pal.skin,E:'#16233f',G:'#16233f',T:pal.shirt,A:pal.arm,P:pal.pants,B:pal.shoe,D:pal.beard||pal.hair};
 const por={};rows.forEach((row,y)=>{for(let x=0;x<row.length;x++){const c=row[x];if(c==='.')continue;(por[c]=por[c]||[]).push(`M${x*PS} ${y*PS}h${PS}v${PS}h-${PS}z`)}});
 for(const c in por)el('path',{d:por[c].join(''),fill:map[c]},g);
 return g}
function crearPersonaje(k){
 const a=AG[k];
 const raiz=el('g',{});
 const sent=el('g',{},raiz);const f0=filas(a.opt,0);
 const sb=el('g',{transform:`translate(${-6*PS},${-f0.top.length*PS})`},sent);pixelG(f0.top,a.pal,sb);
 const par=el('g',{},raiz);const frames=[];
 for(let f=0;f<3;f++){const ff=filas(a.opt,f);const g=el('g',{transform:`translate(${-6*PS},${-(ff.top.length+ff.legs.length)*PS})`,display:f?'none':null},par);pixelG(ff.top.concat(ff.legs),a.pal,g);frames.push(g)}
 // rombo verde
 const pl=el('g',{},raiz);const plum=el('g',{class:'plumb'},pl);
 el('polygon',{points:'0,-9 6,0 0,9 -6,0',fill:'#32d36b',stroke:'#127a3c','stroke-width':1.4},plum);
 el('polygon',{points:'0,-9 6,0 0,0',fill:'#8bf0ae'},plum);
 const carga=el('g',{display:'none'},raiz);
 return {k,raiz,sent,par,frames,pl,carga,pose:'sit',x:0,y:0,fr:0,hs:f0.top.length*PS,hw:(f0.top.length+f0.legs.length)*PS}}
const PJ={};
for(const k of ORDEN){PJ[k]=crearPersonaje(k)}
function carpeta(parent){const g=el('g',{},parent);g.setAttribute('class','carp');
 poly([[-8,-5],[8,-5],[8,6],[-8,6]],'#e9c46a',g,{stroke:'#8a6a1e','stroke-width':1.2});
 poly([[-8,-5],[-2,-5],[0,-8],[8,-8],[8,-5]],'#f2d98a',g,{stroke:'#8a6a1e','stroke-width':1.2});
 el('rect',{x:-5,y:-1,width:10,height:2,fill:'#fff'},g);return g}
const papel=carpeta(walkers);papel.setAttribute('display','none');
function colocar(p,x,y,pose){
 p.x=x;p.y=y;
 if(pose)p.pose=pose;
 const sit=p.pose==='sit';
 p.sent.setAttribute('display',sit?'':'none');p.par.setAttribute('display',sit?'none':'');
 p.raiz.setAttribute('transform',`translate(${x.toFixed(1)},${y.toFixed(1)})`);
 p.pl.setAttribute('transform',`translate(0,${sit?-(p.hs+10):-(p.hw+10)})`);
 }
function sentar(k){const p=PJ[k],a=AG[k];const s=P(a.seat[0],a.seat[1],24);
 slots[k].appendChild(p.raiz);p.sent.setAttribute('class','tipea');p.carga.setAttribute('display','none');colocar(p,s[0],s[1]+14,'sit');}
function pararse(k,x,y){const p=PJ[k];walkers.appendChild(p.raiz);p.sent.removeAttribute('class');colocar(p,x,y,'walk');}
function frame(p,f){p.frames.forEach((g,i)=>g.setAttribute('display',i===f?'':'none'));}
ORDEN.forEach(sentar);
/* ---------- carteles ---------- */
const etq=$('etiquetas');
const VBY=70,VBH=630;
function pos(x,y,div){div.style.left=(x/10)+'%';div.style.top=((y-VBY)/VBH*100)+'%'}
for(const k of ORDEN){const a=AG[k],div=document.createElement('div');div.className='cartel'+(k==='A6'?' a6':'');
 const p=P(a.desk[0]+a.desk[2]/2+.35,a.desk[1]+a.desk[3]+.05,6);
 div.innerHTML=(k==='TOM'?'Tom · Editor jefe':k==='A6'?'A6 · Editor adjunto':`${a.n} ${a.rol}`)+(k==='A6'?'<small id="colaN">Cola: –</small>':'');
 pos(p[0],p[1]+4,div);etq.appendChild(div);}
(function(){const p=P(7.4,0,28);const d=document.createElement('div');d.className='sala-tit';d.textContent='Sitio · Portada';pos(p[0],p[1],d);etq.appendChild(d);})();
function escalar(){$('sala').style.setProperty('--u',($('sala').clientWidth/100).toFixed(2)+'px')}
escalar();window.addEventListener('resize',escalar);if(window.ResizeObserver)new ResizeObserver(escalar).observe($('sala'));
/* ---------- datos ---------- */
const TIPOS={encargo:'Encargo',entrega:'Entrega',aprobacion:'Aprobada',devolucion:'Devolución',pedido:'Consulta',aviso:'Aviso',instruccion:'Indicación',subida:'Subida',republicacion:'Republicación'};
const LLEVA={entrega:1,aprobacion:1,devolucion:1,pedido:1,subida:1};
let datos=null,todas=[],cola=[],modo='todas',vel=2,pausa=false,horas='24';
const NOM={TOM:'Tom',A2:'A2',A3:'A3',A4:'A4',A5:'A5',A6:'A6',WEB:'Sitio'};
const COL={TOM:'#0f2347',A2:'#2e9e5b',A3:'#2f6fc4',A4:'#e0a21b',A5:'#1f8a8a',A6:'#7b4fb8',WEB:'#c8102e'};
const fmt=h=>`${+h.slice(8,10)}/${+h.slice(5,7)} ${h.slice(11,16)}`;
function pila(n){const a=AG.A6,[gx,gy]=a.desk;a.pila.innerHTML='';const m=Math.min(n,14);
 for(let i=0;i<m;i++)box(gx+.22+((i%2)?.03:0),gy+.2,.46,.36,2,{t:i%3?'#fff':'#f3e6b3',l:'#d5d9e3',r:'#b9bfce'},a.pila,27+i*2.2);
 const c=$('colaN');if(c)c.textContent='Cola: '+n;}
function renderPanel(){
 const c=datos.contadores[horas];
 const cards=[['Notas entregadas',c.entregadas,''],['En revisión con A6',datos.estado.a6_pendientes,'rev'],['Aprobadas por A6',c.aprobadas,''],['Subidas a la web',c.subidas,'']];
 $('cards').innerHTML=cards.map(x=>`<div class="card ${x[2]}"><b>${x[1]}</b><span>${x[0]}${x[2]?' · ahora':' · '+horas+' h'}</span></div>`).join('');
 const r=$('registro');
 if(!todas.length){r.innerHTML='<li class="vacio">Sin intercambios en las últimas 48 horas. Cada uno está en su escritorio.</li>';return}
 r.innerHTML=todas.map((e,i)=>({e,i})).reverse().map(({e,i})=>`<li data-i="${i}" id="r${i}"><div class="av" style="background:${COL[e.origen]}">${NOM[e.origen]==='Tom'?'T':NOM[e.origen]}</div><div><div class="l1"><span>${NOM[e.origen]} → ${NOM[e.destino]}</span><em>${fmt(e.hora)}</em></div><div class="l2"><span class="tag ${e.tipo}">${TIPOS[e.tipo]||e.tipo}</span>${e.resumen}</div></div></li>`).join('');
 $('periodo').textContent='· '+fmt(todas[0].hora)+' a '+fmt(todas[todas.length-1].hora)+' (hora de Buenos Aires)';}
function cargar(d){
 datos=d;todas=d.intercambios.slice();
 pila(d.estado.a6_pendientes);
 const g=new Date(d.generado),min=(Date.now()-g)/60000;
 $('actualizado').textContent='Actualizado '+fmt(d.generado)+' · hora de Buenos Aires';
 const viejo=min>150;$('punto').className='punto'+(viejo?' viejo':'');$('estadoTxt').textContent=viejo?('Datos de hace '+Math.round(min/60)+' h'):'En vivo';
 renderPanel();armarCola();}
function armarCola(){cola=modo==='ultimas'?todas.slice(-12):todas.slice();$('cuenta').textContent=cola.length?`1 / ${cola.length}`:'0 / 0';}
/* ---------- reproducción ---------- */
let esc=null,ci=-1,fase=0,tf=0,paso=0;const globo=document.createElement('div');globo.className='globo';$('globos').appendChild(globo);
const idleG={};
function planificar(e){
 const o=AG[e.origen],d=AG[e.destino];const s=P(o.seat[0],o.seat[1],24);
 const a=[[s[0],s[1]+14],P(o.end[0],o.end[1]),P(o.spot[0],o.spot[1]),P(HUB[0],HUB[1]),P(d.spot[0],d.spot[1])];
 return {e,ida:a,vuelta:a.slice().reverse(),lenIda:largo(a),talk:Math.min(7,Math.max(3.2,2.2+e.resumen.length*0.045))}}
function largo(a){let l=0;for(let i=1;i<a.length;i++)l+=Math.hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1]);return l}
function en(a,dist){let r=dist;for(let i=1;i<a.length;i++){const l=Math.hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1]);if(r<=l){const t=l?r/l:0;return [a[i-1][0]+(a[i][0]-a[i-1][0])*t,a[i-1][1]+(a[i][1]-a[i-1][1])*t]}r-=l}return a[a.length-1]}
const WALK=150;
function limpiarEscena(){if(!esc)return;sentar(esc.e.origen);papel.setAttribute('display','none');globo.classList.remove('on');for(const k in anillos)anillos[k].setAttribute('display','none');document.querySelectorAll('.registro li.act').forEach(x=>x.classList.remove('act'));}
function empezar(i){
 limpiarEscena();
 if(!cola.length){esc=null;ci=-1;return}
 ci=(i+cola.length)%cola.length;const e=cola[ci];esc=planificar(e);fase=0;tf=0;
 $('cuenta').textContent=`${ci+1} / ${cola.length}`;$('barra').style.width=((ci+1)/cola.length*100)+'%';
 const li=document.getElementById('r'+todas.indexOf(e));if(li){li.classList.add('act');const p=$('registro');if(getComputedStyle(p).overflowY==='auto'){p.scrollTo({top:Math.max(0,li.offsetTop-p.clientHeight/3),behavior:'smooth'})}}
 for(const k in idleG)idleG[k].remove();
 const o=AG[e.origen],s=P(o.seat[0],o.seat[1],24);
 anillos[e.destino].setAttribute('display','none');
}
function textoGlobo(e,x,y){
 globo.className='globo on';
 globo.innerHTML=`<span class="quien">${NOM[e.origen]} → ${NOM[e.destino]} · ${TIPOS[e.tipo]||e.tipo}</span>${e.resumen}`;
 const dk=AG[e.destino],dx=dk.seat?P(dk.seat[0],dk.seat[1])[0]:500;
 const sh=dx<500?70:-70; // se corre hacia el lado libre para no tapar al que recibe
 pos(Math.min(800,Math.max(200,x+sh)),Math.max(120,y-80),globo);
 const esc_=$('sala').clientWidth/1000,w=globo.offsetWidth,bx=Math.min(800,Math.max(200,x+sh));
 globo.style.setProperty('--t',Math.min(w-16,Math.max(16,w/2-(bx-x)*esc_))+'px')}
function paso1(dt){ // avanza la máquina de escenas
 if(!esc)return;const e=esc.e,P0=PJ[e.origen],dur=[.35,esc.lenIda/WALK,esc.talk,esc.lenIda/WALK,.35,.55];
 tf+=dt;while(fase<dur.length&&tf>=dur[fase]){tf-=dur[fase];fase++;entrarFase()}
 if(fase>=dur.length){empezar(ci+1);return}
 if(fase===0){}
 else if(fase===1){const d=tf*WALK,[x,y]=en(esc.ida,d);if(P0.pose!=='walk')pararse(e.origen,x,y);caminar(P0,x,y,tf);papel.setAttribute('transform',`translate(${x+17},${y-30}) scale(1.5)`)}
 else if(fase===2){const[x,y]=esc.ida[esc.ida.length-1];caminar(P0,x,y,0,true);
   if(LLEVA[e.tipo]&&tf<.7){const dk=AG[e.destino],t=Math.min(1,tf/.7);const dp=dk.tv?[x+60,y-70]:P(dk.desk[0]+dk.desk[2]/2,dk.desk[1]+.5,30);papel.setAttribute('transform',`translate(${(x+15)+(dp[0]-x-15)*t},${(y-26)+(dp[1]-y+26)*t-Math.sin(t*3.14)*18}) scale(1.5)`)}
   else papel.setAttribute('display','none');
   if(tf>.25&&!globo.classList.contains('on'))textoGlobo(e,x,y)}
 else if(fase===3){const d=tf*WALK,[x,y]=en(esc.vuelta,d);caminar(P0,x,y,tf);}
}
function entrarFase(){
 if(!esc)return;const e=esc.e,P0=PJ[e.origen];
 if(fase===1){const s=esc.ida[0];pararse(e.origen,s[0],s[1]);if(LLEVA[e.tipo]){papel.setAttribute('display','')}anillos[e.destino].setAttribute('display','none')}
 if(fase===2){anillos[e.destino].setAttribute('display','');}
 if(fase===3){globo.classList.remove('on');anillos[e.destino].setAttribute('display','none');papel.setAttribute('display','none')}
 if(fase===4){sentar(e.origen)}
}
function caminar(p,x,y,t,quieto){const f=quieto?0:1+(Math.floor(t*6)%2);frame(p,f);p.raiz.setAttribute('transform',`translate(${x.toFixed(1)},${(y+(quieto?0:Math.abs(Math.sin(t*10))*-2.2)).toFixed(1)})`);p.x=x;p.y=y}
/* idle: sin escenas, cada uno aparece trabajando */
let idleT=0,idleI=0;
function idle(dt){idleT+=dt;if(idleT<4.5&&globo.classList.contains('on'))return;if(idleT<4.5)return;idleT=0;
 const k=ORDEN[idleI++%ORDEN.length],a=AG[k],txt=datos&&datos.estado.trabajando[k];if(!txt)return;
 const s=P(a.seat[0],a.seat[1],24);globo.className='globo on idle';globo.innerHTML=`<span class="quien">${NOM[k]==='Tom'?'Tom · Editor jefe':a.n+' · '+a.rol}</span>${txt}`;pos(Math.min(800,Math.max(200,s[0])),Math.max(120,s[1]-70),globo)}
/* bucle */
let last=0;
function tick(ts){const dt=Math.min(.1,(ts-last)/1000||0);last=ts;
 if(!pausa){if(esc)paso1(dt*vel);else if(datos&&!cola.length)idle(dt)}
 requestAnimationFrame(tick)}
/* controles */
function pausar(v){pausa=v;const b=$('bPausa');b.innerHTML=(pausa?'▶ <span>Seguir</span>':'⏸ <span>Pausa</span>');b.setAttribute('aria-pressed',pausa)}
$('bPausa').onclick=()=>pausar(!pausa);
$('bSig').onclick=()=>{if(cola.length)empezar(ci+1);pausar(false)};
$('bRepetir').onclick=()=>{if(cola.length)empezar(ci<0?0:ci);pausar(false)};
$('bVel').onclick=()=>{vel=vel===1?2:vel===2?4:vel===4?.5:1;$('bVel').textContent=(vel===.5?'0,5':vel)+'×'};
$('bVel').textContent=vel+'×';
$('bModo').onclick=()=>{modo=modo==='todas'?'ultimas':'todas';$('bModo').querySelector('span').textContent=modo==='todas'?'Todas las escenas':'Últimas 12';const v=esc&&esc.e;armarCola();if(cola.length)empezar(Math.max(0,cola.indexOf(v)));pausar(false)};
document.querySelector('.seg').onclick=ev=>{const b=ev.target.closest('button');if(!b)return;horas=b.dataset.h;document.querySelectorAll('.seg button').forEach(x=>x.classList.toggle('on',x===b));renderPanel();if(esc){const li=document.getElementById('r'+todas.indexOf(esc.e));if(li)li.classList.add('act')}};
$('registro').onclick=ev=>{const li=ev.target.closest('li[data-i]');if(!li)return;const e=todas[+li.dataset.i];let i=cola.indexOf(e);if(i<0){modo='todas';armarCola();i=cola.indexOf(e)}empezar(i);pausar(false)};
/* reloj de Buenos Aires */
function reloj(){const f=new Intl.DateTimeFormat('es-AR',{timeZone:'America/Argentina/Buenos_Aires',weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}).format(new Date());$('fecha').textContent=f.charAt(0).toUpperCase()+f.slice(1)}
reloj();setInterval(reloj,20000);
/* carga de datos (se vuelve a pedir cada 10 minutos) */
function pedir(primera){fetch('datos.json?t='+Date.now(),{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(d=>{
 const vista=esc&&esc.e.id;const antes=datos&&datos.intercambios.map(x=>x.id).join();cargar(d);
 if(primera){document.body.dataset.listo='1';if(cola.length)empezar(0)}
 else if(antes!==d.intercambios.map(x=>x.id).join()&&vista){const i=cola.findIndex(x=>x.id===vista);ci=i<0?-1:i}
 }).catch(()=>{$('actualizado').textContent='No se pudo cargar datos.json';if(primera)document.body.dataset.listo='error'})}
pedir(true);setInterval(()=>pedir(false),600000);
requestAnimationFrame(tick);
/* ganchos de prueba (capturas) */
window.RS={avanzar(s){for(let t=0;t<s;t+=.05){paso1(.05)}},ir(i){empezar(i)},estado(){return {ci,fase,tf,n:cola.length,todas:todas.length}},pausar,cola:()=>cola,todas:()=>todas};
})();
