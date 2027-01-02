'use strict';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const RB=(()=>{let S=[];const ASF=['3','2','1','R'],fmt=(m,d=1)=>(m/1000).toFixed(d).replace('.',','),rk=p=>p>=1000?(Math.round(p/100)/10).toFixed(1).replace('.',','):(Math.max(10,Math.round(p/10)*10)/1000).toFixed(2).replace('.',',');
const INK='var(--road)',MUT='var(--alt)',ACC='var(--acc)';
const I={
tightE:`<path d="M18 22 V11 A6 6 0 0 0 6 11 V18 M2 14 L6 19 L10 14" fill="none" stroke="${ACC}" stroke-width="2.6"/>`,
tightD:`<path d="M6 22 V11 A6 6 0 0 1 18 11 V18 M14 14 L18 19 L22 14" fill="none" stroke="${ACC}" stroke-width="2.6"/>`,
salto:`<g fill="none" stroke="${INK}" stroke-width="2"><path d="M1 21 L10 14 V21 M15 21 H23"/><path d="M9 8 Q15 2 21 9 M21 9 l-1 -5 M21 9 l-5 -1" stroke="${ACC}"/></g>`,
topo:`<path d="M1 20 Q6 20 9 12 Q12 5 15 12 Q18 20 23 20" fill="none" stroke="${INK}" stroke-width="2.4"/>`,
obstaculo:`<g fill="none" stroke="${ACC}" stroke-width="2.4"><path d="M12 3 L22 21 H2 Z M12 9 V15 M12 17.5 V19"/></g>`,
wind:`<g stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"><line x1="12" y1="23" x2="12" y2="10"/><line x1="12" y1="10" x2="12" y2="1"/><line x1="12" y1="10" x2="20" y2="15"/><line x1="12" y1="10" x2="4" y2="15"/></g>`,
mast:`<g stroke="${INK}" stroke-width="2" fill="none"><path d="M7 23 L12 3 L17 23 M9 15 H15 M8 19 H16"/><path d="M5 5 Q3 3 5 1 M19 5 Q21 3 19 1" stroke-width="1.5"/></g>`,
tower:`<g stroke="${INK}" stroke-width="2" fill="none"><path d="M8 23 L10 9 H14 L16 23 M7 9 H17 L15 4 H9 Z"/></g>`,
peak:`<path d="M2 21 L10 6 L14 13 L16 10 L22 21 Z" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
viewpoint:`<g fill="none" stroke="${INK}" stroke-width="2"><path d="M2 12 Q12 3 22 12 Q12 21 2 12Z"/><circle cx="12" cy="12" r="3"/></g>`,
picnic_site:`<g stroke="${INK}" stroke-width="2" fill="none"><path d="M3 9 H21 M7 9 L4 20 M17 9 L20 20 M2 15 H22"/></g>`,
drinking_water:`<path d="M12 3 Q19 12 19 15 A7 7 0 0 1 5 15 Q5 12 12 3Z" fill="none" stroke="${INK}" stroke-width="2"/>`,
stream:`<path d="M2 9 q3 -3 6 0 t6 0 t6 0 M2 15 q3 -3 6 0 t6 0 t6 0" fill="none" stroke="${INK}" stroke-width="2"/>`,
bridge:`<g fill="none" stroke="${INK}" stroke-width="2"><path d="M3 5 Q7 8 7 12 Q7 16 3 19 M21 5 Q17 8 17 12 Q17 16 21 19"/><path d="M9 10 q1.5 -1.5 3 0 t3 0 M9 15 q1.5 -1.5 3 0 t3 0" stroke-width="1.5"/></g>`,
power:`<g stroke="${INK}" fill="none" stroke-width="2"><path d="M8 23 L12 3 L16 23 M6 8 H18 M7 13 H17"/><path d="M1 6 H23" stroke-dasharray="2 2" stroke-width="1.2"/></g>`,
gate:`<g stroke="${ACC}" stroke-width="2.5" fill="none"><line x1="3" y1="4" x2="3" y2="21"/><line x1="21" y1="4" x2="21" y2="21"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="3" y1="15" x2="21" y2="9"/></g>`,
place:`<g fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M2 21 V12 L7 7 L12 12 V21 Z M12 21 V14 L17 9 L22 14 V21 Z"/></g>`,
up:`<g><path d="M2 21 L22 21 L22 5 Z" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M6 16 L17 6 M17 6 h-5 M17 6 v5" stroke="${ACC}" stroke-width="2" fill="none"/></g>`,
down:`<g><path d="M2 5 L2 21 L22 21 Z" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M7 6 L18 16 M18 16 h-5 M18 16 v-5" stroke="${ACC}" stroke-width="2" fill="none"/></g>`,
stop:`<polygon points="8,2 16,2 22,8 22,16 16,22 8,22 2,16 2,8" fill="${ACC}"/><text x="12" y="15" font-size="7" font-weight="800" text-anchor="middle" fill="#fff" style="font-family:var(--f)">STOP</text>`,
};
const ico=(k)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]||''}</svg>`;
const SD={E:' E',D:' D','':''};
const short=n=>n.replace(/^Ribeira de /,'Rib. ').replace(/^Repetidor.*/,'Repetidor').replace(/^Posto de Vigia /,'Vigia ').replace(/\(.*\)/,'').trim();
const LEG=[[`<svg viewBox="0 0 30 30"><line x1="2" y1="15" x2="28" y2="15" stroke="${INK}" stroke-width="9"/><line x1="2" y1="15" x2="28" y2="15" stroke="var(--bg)" stroke-width="3"/></svg>`,'Alcatrão'],[`<svg viewBox="0 0 30 30"><line x1="2" y1="15" x2="28" y2="15" stroke="${INK}" stroke-width="5" stroke-dasharray="6 4"/></svg>`,'Terra / caminho'],[`<svg viewBox="0 0 30 30"><line x1="2" y1="15" x2="28" y2="15" stroke="var(--alt)" stroke-width="4"/></svg>`,'Caminho a não seguir'],[`<svg viewBox="0 0 30 30"><text x="15" y="23" font-size="22" font-weight="800" text-anchor="middle" fill="${ACC}" style="font-family:var(--ft)">!!</text></svg>`,'! atenção · !! cuidado · !!! perigo'],[`<svg viewBox="0 0 30 30"><rect x="2" y="7" width="26" height="16" fill="none" stroke="${INK}" stroke-width="2"/><text x="15" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="${INK}" style="font-family:var(--ft)">058</text></svg>`,'Cap (rumo à saída)'],[ico('wind'),'Aerogerador (E/D = lado)'],[ico('mast'),'Antena / repetidor'],[ico('tower'),'Torre / posto de vigia'],[ico('peak'),'Cume'],[ico('viewpoint'),'Miradouro'],[ico('place'),'Aldeia'],[ico('drinking_water'),'Fontanário'],[ico('picnic_site'),'Parque de merendas'],[ico('stream'),'Ribeiro a atravessar'],[ico('bridge'),'Ponte'],[ico('power'),'Linha de alta tensão'],[ico('gate'),'Cancela'],[ico('up'),'Subida forte (%)'],[ico('down'),'Descida forte (%)'],[ico('stop'),'STOP indicado no mapa neste sentido'],[ico('obstaculo'),'Atenção ao cruzamento ou entrada. Ver indicação'],['<b style="font:800 16px var(--ft)">ASF → T</b>','Alcatrão → terra'],['<b style="font:800 16px var(--ft)">0,20</b>','Parcial: distância desde a casa anterior (km)']];
const P=(r,L,off=0)=>{const a=r*Math.PI/180;return[50+L*Math.sin(a)+off*Math.cos(a),52-L*Math.cos(a)+off*Math.sin(a)]};
const road=(x1,y1,x2,y2,hw,alt)=>{if(alt)return ASF.includes(hw)?`<line x1="${x1}" y1="${y1}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${MUT}" stroke-width="10"/><line x1="${x1}" y1="${y1}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--tb,var(--bg))" stroke-width="4"/>`:`<line x1="${x1}" y1="${y1}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${MUT}" stroke-width="4"/>`;if(ASF.includes(hw))return `<line x1="${x1}" y1="${y1}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${INK}" stroke-width="10"/><line x1="${x1}" y1="${y1}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--tb,var(--bg))" stroke-width="4"/>`;return `<line x1="${x1}" y1="${y1}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${INK}" stroke-width="5" stroke-dasharray="7 4"/>`};
const arrowAt=(x,y,r)=>{const a=r*Math.PI/180,s=Math.sin(a),c=Math.cos(a);return `<polygon points="${(x+6*s).toFixed(1)},${(y-6*c).toFixed(1)} ${(x-8*s+7*c).toFixed(1)},${(y+8*c+7*s).toFixed(1)} ${(x-8*s-7*c).toFixed(1)},${(y+8*c-7*s).toFixed(1)}" fill="${INK}"/>`};
const glyph=(k,x,y,sz=22)=>`<g transform="translate(${(x-sz/2).toFixed(1)},${(y-sz/2).toFixed(1)}) scale(${sz/24})">${I[k]}</g>`;
const DRAW=['wind','mast','tower','stream','bridge','power','gate'];
function overlays(st,outR){let g='';st.ev.forEach(e=>{if(e.t!=='lm'||!DRAW.includes(e.k)||Math.abs(e.ds)>80)return;const r=e.ds>=0?outR:180,L=e.ds>=0?Math.min(34,16+e.ds*0.25):Math.min(36,14-e.ds*0.3);
 const sgn=e.side==='D'?1:-1;
 if(e.k==='wind'||e.k==='mast'||e.k==='tower'){const[x,y]=P(r,L,sgn*21*(r===180?-1:1));g+=glyph(e.k,Math.max(12,Math.min(88,x)),Math.max(12,Math.min(88,y)),22)}
 else if(e.k==='gate'){const[a1,b1]=P(r,L,-10),[a2,b2]=P(r,L,10);g+=`<line x1="${a1}" y1="${b1}" x2="${a2}" y2="${b2}" stroke="${ACC}" stroke-width="5"/>`}
 else if(e.k==='power'){const[a1,b1]=P(r,L,-60),[a2,b2]=P(r,L,60);g+=`<line x1="${a1}" y1="${b1}" x2="${a2}" y2="${b2}" stroke="${MUT}" stroke-width="1.6" stroke-dasharray="2 3"/>`}
 else if(e.k==='stream'||e.k==='bridge'){const[a1,b1]=P(r,L,-26),[a2,b2]=P(r,L,26);const rr=r*Math.PI/180;g+=`<path d="M${a1.toFixed(1)},${b1.toFixed(1)} L${a2.toFixed(1)},${b2.toFixed(1)}" stroke="${MUT}" stroke-width="2.5" stroke-dasharray="5 2" fill="none"/>`;if(e.k==='bridge'){[-1,1].forEach(q=>{const[c1,d1]=P(r,L+q*6,-9),[c2,d2]=P(r,L+q*6,9);g+=`<line x1="${c1}" y1="${d1}" x2="${c2}" y2="${d2}" stroke="${INK}" stroke-width="2"/>`})}}
});return g}
// Um livro anterior ou um cruzamento sem prova conserva o aviso de atenção.
const confirmado=(e,t)=>!e.conflito&&e.sinal===t&&Number.isSafeInteger(e.osm)&&e.osm>0;
const sinal=e=>confirmado(e,'stop')?'stop':'obstaculo';
const prioridade=e=>confirmado(e,'stop')?'STOP':confirmado(e,'give_way')?'Ceda passagem':
  e.mov==='entra'||e.n==='Entrada em estrada'?'Entrada em estrada':'Atravessar a estrada';
function tulip(st,k,prev){
 const aviso=st.ev.find(e=>e.t==='cross'&&confirmado(e,'stop'))||st.ev.find(e=>e.t==='cross');
 const marca=aviso?glyph(sinal(aviso),80,82,20):'';
 const inHw=st.inhw||(prev?prev.outhw:st.outhw);
 if(k===0) return `<svg viewBox="0 0 100 100"><polygon points="50,80 38,96 62,96" fill="${ACC}"/>${road(50,70,50,14,st.outhw)}${arrowAt(50,10,0)}${overlays(st,0)}${marca}</svg>`;
 if(k===S.length-1){let q='';for(let i=0;i<4;i++)for(let j=0;j<3;j++)if((i+j)%2==0)q+=`<rect x="${52+i*8}" y="${18+j*8}" width="8" height="8" fill="${INK}"/>`;return `<svg viewBox="0 0 100 100">${road(50,96,50,52,inHw)}<line x1="52" y1="56" x2="52" y2="14" stroke="${INK}" stroke-width="3"/><rect x="52" y="18" width="32" height="24" fill="none" stroke="${INK}" stroke-width="2"/>${q}${marca}</svg>`}
 const rot=st.ev.find(e=>e.t==='rot');
 if(rot){const vr=Math.abs(st.rel)>145?(rot.n===1&&st.rel>0?145:-145):st.rel,a=vr*Math.PI/180,x=r=>50+r*Math.sin(a),y=r=>50-r*Math.cos(a);return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="19" fill="none" stroke="${INK}" stroke-width="10"/><circle cx="50" cy="50" r="19" fill="none" stroke="var(--tb,var(--bg))" stroke-width="4"/>${road(50,97,50,72,'3')}${road(x(22),y(22),x(38),y(38),'3')}${arrowAt(x(42),y(42),vr)}<circle cx="50" cy="96" r="5" fill="${INK}"/><text x="50" y="57" font-size="20" font-weight="800" text-anchor="middle" fill="${ACC}" style="font-family:var(--ft)">${rot.n||''}</text>${marca}</svg>`}
 if(st.curve){const sh=st.shape,n=sh.length,a=sh[n-2],b=sh[n-1];const r=Math.atan2(b[0]-a[0],-(b[1]-a[1]))*180/Math.PI;const asf=ASF.includes(inHw);const pts=sh.map(p=>p.join(',')).join(' ');
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${asf?`<polyline points="${pts}" fill="none" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/><polyline points="${pts}" fill="none" stroke="var(--tb,var(--bg))" stroke-width="4" stroke-linejoin="round"/>`:`<polyline points="${pts}" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="7 4" stroke-linejoin="round"/>`}${arrowAt(b[0],b[1],r)}<circle cx="${sh[0][0]}" cy="${sh[0][1]}" r="5" fill="${INK}"/>${marca}</svg>`}
 if(aviso){// os ramos verdadeiros, com a estrada em que se entra; só sem eles se desenha uma transversal
  const dv=(a,b)=>Math.abs((a-b+540)%360-180),V=st.alts.length?st.alts.map(a=>[a[0],a[1]]):Math.abs(st.rel)<30?[[90,'3'],[270,'3']]:[[st.rel+180,'3']],p=(r,l)=>P(r,l),lv=[78,22].find(x=>![...V.map(v=>v[0]),st.rel].some(r=>dv(r,x>50?135:225)<38))||78;
  let q='';V.forEach(([r,h])=>{if(dv(r,180)<12)return;const[x,y]=p(r,36);q+=ASF.includes(h)?`<line x1="50" y1="52" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${INK}" stroke-width="12"/><line x1="50" y1="52" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--tb,var(--bg))" stroke-width="7"/>`:road(50,52,x,y,h,1)});
  const[x2,y2]=p(st.rel,34);return `<svg viewBox="0 0 100 100" aria-hidden="true">${q}${road(50,96,50,52,inHw)}${road(50,52,x2,y2,st.outhw)}${arrowAt(...p(st.rel,39),st.rel)}<circle cx="50" cy="96" r="5" fill="${INK}"/>${glyph(sinal(aviso),lv,82,20)}</svg>`}
 let g='';
 st.alts.forEach(a=>{const[x,y]=P(a[0],34);g+=road(50,52,x,y,a[1],1)});
 g+=road(50,96,50,52,inHw);
 const[x,y]=P(st.rel,36);g+=road(50,52,x,y,st.ref?inHw:st.outhw)+arrowAt(...P(st.rel,40),st.rel);
 g+=`<circle cx="50" cy="96" r="5" fill="${INK}"/>`+overlays(st,st.rel);
 return `<svg viewBox="0 0 100 100" aria-hidden="true">${g}</svg>`;
}
function info(st){const out=[];const off=e=>Math.abs(e.ds)>80?` <small style="font-weight:600;color:var(--mut)">${e.ds>0?'+':'−'}${(Math.round(Math.abs(e.ds)/50)*50/1000).toFixed(2).replace('.',',')}</small>`:'';
 if(st.road&&!st.ev.some(e=>e.t==='cross'&&e.n===st.road))out.push(`<span class="rd">${esc(st.road)}</span>`);
 st.ev.forEach(e=>{
  if(e.t==='rot')out.push(`<span class="w">${e.n?`Rotunda, ${e.n}.ª saída`:'Sai da rotunda'}</span>`);
  else if(e.t==='tight')out.push(`<span class="w">${ico('tight'+e.dir)}Muito fechada ${e.dir}</span>`);
  else if(e.t==='salto'||e.t==='topo'||e.t==='obstaculo')out.push(`<span ${e.t==='topo'?'':'class="w"'}>${ico(e.t)}${{salto:'Salto',topo:'Topo',obstaculo:'Obstáculo'}[e.t]}${e.n?' '+esc(e.n):''}${off(e)}</span>`);
  else if(e.t==='cross'){
   const via=e.n&&!['Entrada em estrada','Estrada'].includes(e.n)?' · '+esc(e.n):'';
   out.push(`<span class="w">${ico(sinal(e))}${prioridade(e)}${via}</span>`)}
  else if(e.t==='slope')out.push(`<span>${ico(e.dir)}${e.p} %</span>`);
  else if(e.t==='surf')out.push(`<span>${esc(e.v)}</span>`);
  else if(e.t==='place')out.push(`<span>${ico('place')}${esc(e.n)}</span>`);
  else if(e.t==='lm'){const lab=e.k==='wind'?(e.n||''):e.k==='power'?'':e.k==='gate'?'':short(e.n||'');out.push(`<span>${ico(e.k)}${esc(lab)}${e.k!=='power'&&e.k!=='stream'&&e.k!=='bridge'?SD[e.side]:''}${off(e)}</span>`)}
 });return out.join('')}

LEG.splice(4,0,[ico('tightE'),'Curva muito fechada (E/D)'],[ico('salto'),'Salto'],[ico('topo'),'Topo']);
const casa=(st,k)=>`<div class="box" data-k="${k}"><div class="k"><span class="no">${k+1}</span><span class="km">${fmt(st.s)}</span><span class="p">${k?rk(st.s-S[k-1].s):'0,00'}</span></div><div class="t">${tulip(st,k,S[k-1])}</div><div class="i"><span class="cap">${String(Math.round(st.cap)%360).padStart(3,'0')}</span>${st.lvl?`<div class="dz">${'!'.repeat(st.lvl)}</div>`:''}<div class="ic">${info(st)}${st.conf?'<span class="cf">Segue pela mesma estrada</span>':''}</div></div></div>`;
return{casas:L=>{S=L;return L.map(casa)},LEG,fmt}})();
/* Fechos da caixa do telemóvel, iguais no PC e no telemóvel. O segredo (32 bytes) só anda no código QR.
   Cada ficheiro: compactado (gzip) e fechado com AES-GCM; o nome do ficheiro faz parte do fecho, para ninguém os poder trocar entre si. */
const FC=(()=>{const T=new TextEncoder(),de64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
 const junto=(p,b)=>{const a=T.encode(p),r=new Uint8Array(a.length+b.length);r.set(a);r.set(b,a.length);return r},sha=b=>crypto.subtle.digest('SHA-256',b),passa=async(b,f)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(f)).arrayBuffer());
 return{sha:async t=>hex(await sha(T.encode(t))),
  chaves:async s=>{const b=de64(s);if(b.length!==32)throw Error('código inválido');const[c,h,k]=await Promise.all(['caixa','chave','cifra'].map(x=>sha(junto(`conotes-${x}-1`,b))));return{caixa:hex(c),chave:hex(h),k:await crypto.subtle.importKey('raw',k,'AES-GCM',false,['encrypt','decrypt'])}},
  fecha:async(C,nome,o)=>{const iv=crypto.getRandomValues(new Uint8Array(12)),z=await passa(T.encode(JSON.stringify(o)),new CompressionStream('gzip')),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:T.encode(nome)},C.k,z)),r=new Uint8Array(12+c.length);r.set(iv);r.set(c,12);return r},
  abre:async(C,nome,b)=>{b=new Uint8Array(b);const z=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12),additionalData:T.encode(nome)},C.k,b.slice(12));return JSON.parse(new TextDecoder().decode(await passa(new Uint8Array(z),new DecompressionStream('gzip'))))}}})();

/* CoNotes 3 · 26. Guia.cria(etapas) recebe ligações da 1.9.5 com livro.steps,
 * especiais, ou uma rota em modo roadbook. GPS em graus, m, m/s e ms.
 * Guia.plano(etapa) permite conferir as decisões antes de arrancar. */
(function (raiz, fabrica) {
  'use strict';
  const api = fabrica();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else raiz.Guia = api;
})(globalThis, function () {
  'use strict';
  const finito = Number.isFinite, norma = Math.hypot;
  const rad = Math.PI / 180, metro = 6371000 * rad, celula = 65;
  const limita = (x, a, b) => Math.min(b, Math.max(a, x));
  const valida = (a,b) => finito(a) && finito(b) && Math.abs(a)<90 && Math.abs(b)<=180;
  const ponto = p => Array.isArray(p) ? p : [p.lat, p.lon];

  function arco(a, b) {
    const h = Math.sin((b[0]-a[0])*rad/2)**2 +
      Math.cos(a[0]*rad)*Math.cos(b[0]*rad)*Math.sin((b[1]-a[1])*rad/2)**2;
    return 12742000*Math.asin(Math.min(1,Math.sqrt(h)));
  }

  // Distâncias como no 08. Projecção local apenas para procurar o segmento.
  // O índice é por passagem, não por coordenada. Um nó pode aparecer várias vezes.
  function geometria(e) {
    if (!Array.isArray(e.pontos)) throw new TypeError('Falta o traçado completo.');
    const pontos = e.pontos.map(ponto);
    if (pontos.length < 2 || pontos.some(p => !valida(p[0],p[1]))) {
      throw new TypeError('Percurso sem geometria válida.');
    }
    const [lat,lon] = pontos[0], k = metro*Math.cos(lat*rad);
    const xy = (a,b) => ({x:(b-lon)*k, y:(a-lat)*metro});
    const grelha = new Map(), trocos = [];
    let soma=0;
    for (let i=1; i<pontos.length; i++) {
      const p=pontos[i-1], q=pontos[i], a=xy(...p), b=xy(...q);
      const dx=b.x-a.x, dy=b.y-a.y, d=norma(dx,dy), metros=e.completo ?
        norma((q[1]-p[1])*111320*Math.cos(lat*rad),(q[0]-p[0])*110540) : arco(p,q);
      if (d<0.0001) continue;
      const seg={a, ux:dx/d, uy:dy/d, d, s:soma, metros, p,q};
      soma+=metros;
      trocos.push(seg);
      const n=Math.ceil(d/(celula/2));
      for (let j=0; j<=n; j++) {
        const chave=Math.floor((a.x+j*dx/n)/celula)+','+Math.floor((a.y+j*dy/n)/celula);
        if (!grelha.has(chave)) grelha.set(chave,new Set());
        grelha.get(chave).add(seg);
      }
    }
    if (!soma) throw new RangeError('Percurso nulo.');
    const escala=e.comprimento_m/soma;
    for (const z of trocos) { z.s*=escala; z.metros*=escala; }

    function procura(pos, raio, ref, anterior) {
      const x=Math.floor(pos.x/celula), y=Math.floor(pos.y/celula);
      const perto = new Set(), lista=[];
      for(let i=x-1;i<=x+1;i++) for(let j=y-1;j<=y+1;j++) {
        const c=grelha.get(i+','+j);
        if (c) for (const z of c) perto.add(z);
      }
      const dx=anterior ? pos.x-anterior.x : 0, dy=anterior ? pos.y-anterior.y : 0;
      const passo=norma(dx,dy), temRumo=passo>Math.max(6,1.4*pos.acc);
      for (const z of perto) {
        const u=pos.x-z.a.x, v=pos.y-z.a.y;
        const proj=limita(u*z.ux+v*z.uy,0,z.d);
        const lateral=norma(u-z.ux*proj,v-z.uy*proj);
        if (lateral>raio) continue;
        const f=proj/z.d, s=z.s+z.metros*f;
        if (ref && (s<ref.min || s>ref.max)) continue;
        const cos=temRumo ? (dx*z.ux+dy*z.uy)/passo : 1;
        const custo=lateral+(1-cos)*5+(ref ? Math.abs(s-ref.prev)*ref.peso : 0);
        lista.push({s,lateral,custo,cos,lat:z.p[0]+f*(z.q[0]-z.p[0]),
                    lon:z.p[1]+f*(z.q[1]-z.p[1])});
      }
      lista.sort((a,b)=>a.custo-b.custo || a.s-b.s);
      const m=lista[0];
      if (!m) return null;
      const ambiguo=lista.some(v=>Math.abs(v.s-m.s)>42 && v.custo-m.custo<Math.max(2,pos.acc*.65));
      return {...m, ambiguo};
    }
    return {xy,procura};
  }

  // Os ângulos das alternativas vêm em [0,360[. A diferença é circular.
  const delta = x => ((x+180)%360+360)%360-180;
  const asfalto = tipo => ['1','2','3','R'].includes(tipo);
  const principal = tipo => ['1','2','3'].includes(tipo);
  const terra = tipo => ['T','U','S'].includes(tipo);
  const lado = a => a < 0 ? 'à esquerda' : 'à direita';
  const normaliza = s => String(s || '').trim().toLowerCase().replace(/\s+/gu,' ');
  const ordinais = 'zero primeira segunda terceira quarta quinta sexta sétima oitava nona décima'.split(' ');

  function avalia(c, anterior, indice, total, completo) {
    const rel = delta(c.rel || 0), a = Math.abs(rel), ev = c.ev || [];
    const entrada = c.inhw || anterior?.outhw;
    const sai = c.outhw, via = normaliza(c.outname || c.road);
    const vem = normaliza(c.inname || anterior?.outname || anterior?.road);
    const codigos = s => s.split('/').map(x=>x.replace(/\s/g,'')).filter(Boolean);
    const mesma = !!(via && vem && codigos(via).some(x=>codigos(vem).includes(x)));
    const mudou = via && vem && !mesma;
    const classe = entrada && sai && asfalto(entrada) !== asfalto(sai);
    const alts = (c.alts || []).filter(t => finito(t[0]) && !['F','P'].includes(t[1]) &&
      !(mesma && a<35 && c.so_entra?.includes(delta(t[0]))))
      .map(t => ({rel:delta(t[0]),classe:t[1],via:normaliza(t[2]),dif:Math.abs(delta(t[0]-rel))}))
      .sort((u,v)=>u.dif-v.dif);
    const alt = alts[0];
    const rot = ev.find(e => e.t === 'rot');
    const cross = ev.find(e => e.t === 'cross');
    const nova = (terra(entrada) && asfalto(sai) && (!['S','U'].includes(entrada) || cross || alts.length)) ||
      (principal(sai) && !principal(entrada) && cross && a>=20);
    const temSaida = alts.length && !c.ref && !c.curve;
    const base = {casa:indice+1,s:c.s,p:c.p ? [...c.p] : null,rel,rua:c.outname || c.road || '',
      alternativa:alt?.rel ?? null, separacao:alt?.dif ?? null, parecida:!!alt && alt.dif<=45};
    function decide(texto, motivo) {return {...base,texto,motivo};}
    if (rot) {
      if (rot.n==='') return decide('sai da rotunda','rotunda');
      if (!Number.isInteger(rot.n) || rot.n<1) throw new RangeError('Rotunda sem número de saída.');
      return decide('rotunda, '+(ordinais[rot.n] || rot.n+'.ª')+' saída','rotunda');
    }
    if (!indice || c.s===total) return decide('', 'extremo');
    if (a>=145 && temSaida) return decide((nova?'entra na estrada, ':'')+lado(rel)+' muito fechada','viragem muito fechada');
    if (nova && !mesma) return decide('entra na estrada'+(a>=20 ? ', '+lado(rel) : ''),'entrada');
    if (!temSaida) {
      if (cross && a>=35 && mudou) return decide(lado(rel),'mudança de estrada');
      return decide('', c.ref ? 'referência' : 'sem ramal viável');
    }
    // A presença de um nome novo ou de uma pequena inflexão não basta.
    // Há escolha se o ramal rival se parecer com a continuação da via.
    const bifurca = alts.filter(b=>b.dif<=30 && Math.abs(b.rel)<=55 && !(via && via===b.via) &&
      (completo || !asfalto(sai) || asfalto(b.classe) || b.classe==='U'));
    const frente = alts.some(b=>Math.abs(b.rel)<=Math.min(a+20,55));
    const segueVia = vem && alts.some(b=>b.via===vem && b.via!==via && Math.abs(b.rel)<=55);
    if (bifurca.length && !mesma && a>=10 && a<=55 && bifurca.every(b=>rel*b.rel>0)) {
      const esq=bifurca.some(b=>b.rel<rel), dir=bifurca.some(b=>b.rel>rel);
      return decide(esq && dir ? 'ao meio' : (esq ? 'pela direita' : 'pela esquerda'),'ramais do mesmo lado');
    }
    if (a>=20 && (mudou || classe || segueVia))
      return decide(lado(rel), 'mudança de estrada');
    if (a>=35 && (!mesma || frente) && (frente || a>=55 || classe))
      return decide(lado(rel), 'viragem no cruzamento');
    if (a>=15 && frente && (!mesma && (mudou || classe) || segueVia || bifurca.length))
      return decide(lado(rel),'ramal concorrente');
    if (bifurca.length && !mesma && (completo || segueVia || mudou || a>=10)) {
      const esq=bifurca.some(b=>b.rel<rel), dir=bifurca.some(b=>b.rel>rel);
      return decide(esq && dir ? 'ao meio' : (esq ? 'pela direita' : 'pela esquerda'),'bifurcação');
    }
    // A mesma estrada vira e em frente sai outro braço: quem não ouvir nada segue a direito (auditoria, 01/01/2027).
    // Abaixo de 20° só quando a casa do PC existe por ser mesmo uma escolha.
    const aDireito=alts.some(b=>!c.so_entra?.includes(b.rel) && Math.abs(b.rel)<=12 && b.dif>=15);
    if (mesma && !c.conf && a>=20 && aDireito)
      return decide(lado(rel),'a estrada vira e há um ramo em frente');
    if (a<15 && segueVia && mudou) return decide('em frente','a estrada sai da rota');
    // Um Y pode manter o nome nos dois braços. Descontar os que só entram.
    const livres=alts.filter(b=>!c.so_entra?.includes(b.rel)), outro=livres[0];
    if (mesma && !c.conf && a>=10 && a<35 && livres.length===1 && outro.via===via &&
        rel*outro.rel<0 && Math.abs(outro.rel)<=a+20)
      return decide(rel>0?'pela direita':'pela esquerda','ramais homónimos');
    return decide('', mesma ? 'continua na mesma via' : 'seguimento natural');
  }

  function perigo(e) {
    const t=normaliza(e.t);
    if (t==='salto' || t==='topo') return t;
    if (t==='cross' || t==='stop' || (t==='lm' && e.k==='stop')) {
      if (!e.conflito && Number.isSafeInteger(e.osm) && e.osm>0) {
        if (e.sinal==='stop') return 'STOP';
        if (e.sinal==='give_way') return 'ceda passagem';
      }
      return e.mov==='entra' || e.n==='Entrada em estrada' ? 'entra na estrada' : 'atravessa a estrada';
    }
    if (t==='tight' || t==='muito fechada') {
      return (e.dir==='E'?'esquerda ':e.dir==='D'?'direita ':'')+'muito fechada';
    }
    if (t==='obstaculo') return 'obstáculo';
    return '';
  }

  function plano(etapa) {
    const livro = etapa.livro || etapa;
    const steps = livro.steps;
    if (!Array.isArray(steps) || steps.length<2) throw new TypeError('Faltam as casas do roadbook.');
    const total = etapa.m ?? livro.sum?.tot ?? steps.at(-1).s;
    const completo = etapa.tipo==='roadbook' || etapa.modo==='roadbook' || etapa===livro;
    if (!finito(total) || total<=0 || steps[0].s!==0 || steps.at(-1).s!==total ||
        steps.some((c,j)=>!finito(c.s) || (j && c.s<steps[j-1].s) || !finito(c.rel ?? 0)))
      throw new RangeError('Verificar a ordem e as distâncias do livro.');
    const casas=steps.map((c,j)=>avalia(c,steps[j-1],j,total,completo));
    const avisos=[];
    function anexa(e,casa,s) {
      const texto=perigo(e);
      if (!texto) return;
      if (!finito(s) || s<0 || s>total) throw new RangeError('Perigo fora da rota.');
      if (!avisos.some(a=>a.s===s && a.texto===texto)) avisos.push({s,casa,texto});
    }
    steps.forEach((c,j)=>{
      for (const e of [...(c.ev||[]), ...(c.perigos||[])]) {
        if (!completo && e.t!=='cross') continue;
        const ds=e.t==='cross' && finito(e.ds_sinal) ? e.ds_sinal : (e.ds||0);
        // Incorporação na via que só tem um braço a chegar à junção.
        const entra=e.t==='cross' && e.mov==='atravessa' && !e.sinal && !e.conflito &&
          (e.s ?? c.s+ds)===c.s && e.n && e.n===c.outname && c.alts?.length===1 &&
          c.alts[0][2]===e.n && c.so_entra?.includes(delta(c.alts[0][0]));
        anexa(entra ? {...e,mov:'entra'} : e,j+1,e.s ?? c.s+ds);
      }
    });
    if (completo) {
      for (const e of (etapa.perigos || livro.perigos || [])) {
        const c = casas.reduce((a,b)=>Math.abs(a.s-e.s)<=Math.abs(b.s-e.s)?a:b);
        anexa(e,c.casa,e.s);
      }
    }
    // Os perigos pertencem à posição s+ds, não necessariamente ao centro da
    // casa. Quando ficam a 15 m ou menos, usar a primeira posição como prazo.
    const chamadas=[];
    for (const c of casas) {
      const deste = avisos.filter(q=>q.casa===c.casa).sort((a,b)=>a.s-b.s);
      const junto = deste.filter(q=>Math.abs(q.s-c.s)<=15);
      c.perigos=deste.map(q=>({s:q.s,texto:q.texto}));
      const partes = junto.slice();
      const apertos=junto.filter(q=>q.texto.includes('muito fechada'));
      let accao=c.texto;
      // O símbolo já anuncia a perda de prioridade ou a entrada. Conservar
      // a direcção da manobra, sem dizer duas vezes «entra na estrada».
      if (junto.some(q=>['STOP','ceda passagem','entra na estrada','atravessa a estrada'].includes(q.texto)))
        accao=accao.replace(/^entra na estrada(, |$)/,'');
      // Vários apertos opostos no mesmo ponto não dão ordens de virar.
      // Preservar a saída do livro e avisar do conjunto das curvas.
      const duplo=apertos.some(q=>q.texto.startsWith('esquerda')) &&
        apertos.some(q=>q.texto.startsWith('direita')) && apertos.at(-1).s-apertos[0].s<=15;
      if (duplo) {
        partes.splice(0,partes.length,...junto.filter(q=>!apertos.includes(q)),
          {s:apertos[0].s,texto:'curvas muito fechadas'});
        accao=accao.replace('entra na estrada, à ','entra à ');
      }
      for (const q of duplo ? [] : apertos) {
        const direccao=q.texto.split(' ')[0];
        if (accao.includes(direccao)) {
          accao=accao.startsWith('entra na estrada')?'entra na estrada':'';
          break;
        }
      }
      c.rever = apertos.length>1 || apertos.some(q=>
        q.texto.startsWith('esquerda') && c.texto.includes('direita') ||
        q.texto.startsWith('direita') && c.texto.includes('esquerda'));
      if (accao) partes.push({s:c.s,texto:accao});
      partes.sort((a,b)=>a.s-b.s);
      if (partes.length) chamadas.push({s_m:partes[0].s,casa:c.casa,
        texto:[...new Set(partes.map(q=>q.texto))].join(', '),rua:c.rua,perigo:junto.length>0,rotunda:c.motivo==='rotunda'});
      for (const q of deste) if (!junto.includes(q))
        chamadas.push({s_m:q.s,casa:c.casa,texto:q.texto,rua:c.rua,perigo:true,rotunda:false});
      c.fala=!!(c.texto || deste.length);
    }
    chamadas.sort((a,b)=>a.s_m-b.s_m);
    return Object.freeze({total,completo,casas:Object.freeze(casas.map(Object.freeze)),
      chamadas:Object.freeze(chamadas.map(Object.freeze))});
  }

  function ligacao(e, paraEspecial, livro) {
    const total=livro.total, manobras=livro.chamadas;
    const linha=geometria({pontos:e.pts || e.pontos || (e.livro||e).route,
        comprimento_m:total,completo:livro.completo});
    const fim=Object.freeze({s_m:total,texto:'',fim:true});
    let s=0, estado='a_localizar', anterior=null, fixo=null, candidato=null;
    let falhas=0, estavel=0, quieto=0, fora=false, gps=false;
    let ponteiro=0, retorno=null;
    const ditas=new Set(), recentes=[];

    function resultado(dizer=null) {
      const prox=estado==='em_rota' || estado==='parado' ? manobras[ponteiro] || fim : null;
      return {s, proxima:prox, distancia:prox ? Math.max(0,prox.s_m-s) : null, dizer, estado};
    }

    function sinalPerdido() {
      const avisa=!gps;
      gps=true; estado='sem_gps'; anterior=candidato=null; estavel=0; falhas=0;
      recentes.length=0;
      return resultado(avisa ? 'Sem sinal de GPS fiável. Aguarde a recuperação do sinal.' : null);
    }

    function falhou(incerto) {
      candidato=null; estavel=0;
      if (incerto) falhas=0; else falhas++;
      if (falhas>=3 && !fora) {
        fora=true; estado='fora_da_rota';
        retorno=fixo ? {lat:fixo.lat,lon:fixo.lon,s:fixo.s} : null;
        if (!livro.completo) return resultado('Fora da ligação.');
        return resultado(fixo ?
          'Quando for possível, regresse ao último ponto do percurso confirmado, pela via permitida. Siga a sinalização.' :
          'Procure um acesso permitido ao percurso guardado. Siga a sinalização.');
      }
      estado=fora ? 'fora_da_rota' : 'incerto';
      return resultado();
    }

    function fala(pos) {
      const c=manobras[ponteiro];
      if (!c || ditas.has(c)) return null;
      const falta=c.s_m-s;
      if (falta>limita(6.5*pos.v+pos.acc,50,260) || falta<pos.acc+2*pos.v) return null;
      ditas.add(c);
      return Math.max(10,Math.round(falta/10)*10)+', '+c.texto;
    }

    function passo(p) {
      if (!valida(p.lat,p.lon) || !finito(p.precisao) || p.precisao<0 || p.precisao>20) {
        return sinalPerdido();
      }
      const pos=linha.xy(p.lat,p.lon);
      pos.t=p.t; pos.acc=Math.max(2,p.precisao);
      const dt=anterior ? (p.t-anterior.t)/1000 : Infinity;
      const mov=anterior ? norma(pos.x-anterior.x,pos.y-anterior.y) : 0;
      if (dt>3) { anterior=candidato=null; estavel=quieto=recentes.length=0; }
      // Sem velocidade, o ruído de duas posições paradas não prova movimento.
      recentes.push(pos);
      while (recentes.length>1 && recentes[0].t<p.t-5500) recentes.shift();
      const base=recentes[0], intervalo=(p.t-base.t)/1000;
      const deslocamento=norma(pos.x-base.x,pos.y-base.y);
      const v=finito(p.velocidade) && p.velocidade>=0 ? p.velocidade :
        (intervalo>=.8 && deslocamento>pos.acc+base.acc ? deslocamento/intervalo : 0);
      pos.v=limita(v,0,60);
      const salto=anterior && mov>Math.max(25,Math.max(pos.v,anterior.v)*dt*2+2*pos.acc+10);
      const pausa=pos.v<0.8;
      quieto=pausa ? quieto+1 : 0;

      // A distância do ramo não pode mudar arbitrariamente num cruzamento.
      // Depois de ausência prolongada, confirmar a nova passagem desde o início.
      const idade=fixo ? (p.t-fixo.t)/1000 : Infinity;
      const normal=fixo && !fora && !gps && idade<=3;
      let ref=null;
      if (normal) {
        const avanco=(pos.v+fixo.v)/2*idade;
        ref={min:s-Math.max(13,2*pos.acc), max:s+avanco+Math.max(18,2*pos.acc+pos.v*.5+4),
             prev:s+avanco,peso:.43};
      } else if (candidato && anterior) {
        ref={min:candidato.s-13,max:candidato.s+pos.v*dt+24,
             prev:candidato.s+pos.v*dt,peso:.45};
      } else if (fixo && idade<15) {
        ref={min:Math.max(0,s-45-idade*pos.v),max:s+40+idade*Math.max(15,pos.v*1.6),
             prev:s+idade*pos.v,peso:.07};
      }
      const raio=limita(1.7*pos.acc,6,18);
      const m=linha.procura(pos,raio,ref,anterior);
      const recuo=m && anterior && finito(anterior.proj) ? anterior.proj-m.s : 0;
      if (m) pos.proj=m.s;
      anterior=pos;
      if (salto) return falhou(true);
      if (!m) return falhou(false);
      if (m.ambiguo) return falhou(true);
      if (!pausa && (recuo>Math.max(4,.65*pos.acc) ||
          (m.cos<-.55 && (!normal || m.s<s-3)))) return falhou(false);
      if (fora && m.lateral>Math.max(6,Math.min(10,pos.acc))) return falhou(false);
      if (!pausa && normal && m.s<s-Math.max(7,pos.acc)) return falhou(false);

      // Após saltar uma especial, cruzar a linha não confirma que se segue nela.
      if (e.retomar && !normal && m.s<total-8) {
        if (m.lateral>10) return falhou(false);
        pos.alinha=m.s;
        const avanca=recentes.some(a=>a!==pos && finito(a.alinha) &&
          m.s-a.alinha>=Math.max(4,Math.min(10,pos.acc),.85*norma(pos.x-a.x,pos.y-a.y)));
        if (!avanca) {
          candidato=m; estavel++;
          estado=fora ? 'fora_da_rota' : 'a_localizar';
          return resultado();
        }
      }

      if (!normal) {
        estavel++;
        candidato=m;
        const naOrigem=!fixo && !fora && !gps && m.s<=5 && m.lateral<=5 && pos.acc<=6;
        if (!naOrigem && estavel<(fora ? 3 : 2)) {
          estado=fora ? 'fora_da_rota' : 'a_localizar';
          return resultado();
        }
      }
      const parou=quieto>=2;
      if (normal && parou && Math.abs(m.s-s)<Math.max(12,pos.acc*2) &&
          (livro.completo || total-m.s>Math.min(8,total/3))) m.s=s;
      s=normal ? Math.max(s,m.s) : m.s;
      fixo={...m,s,t:p.t,v:pos.v};
      candidato=null; falhas=estavel=0;
      fora=gps=false; retorno=null;
      // Ignorar as decisões já ultrapassadas, mesmo ao começar a meio.
      if (!normal) ponteiro=0;
      while (ponteiro<manobras.length && manobras[ponteiro].s_m<=s) ponteiro++;
      // Na ligação, o fim da linha apenas inicia a confirmação do destino
      // real. Não antecipar 35 m a alta velocidade nem fechar já na origem.
      const limite=livro.completo ? limita(Math.max(pos.v*1.35,1.6*pos.acc),14,35) : Math.min(8,total/3);
      // Estar no vértice da última curva ainda não prova que se tomou a saída.
      const ultima=manobras[manobras.length-1];
      const noFim=!ultima || s-ultima.s_m>Math.max(6,pos.acc) ||
        (total-s<=4 && m.lateral<=5);
      if (noFim && total-s<=limite && m.lateral<=Math.min(10,Math.max(7,pos.acc))
          && ponteiro===manobras.length) {
        estado=paraEspecial ? 'aguarda_pronto' : 'terminado';
        return resultado();
      }
      estado=parou ? 'parado' : 'em_rota';
      return resultado(pausa ? null : fala(pos));
    }
    return {passo,resultado,retorno:()=>retorno ? {...retorno} : null};
  }

  function cria(etapa, opcoes={}) {
    const lista=(Array.isArray(etapa) ? etapa : [etapa]).map(e=>
      !e || e.tipo ? e : e.steps ? {tipo:'roadbook',livro:e} :
      {...e,tipo:e.modo==='roadbook'?'roadbook':'ligacao'});
    if (!lista.length || lista.some(e=>!e || !['ligacao','especial','roadbook'].includes(e.tipo))) {
      throw new TypeError('Indicar uma etapa ou as etapas ordenadas do rally.');
    }
    if (lista.some(e=>(e.estado==='estudo' || e.controlo || e.recusa)) && opcoes.simulacao!==true) {
      throw new Error('Percurso apenas para estudo. Confirmar o veículo antes de o usar.');
    }
    const planos=Object.freeze(lista.map(e=>e.tipo==='especial'?null:plano(e)));
    let i=0, actual, estado, ultimoT=-Infinity;
    function abrir() {
      const e=lista[i];
      actual=null;
      if (!e) estado='terminado';
      else if (e.tipo==='especial') estado='aguarda_pronto';
      else {
        const aSeguir=lista[i+1]?.tipo ?? opcoes.seguinte ?? (Array.isArray(etapa) || planos[i].completo ? 'fim' : 'especial');
        if (aSeguir!=='especial' && aSeguir!=='fim') throw new TypeError('Sucessão de etapas inválida.');
        actual=ligacao(e,aSeguir==='especial',planos[i]);
        estado='a_localizar';
      }
    }
    abrir();
    const paragem=()=>({s:actual ? actual.resultado().s : 0,proxima:null,distancia:null,dizer:null,estado});
    function passo(p) {
      if (!p || !finito(p.t)) throw new TypeError('t em milissegundos é obrigatório.');
      const activo=actual && !['aguarda_pronto','terminado','especial'].includes(estado);
      if (p.t<=ultimoT) return activo ? actual.resultado() : paragem();
      ultimoT=p.t;
      if (!activo) return paragem();
      const r=actual.passo(p);
      estado=r.estado;
      return r;
    }
    function pronto() {
      if (estado!=='aguarda_pronto') return false;
      if (actual) i++;
      actual=null; estado='especial';
      return true;
    }
    // Evento do leitor de notas. Não há toque de confirmação no fim da especial.
    function fimEspecial(indice, t) {
      if (estado!=='especial' || indice!==i) return false;
      if (t!==undefined) {
        if (!finito(t) || t<ultimoT) return false;
        ultimoT=t;
      }
      i++; abrir(); return true;
    }
    return Object.freeze({planos, passo, pronto, fimEspecial, retorno:()=>actual ? actual.retorno() : null,
      get indice(){return i;}, get estado(){return estado;}});
  }
  // Um vigilante por passagem, ainda que o identificador da especial se
  // repita. O fim cartográfico pode ter sido projectado longe da partida.
  function chegada(alvo,lig,outros=[]) {
    const bom=q=>Array.isArray(q) && valida(q[0],q[1]);
    if(!bom(alvo)) return ()=>false;
    const rivais=outros.filter(q=>bom(q) && arco(q,alvo)>25 && arco(q,alvo)<50);
    const total=lig?.m||0;
    const circular=total>0 && bom(lig?.pts?.[0]) && arco(lig.pts[0],alvo)<50;
    let passou=!circular, inicio=null, ultimo=-Infinity, semVel=false;
    return function confirmar(p,e,directo=false,agora=Date.now()) {
      if(!finito(p.t) || p.t<=ultimo) return false;
      if(p.t-ultimo>3000) inicio=null;
      ultimo=p.t;
      const a=[p.lat,p.lon];
      if(!bom(a) || !finito(p.precisao) || p.precisao<0 || p.precisao>15 ||
          agora-p.t>3000 || p.t>agora+500) {inicio=null; return false;}
      const d=arco(a,alvo);
      if(e && (e.estado==='em_rota'||e.estado==='parado') && e.s>total*.1 && e.s<total*.9)
        passou=true;
      const final=e && (e.estado==='aguarda_pronto'||e.estado==='terminado');
      if((total && !directo && (!final || !passou)) || d>25 || d+p.precisao>32 ||   // Claude, 31/12: na estrada pára-se a uns metros da linha; com 8 m ficava-se bloqueado
         
         rivais.some(q=>arco(a,q)<=d+p.precisao) ||
         (p.velocidade!=null && (!finito(p.velocidade)||p.velocidade<0||p.velocidade>2))) {
        inicio=null; return false;
      }
      if(!inicio || arco(a,inicio.a)>3) {
        inicio={a,t:p.t}; semVel=false;
      }
      if(p.velocidade==null) semVel=true;
      return p.t-inicio.t >= (semVel ? 2000 : 800);
    };
  }
  return Object.freeze({cria,plano,chegada});
});

/* CoNotes 3 · 26. Voz.cria({guia, fala, avisa}). O guia já leu o livro.
 * fala(texto, aoAcabar, letrasPorSegundo) devolve uma função de corte.
 * aoAcabar() confirma o fim. Em erro usar aoAcabar(false).
 * No 25, chamar leitor.iniciaRegresso() só quando o utilizador confirmar
 * «Voltar à ligação». A alternativa directa à especial não dispara esse aviso.
 * Manter as posições no guia da ligação original para detectar a reentrada.
 * Todos os avisos de regresso usam a mesma fila, com categoria 'regresso',
 * sem casas nem alvos. O ecrã não deve sintetizar r.dizer em paralelo. */
(function (raiz, fabrica) {
  'use strict';
  const api = fabrica();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else raiz.Voz = api;
})(globalThis, function () {
  'use strict';
  const finito = Number.isFinite;
  const limita = (x, a, b) => Math.min(b, Math.max(a, x));
  const noPercurso = s => s === 'em_rota' || s === 'parado';
  const vigiar = s => noPercurso(s) || ['a_localizar', 'incerto', 'fora_da_rota'].includes(s);
  const NORMAL=16, MAXIMO=20, APERTO=23;
  const unidades='zero um dois três quatro cinco seis sete oito nove dez onze doze treze catorze quinze dezasseis dezassete dezoito dezanove'.split(' ');
  const dezenas='zero dez vinte trinta quarenta cinquenta sessenta setenta oitenta noventa'.split(' ');
  const centenas='zero cento duzentos trezentos quatrocentos quinhentos seiscentos setecentos oitocentos novecentos'.split(' ');
  function numero(n) {
    if (n<20) return unidades[n];
    if (n===100) return 'cem';
    if (n>=1000) return String(n);
    const k=n<100 ? 10 : 100;
    return (k===10 ? dezenas : centenas)[Math.floor(n/k)] + (n%k ? ' e '+numero(n%k) : '');
  }
  const porExtenso = t => t.replace(/\b\d{1,3}\b/g,m=>numero(+m));
  const base = (t,c=NORMAL) => 450 + 1000*porExtenso(t).length/c;

  // Adaptador directo para as funções da página v25: usa a mesma VZ, a sua
  // calibração e a conversão para a velocidade própria do aparelho.
  function notas({fala,cala,voz}) {
    return function ler(texto, fim, c=NORMAL) {
      let vivo=true;
      const termina=ok=>{if (vivo) {vivo=false; fim(ok);}};
      if (!/^pt(?:[-_]|$)/i.test(voz()?.lang || '')) {
        termina(false);
        return ()=>{};
      }
      // Na ligação não se repete a frase tal como estava: a distância já é outra. Quem volta a tentar é a fila, com a posição nova.
      fala(texto,c,{util:()=>false,morta:()=>!vivo, fim:()=>termina(true), falhou:()=>termina(false), semfim:()=>{if(vivo){cala();termina(false)}}});
      return ()=>{if (vivo) {vivo=false; cala();}};
    };
  }

  function cria({guia, fala, avisa, aoSilencio = () => {},
                 agora = () => globalThis.performance.now(),
                 agendar = (f, ms) => setTimeout(f, ms), cancelar = id => clearTimeout(id)}) {
    if (!guia || !Array.isArray(guia.planos) || typeof fala !== 'function' ||
        typeof avisa !== 'function') throw new TypeError('Indique guia, fala e avisa.');
    const lista = guia.planos.map(p=>p?.chamadas || []);
    let etapa = guia.indice, estado = guia.estado, ultimoT = -Infinity, fechado = false;
    let activo = null, alarme = null, factor = 1, amostras = 0;
    let fase = 'inicial', pendente = null;
    let cursor = 0;
    const tratadas = new Set(), ditas = new Set(), falhas = new Map(), recentes = [];
    const estima = (texto,c=NORMAL) => Math.ceil(base(texto,c) * factor * 1.12);
    function evento(tipo, a, motivo = '') {
      const instante = agora();
      avisa({tipo, categoria:a.categoria, texto:a.texto, alvos:a.alvos.slice(), etapa:a.etapa,
        casas:a.grupo.map(q=>q.casa), ritmo:a.ritmo, instante, motivo, estimativa_ms:a.estimativa, duracao_ms:a.inicio == null ? 0 : instante - a.inicio});
    }
    function frase(grupo,texto,ritmo=NORMAL) {
      return {etapa,categoria:'manobra',grupo,texto,alvos:grupo.map(q=>q.s_m),ritmo,estimativa:estima(texto,ritmo)};
    }
    // O guia confirma a saída e a reentrada. Estados intermédios, incluindo
    // uma perda de GPS, não criam um novo episódio. Uma confirmação do 25
    // pode chegar enquanto ainda se ouve o aviso de saída.
    function reservar(texto) {
      pendente={...frase([],texto),categoria:'regresso',pedido:agora()};
    }
    function despachar() {
      if (!pendente || activo || fechado) return;
      const a=pendente;
      pendente=null;
      if (agora()-a.pedido>3000) return evento('omitida',a,'expirada');
      iniciar(a);
    }
    function iniciaRegresso() {
      if (fechado || estado!=='fora_da_rota' || fase!=='fora') return false;
      fase='regresso';
      reservar('voltar à ligação');
      despachar();
      return true;
    }
    function transicao() {
      if (!guia.planos[etapa] || guia.planos[etapa].completo) return;
      if (estado==='fora_da_rota') {
        if (fase==='dentro') reservar('saiu da ligação');
        if (fase!=='regresso') fase='fora';
      } else if (noPercurso(estado)) {
        if (fase==='fora' || fase==='regresso') reservar('já na ligação');
        fase='dentro';
      }
    }
    function soltar(a) {
      activo = null;
      if (a.timer != null) cancelar(a.timer);
    }
    function repor(a) {
      for (const i of a.grupo) {
        const n=(falhas.get(i) || 0)+1;
        falhas.set(i,n);
        if (n<3) tratadas.delete(i);
      }
    }
    function cortar(motivo, rever=false) {
      const a = activo;
      if (!a) return;
      soltar(a); // Antes de cancelar, pois o leitor pode chamar aoAcabar no próprio corte.
      try { a.corta?.(); } catch { motivo = 'erro_ao_cortar'; }
      // A distância e o tempo restantes serão reavaliados na próxima posição.
      if (rever) repor(a);
      evento('cortada', a, motivo);
    }
    function prazo(a, limite) {
      if (a.timer != null) cancelar(a.timer);
      a.limite = limite;
      const falta = Math.floor(limite - agora());
      if (falta <= 0) return cortar('prazo');
      a.timer = agendar(() => { if (activo === a) cortar('prazo',true); }, falta);
    }
    function iniciar(a, limite = Infinity) {
      if (activo) {
        cortar('prioridade');
      }
      if (fechado || estado === 'especial') return;
      a.inicio = agora();
      if (a.inicio + a.estimativa >= limite) return evento('omitida', a, 'sem_tempo');
      activo = a;
      evento('inicio', a);
      if (activo !== a) return;
      prazo(a, Math.min(limite, a.inicio + Math.max(8000, 3 * a.estimativa)));
      if (activo !== a) return;
      function fim(ok = true) {
        if (activo !== a) return; // callback tardio ou repetido
        const ms = agora() - a.inicio;
        soltar(a);
        if (!ok || agora() >= a.limite) {
          // Só conta como dita quando acaba de se ouvir. Com tempo, a posição seguinte volta a pedi-la com a distância certa (até três vezes).
          if (!ok) repor(a);
          return evento('cortada', a, ok ? 'prazo' : 'erro_de_voz');
        }
        if (ms >= 100) {
          const medida = limita(ms / base(a.texto,a.ritmo), .42, 3);
          const peso = amostras++ === 0 ? .7 : medida > factor ? .6 : .25;
          factor += peso * (medida - factor);
        }
        if (a.grupo) for (const i of a.grupo) ditas.add(i);
        evento('dita', a);
        despachar();
      }
      try {
        a.corta = fala(a.texto, fim, a.ritmo);
        if (activo === a && typeof a.corta !== 'function') fim(false);
      } catch { fim(false); }
    }

    function desarmar() {
      if (alarme !== null) cancelar(alarme.id);
      alarme = null;
    }
    function suspende() {
      if (fechado || !vigiar(estado)) return;
      desarmar();
      // O alarme não é uma posição. Não avançar o relógio do GPS até à hora da recepção.
      return passo({t:finito(ultimoT) ? ultimoT + 0.001 : -1});
    }
    function armar() {
      desarmar();
      if (fechado || !vigiar(estado)) return;
      const chave = alarme = {};
      chave.id = agendar(() => {
        if (alarme !== chave || fechado) return;
        alarme = null;
        aoSilencio(suspende());
      }, 3000);
    }
    function mudar(motivo) {
      fase='inicial';
      pendente=null;
      desarmar();
      cortar(motivo);
      recentes.length = 0;
      if (etapa !== guia.indice) {
        etapa = guia.indice;
        tratadas.clear();
        ditas.clear();
        falhas.clear();
        cursor = 0;
      }
      estado = guia.estado;
    }
    function passou(s, retoma) {
      const man = lista[etapa] || [];
      if (retoma) {
        // A aquisição pode ocorrer a montante. Rever o que foi interrompido
        // ou ultrapassado, sem voltar a ler a segunda curva de um grupo dito.
        while (cursor && man[cursor-1].s_m > s) cursor--;
        for (const i of tratadas) if (i.s_m > s && !ditas.has(i)) tratadas.delete(i);
      }
      if (activo?.alvos[0] <= s) cortar('prazo');
      while (cursor < man.length && man[cursor].s_m <= s) {
        const i = man[cursor++];
        if (!tratadas.has(i)) {
          tratadas.add(i);
          evento('omitida', frase([i],i.texto), 'ultrapassada');
        }
      }
    }
    function ritmo(p, s) {
      recentes.push({s, t:p.t, erro:Math.max(2, p.precisao)});
      while (recentes[0].t < p.t - 5500) recentes.shift();
      if (finito(p.velocidade) && p.velocidade >= 0) return p.velocidade;
      const prev = recentes[0], dt = p.t - prev.t;
      if (dt < 800 || s - prev.s <= prev.erro + Math.max(2, p.precisao)) return 0;
      return (s - prev.s) * 1000 / dt;
    }
    // Plano sem fila de textos antigos. Recalcular a distância a cada posição.
    function decidir(r, p) {
      const v = ritmo(p,r.s);
      if (v<.8 || !r.proxima || r.proxima.fim) return;
      const acc = Math.max(2,p.precisao);
      const agoraMs = agora();
      // A posição já tem uns instantes: o carro vai mais à frente do que ela diz.
      const atraso = finito(p.idade) ? limita(p.idade,0,3000) : 0;
      const ate = m => (m-r.s-acc)*1000/v - 350 - atraso;
      if (activo?.alvos.length) {
        const limite = agoraMs + ate(activo.alvos[0]);
        if (limite < activo.limite) prazo(activo,limite);
      }
      const man = lista[etapa] || [];
      if (man[cursor]!==r.proxima) return;
      let inicio=cursor;
      while (inicio<man.length && tratadas.has(man[inicio])) inicio++;
      const i=man[inicio];
      if (!i) return;
      // Se a primeira casa já foi ouvida, pode ser preciso encadear outra
      // antes de a atravessar. Não tapar a fala em curso nem saltar uma
      // indicação que falhou. «Depois» mede a distância entre as duas casas.
      const anterior=inicio>cursor ? man[inicio-1] : null;
      const seguinte=man[inicio+1];
      const apertado=seguinte?.perigo && seguinte.s_m-i.s_m<=Math.max(15,3.1*v);
      if (anterior && (activo || !ditas.has(anterior) || i.s_m-anterior.s_m>Math.max(25,(apertado?7:4.5)*v))) return;
      const grupo=[i];
      // As duas faixas de um atravessamento podem ocupar casas vizinhas.
      // Nunca fundir dois sinais de STOP só por estarem próximos.
      const faixas=seguinte && i.texto==='atravessa a estrada' &&
        seguinte.texto===i.texto && seguinte.s_m-i.s_m<=12;
      if (seguinte && !tratadas.has(seguinte) &&
          seguinte.s_m-i.s_m<=Math.max(25,3.1*v) &&
          (!i.rotunda || seguinte.s_m-i.s_m<=25) &&
          (faixas || i.texto.length+seguinte.texto.length<=37)) {
        grupo.push(seguinte);
      }
      const margem=ate(i.s_m), d=i.s_m-(anterior ? anterior.s_m : r.s+v*atraso/1000);
      const distancia=Math.max(10,Math.round(d/10)*10);
      const sequencia=g=>g.length===1 ? i.texto :
          faixas ? i.texto :
          i.texto+(g[1].s_m-i.s_m<=25?' e logo ':', depois ')+g[1].texto;
      const comDistancia=t=>(anterior?'depois, ':'')+distancia+', '+t;
      const alvo = comDistancia(sequencia(grupo));
      // Reservar tempo para as frases de uma série densa, sem as fundir
      // numa indicação comprida. As três têm prazos próprios.
      let necessario=estima(alvo)+1600;
      for (let j=inicio+grupo.length;j<Math.min(man.length,inicio+4);j++) {
        if (man[j].s_m-man[j-1].s_m > 4.5*v) break;
        necessario+=Math.max(0,estima(man[j].texto)+1400-(man[j].s_m-man[j-1].s_m)*1000/v);
      }
      const antecedencia = limita(necessario,6100,11000);
      if (margem>antecedencia && (anterior || !r.dizer)) return;
      let escolha;
      while (grupo.length && !escolha) {
        const t=sequencia(grupo);
        // A distância pode cair num aperto. O sentido, o perigo e o número
        // da saída nunca são truncados para fazer caber uma indicação.
        for (const c of [NORMAL,MAXIMO,APERTO]) {
          for (const texto of [comDistancia(t),anterior ? 'depois, '+t : t]) {
            if (estima(texto,c)<margem) { escolha={texto,c}; break; }
          }
          if (escolha) break;
        }
        if (!escolha) grupo.pop();
      }
      if (!escolha) {
        tratadas.add(i);
        return evento('omitida',frase([i],i.texto),'sem_tempo');
      }
      for (const q of grupo) tratadas.add(q);
      iniciar(frase(grupo,escolha.texto,escolha.c),agoraMs+margem);
    }


    // Chamar passo(p), que conduz o guia, ou recebe(guia.passo(p), p).
    function recebe(r, p) {
      if (fechado) throw new Error('Fila fechada.');
      if (!finito(p.t)) throw new TypeError('Falta o instante GPS em ms.');
      if (p.t <= ultimoT) return r;
      ultimoT = p.t;
      if (etapa !== guia.indice) mudar('etapa');
      const retoma = estado !== 'em_rota' && r.estado === 'em_rota';
      const mesmaVia=noPercurso(estado) && noPercurso(r.estado);
      if (estado !== r.estado && !mesmaVia) pendente=null;
      if (estado !== r.estado && !(estado === 'parado' && r.estado === 'em_rota') &&
          !(mesmaVia && activo?.categoria==='regresso')) {
        cortar(r.estado);
        recentes.length = 0;
      }
      estado = r.estado;
      armar();
      if (estado === 'especial') return r;
      transicao();
      if (noPercurso(estado) || estado === 'aguarda_pronto' || estado === 'terminado') passou(r.s, retoma);
      // Uma decisão com prazo tem sempre prioridade sobre «já na ligação».
      if (estado === 'em_rota') decidir(r, p);
      despachar();
      return r;
    }
    function passo(p) {
      if (fechado) throw new Error('Fila fechada.');
      return recebe(guia.passo(p), p);
    }
    function pronto() {
      if (fechado || !guia.pronto()) return false;
      mudar('especial');
      return true;
    }
    function fimEspecial(indice, t) {
      if (fechado || !guia.fimEspecial(indice, t)) return false;
      if (finito(t)) ultimoT = t;
      mudar('etapa');
      armar();
      return true;
    }
    function fechar() {
      fechado = true;
      pendente = null;
      desarmar();
      cortar('fecho');
    }
    armar();
    return Object.freeze({passo, recebe, suspende, iniciaRegresso, pronto, fimEspecial, fechar, estima});
  }
  return Object.freeze({cria,notas,porExtenso});
});

const Avisos69=(()=>{
 // O relógio de cadência é monotónico. O da posição GPS usa a hora da amostra.
 function cria(){
  let pausa='',desde=-Infinity,ultimo='',proximo=-Infinity;
  function parar(motivo,t){
   if(!pausa)pausa=motivo;
   desde=Math.max(desde,t);ultimo='';proximo=-Infinity
  }
  function retomar({visivel,tm,dv,fora,contra}){
   if(!pausa||!visivel||!Number.isFinite(tm)||tm<=desde||dv||fora||contra)return false;
   pausa='';return true
  }
  function passo(ag,{dv,fora,contra}){
   const gps=dv==='Sem GPS'||dv==='GPS fraco';
   const frase=pausa?'':gps?dv:fora?'Fora da rota':contra?'Sentido contrário':dv||'';
   const dizer=!!frase&&(frase!==ultimo||ag>=proximo);
   if(dizer)proximo=ag+4000; // sem acumular avisos durante a suspensão
   ultimo=frase;
   return {pausa,frase,dizer,cor:!frase?'':gps?'amarelo':'vermelho'}
  }
  return {parar,retomar,passo,get pausa(){return pausa}}
 }
 // Não despachar com a entrada ultrapassada nem quando a fala já não cabe.
 function cabe(s,ate,etaEntrada,etaFim,duracao,latencia){
  return [s,ate,etaEntrada,etaFim,duracao,latencia].every(Number.isFinite)&&
   s<ate&&latencia>=0&&duracao>0&&etaEntrada>latencia&&etaFim>latencia+duracao
 }
 return {cria,cabe}
})();
/* Notas da especial: o co-piloto v25, provado na estrada, com as mesmas contas de GPS, voz e momento da travagem.
   Mudou só o que está à volta: a rota vem de fora (montaR + abre), o ecrã fica preto e o fim avisa a app (APP). */
const ptw=t=>{const U=['zero','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','catorze','quinze','dezasseis','dezassete','dezoito','dezanove'],Tn=['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa'],H=['','cento','duzentos','trezentos','quatrocentos','quinhentos','seiscentos','setecentos','oitocentos','novecentos'];
 const w=n=>{if(n<20)return U[n];if(n<100)return Tn[Math.floor(n/10)]+(n%10?' e '+U[n%10]:'');if(n===100)return 'cem';if(n<1000)return H[Math.floor(n/100)]+(n%100?' e '+w(n%100):'');return String(n)};
 return String(t).replace(/\b\d{1,3}\b/g,m=>w(+m))};
const $=i=>document.getElementById(i),km=m=>(m/1000).toFixed(2).replace('.',','),mmss=t=>{t=Math.max(0,Math.round(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')},v1=x=>(x>0?'+':x<0?'−':'')+Math.abs(x).toFixed(1).replace('.',','),KO=Math.PI/180;
const guarda=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}},le=(k,d)=>{try{const x=JSON.parse(localStorage.getItem(k));return x==null?d:x}catch(e){return d}};
const ecra=n=>{['lar','pro','and'].forEach(i=>$(i).hidden=i!==n);if(n!=='and')claro()};
const APP={};// preenchido por app.js: volta (fechou sem acabar), fim (acabou ou foi interrompida)
// ---------- voz ----------
let VZ=null,LAT=le('cp3-lat',.25),AC=le('cp3-ac',0);
/* v15 (ensaio de 27/12): o piso muda onde se trava e acelera (as notas são as mesmas). Com o piso certo o acerto volta a zero, uma vez. */
// A primeira entrada é um limite absoluto. A referência antiga só pode encurtá-lo.
const ate57=e=>e[9]?.apos&&Number.isFinite(e[9].ate)?Math.min(e[9].ate,e[6]):e[2];
const cabe60=(e,c)=>{
 const j=e[9].corte,grupo=e[7]>e[6]&&Number.isInteger(j)&&j>0&&j<e[0].length;
 const cabe=(x,t)=>s<x&&eta(x)>LAT+SEG+ndur(t,c);
 return s>=e[5]&&cabe(ate57(e),grupo?e[0].slice(0,j):e[0])&&(!grupo||cabe(e[7],e[0]));
};
const BASE=1;   /* ensaio de 27/12: o Valter pôs +1 s e manteve-o em 5 voltas; passa a ser o ponto de partida (o acerto guardado voltou a zero) */
let PISO=le('cp6-piso','s');if(!'shm'.includes(PISO))PISO='s';if(!le('cp6-mig',0)){AC=0;guarda('cp3-ac',0);guarda('cp6-mig',1)}
const PNOME={s:'seco',h:'humido',m:'molhado'};function piso(p){PISO=p;guarda('cp6-piso',p);if(r){r.ev=r.evs[p];r.vp=r.vps[p];r.T=r.Ts[p];}document.querySelectorAll('[data-p]').forEach(b=>b.classList.toggle('on',b.dataset.p===p))}
const TTS='speechSynthesis' in window;
const pick=()=>{if(!TTS)return;const v=speechSynthesis.getVoices().filter(x=>/^pt/i.test(x.lang));VZ=v.find(x=>/pt[-_]PT/i.test(x.lang))||v[0]||null;APP.vinfo=!TTS?'Este navegador não tem voz. Abre no Chrome.':VZ&&!/pt[-_]PT/i.test(VZ.lang)?'Atenção: o telemóvel só tem voz brasileira. Instala a voz «português (Portugal)» nas definições de voz do Android.':''};
if(TTS){pick();speechSynthesis.onvoiceschanged=pick}else APP.vinfo='Este navegador não tem voz. Abre no Chrome.';
// ---------- rapidez da voz: a validada ----------
// Regra (20/12): ritmo normal fixo, só acelera quando é preciso, até ao máximo. Os valores são os da voz do PC com que foi validada
// (medidos: 1,5x = 16 letras/s; 2,4x = 20 letras/s). Cada telemóvel fala a uma rapidez diferente com o mesmo número, por isso mede-se a voz dele e acerta-se.
const SEG=.5;   // segurança: erro do GPS
const NORMAL=16,MAXIMO=20,APERTO=23,letras=t=>ptw(t).replace(/\s*\|\s*/g,' ').length,ndur=(t,c)=>letras(t)/c+.2;
let CAL=null,calib=0;const nomeV=()=>VZ?VZ.name:'?',calDe=()=>{const c=le('cp5-cal',null);return c&&c.v===nomeV()?c:{a:14.5,b:22,rabo:.2,zero:1}};
/* v15: a medição inicial subestimava a voz (ensaio de 27/12: pedido 16 -> saíram 18,2 letras/s; pedido 20 -> 23,3).
   KV = rapidez real / rapidez pedida, aprendida com a duração de cada nota dita (e, ao abrir, com as voltas guardadas). O ritmo pedido divide-se por KV. */
const RABO=.24;let KV=1;{const q=le('cp6-k',null);if(q&&q.k>.6&&q.k<1.7)KV=q.k}
const aprende=(n,c,dur)=>{if(n<15||dur<.6)return;const o=n/Math.max(.3,dur-RABO)/c*KV;if(o>.6&&o<1.7){KV=.85*KV+.15*o;guarda('cp6-k',{k:+KV.toFixed(3),v:nomeV()})}};
// Pedido 28. Inserir antes de const ritmo. A v25 calculava KV das voltas
// antigas só quando ainda não existia cp6-k. Catálogo v25 de comprimentos
// após ptw, zero para frases com partes ou menos de 15 caracteres.
if(!le('cp6-k',null)){
  const comprimentos={"Rota 1":{"s":[29,17,34,26,28,34,75,62,77,26,0,40,40,0,44,26,72,0,43,28,24,71,65,18,33,80,0]},"Rota 2":{"s":[40,66,42,35,44,27,60,40,40,22,34,51,71,67,22,48,41,22,34,0,30,43,0,70,30,31,59,53,47,21,40,39,31,33,25,21,24,26,45,19,24,34,36,0,49,0,38,0]},"Rota 3":{"s":[30,25,33,41,53,40,24,46,39,27,26,48,23,66,22,42,19,72,35,40,81,0,44,110,0,24,30,17,21,69,41,34,33,22,25,67,21,33,37,59,33,0,31,64,21,15,49,30,39,21,42,74]},"Rota 4":{"s":[22,29,52,0,46,23,43,84,22,68,56,0,26,26,33,55,19,0],"m":[22,29,52,21,46,23,43,84,22,68,56,0,26,26,33,55,19,0]},"Rota 1 inversa":{"s":[38,42,29,35,23,64,71,19,26,24,44,63,63,0,36,51,0,25,67,23,48,55,0,87,48,26,23,45,57]},"Rota 2 inversa":{"s":[55,83,0,29,37,72,0,21,25,22,21,30,16,30,60,42,23,25,45,35,55,0,28,41,18,23,28,0,23,21,59,50,25,15,25,76,38,34,67,31,43,19,42,72,19,59,28,52,22,64,20,23],"h":[55,83,0,29,37,72,0,21,25,22,21,30,30,60,42,23,25,45,35,55,0,28,41,18,23,28,0,23,21,59,50,25,15,25,76,38,34,67,31,43,19,42,72,19,59,28,52,22,64,20,23],"m":[55,83,0,29,37,72,0,21,25,22,21,30,30,60,42,23,25,45,35,55,0,28,41,18,23,28,0,23,21,59,50,25,15,25,76,38,34,67,31,43,19,42,72,19,59,28,52,22,64,20,23]},"Rota 3 inversa":{"s":[86,46,44,17,79,33,53,33,53,42,31,21,41,58,26,28,34,49,31,63,36,21,69,0,67,19,75,0,35,43,38,25,63,38,22,24,62,23,69,39,21,26,81,24,41,54]},"Rota 4 inversa":{"s":[62,60,55,42,0,31,30,0,27,38,49,0,19,25,27,67]},"Rota 5":{"s":[44,39,19,23,19,20,57,31,21,0,52,19,107,0,54,0,44,26,57],"h":[44,39,19,23,19,20,57,31,21,0,52,19,107,0,64,0,44,26,57],"m":[44,39,19,23,19,20,57,31,21,0,52,19,107,0,64,0,44,26,57]},"Rota 6":{"s":[63,28,15,15,63,21,45,26,22,21,29,25,26,29,28,0]},"Rota 7":{"s":[21,23,77,22,25,78,26,74,70,62,53,42,42,59,23,77,22,81,60,0,22,33,74,61,0,54,21,111],"m":[21,23,77,22,25,78,26,74,70,62,53,42,42,59,23,77,22,81,60,0,22,33,84,61,0,54,21,111]},"Rota 8":{"s":[46,25,81,54,51,90,0,39,37,25,55,19,48,24,60,34,19,0,31,22,64,0,75,23,19,0,92,0,90,32,35,0,35,23,49,23,24,44,26,24,15,36,17,38,0]},"Rota 5 inversa":{"s":[23,18,72,88,62,23,32,43,0,63,24,23,40,23,45,21,58],"h":[23,18,72,88,62,23,32,43,0,63,24,23,51,23,45,21,58],"m":[23,18,72,88,62,23,32,43,0,63,24,23,51,23,45,21,58]},"Rota 6 inversa":{"s":[30,30,20,30,38,22,26,22,32,31,20,25,22,0,77,0,50,23,23],"h":[30,30,20,30,38,22,26,22,32,31,20,25,22,27,77,0,50,23,23],"m":[30,30,20,30,38,22,26,22,32,31,20,25,22,27,77,0,50,23,23]},"Rota 7 inversa":{"s":[24,41,53,69,72,23,23,20,83,19,33,23,55,36,34,0,91,28,66,24,37,17,55,0,34,41,18,57,58,0,23,22,0]},"Rota 8 inversa":{"s":[51,62,18,83,22,28,20,67,0,48,46,0,71,0,16,87,17,95,37,0,15,40,35,20,15,51,46,51,23,36,81,0,26,61,53,37,59],"h":[51,62,18,83,22,28,20,67,0,48,46,0,71,0,23,87,17,95,37,0,15,40,35,20,15,51,46,51,23,36,81,0,26,61,53,37,59],"m":[51,62,18,83,22,28,20,67,0,48,46,0,71,0,18,23,94,17,95,37,0,25,40,35,20,15,58,46,51,23,36,81,0,26,61,53,37,59]}};
  const amostras=[],voltas=le('cp3-voltas',[]);
  for(const V of Array.isArray(voltas)?voltas:[]){
    const q=V && Object.hasOwn(comprimentos,V.rota) && comprimentos[V.rota];
    if(!q||V.cal?.k||!Array.isArray(V.voz))continue;
    const E=['h','m'].includes(V.piso)&&q[V.piso]||q.s;
    for(const z of V.voz){
      if(!z?.f||!z.i||!z.c)continue;
      const n=E[z.n],d=(z.f-z.i)/1000;
      if(n>=15&&d>.6)amostras.push(n/Math.max(.3,d-RABO)/z.c);
    }
  }
  if(amostras.length>=8){
    amostras.sort((a,b)=>a-b);
    const m=amostras[amostras.length>>1];
    if(m>.6&&m<1.7){KV=m;guarda('cp6-k',{k:+KV.toFixed(3),v:'voltas'})}
  }
}

const ritmo=c=>{const k=CAL||calDe();return Math.max(.6,Math.min(2.6,1+(c/KV-k.a)/(k.b-k.a)*.6))};
const mede=(x,q)=>new Promise(ok=>{const u=new SpeechSynthesisUtterance(x);u.lang='pt-PT';if(VZ)u.voice=VZ;u.rate=q;u.volume=0;let a=0;u.onstart=()=>a=performance.now();u.onend=()=>ok(a?(performance.now()-a)/1000:0);u.onerror=()=>ok(0);setTimeout(()=>ok(0),12000);speechSynthesis.speak(u)});
async function calibra(){if(!TTS||calib)return;if(!calDe().zero){CAL=calDe();return}const eu=calib=Date.now(),A='direita cinco',B='sessenta, esquerda quatro tarde fecha para esquerda um, não corta',o=[];
 for(const q of[1,1.6]){const x=await mede(A,q);if(calib!==eu)return;const y=await mede(B,q);if(calib!==eu)return;o.push([.926*(B.length-A.length)/(y-x),x])}   // a diferença entre as duas frases tira o silêncio do fim; 0,926 = na voz do PC estas frases a 1,5x dão 17,3 letras/s e as notas 16
 calib=0;const a=o[0][0],b=o[1][0];if(a>5&&a<40&&b>a*1.05&&b<60){CAL={v:nomeV(),a,b,rabo:Math.max(0,o[0][1]-A.length/a)};guarda('cp5-cal',CAL)}}
let ocup=0;   // até quando a voz está ocupada (relógio performance)
let vozMal=0;
function fala(t,c,o){interrompeAviso();paraResposta69();o=o||{};if(!TTS){if(o.nota69&&vigia69)para69('Voz indisponível');return}const P=String(t).split('|').map(x=>x.trim()).filter(Boolean),t0=performance.now(),k=CAL||calDe(),livre=Math.max(0,ocup-t0);let soou=false,fechada=false;
 const ger=geracao,antiga=()=>ger!==geracao||o.morta&&o.morta();
 // o Chrome do Android às vezes deixa de falar sem avisar: se a nota não começar, limpa a fila e tenta outra vez; à segunda, avisa no ecrã
 setTimeout(()=>{if(soou||fechada||antiga())return;fechada=true;try{speechSynthesis.cancel()}catch(e){}ocup=0;if(VO)(VO.vozf=VO.vozf||[]).push([Date.now()-VO.ini,o.de2?2:1]);if(vigia69&&o.nota69){o.falhou();para69('Voz sem início');return}if(!o.de2&&aindaServe(o))fala(t,MAXIMO,Object.assign({},o,{de2:1}));else{vozMal=1;if(M){aviso(o.de2?'Voz parada':'Nota que não chegaste a ouvir');bip()}o.falhou&&o.falhou()}},livre+Math.max(1500,LAT*3000));
 if(o.prazo69)pendente69=()=>{
  if(soou||fechada||antiga()){pendente69=null;return}
  if(!o.prazo69()){pendente69=null;fechada=true;cala();o.falhou()}
 };
 const reserva=ocup=t0+(LAT+ndur(t,c)+k.rabo+.6)*1000;
 P.forEach((x,i)=>{const u=new SpeechSynthesisUtterance(ptw(x));u.lang='pt-PT';if(VZ)u.voice=VZ;u.rate=ritmo(c);if(/^rép/.test(t))u.pitch=.7;
  if(i===0)u.onstart=()=>{if(fechada||antiga())return;
   if(o.prazo69&&!o.prazo69()){fechada=true;cala();o.falhou();return}
   soou=true;setTimeout(()=>{if(fechada||antiga())return;fechada=true;ocup=performance.now();o.semfim&&o.semfim();if(vigia69&&o.nota69)para69('Voz sem fim')},(ndur(t,c)*2+3)*1000);if(vozMal){vozMal=0;aviso('')}const l=(performance.now()-t0)/1000;if(l<1.5){LAT=.7*LAT+.3*l;guarda('cp3-lat',LAT)}o.ini&&o.ini()};
  if(i===P.length-1)u.onend=()=>{
    // O GPS já pode ter voltado. Libertar apenas a reserva deste aviso.
    if(!fechada&&o.avisoGPS&&ger===geracao&&ocup===reserva)ocup=performance.now();
    if(fechada||antiga())return;fechada=true;ocup=performance.now();o.fim&&o.fim(Math.max(0,k.rabo-.2))};
  u.onerror=()=>{
    if(fechada||antiga())return;
    ocup=performance.now();
    // Se nem começou, a vigilância normal trata da nova tentativa.
    if(vigia69&&o.nota69){fechada=true;o.falhou();para69('Som interrompido');return}
    if(!soou||!o.falhou)return;
    fechada=true;
    // Cortada a meio: repete se ainda chega a tempo. Senão fica o aviso no ecrã e um sinal.
    if(!o.de2&&o.util&&aindaServe(o)){fala(t,MAXIMO,Object.assign({},o,{de2:1}));return}
    o.falhou();vozMal=1;if(M){aviso('Voz interrompida');bip()}
  };
  if(P.length===1&&!o.de2){let ti=0;const g0=geracao,s0=u.onstart,e0=u.onend;u.onstart=q=>{ti=performance.now();s0&&s0(q)};u.onend=q=>{if(ti&&!fechada&&!antiga()&&g0===geracao)aprende(ptw(x).length,c,(performance.now()-ti)/1000);e0&&e0(q)}}   /* v15: aprende a rapidez real desta voz */
  try{speechSynthesis.speak(u)}catch(e){u.onerror()}})}
const aindaServe=o=>!o.util||o.util();
// um só toque, grave: falhou uma nota. O alarme de saída da rota são três, agudos.
function bip(){try{if(AX){const t=AX.currentTime,o=AX.createOscillator(),g=AX.createGain();o.type='square';o.frequency.value=330;g.gain.setValueAtTime(.4,t);g.gain.setValueAtTime(0,t+.35);o.connect(g).connect(AX.destination);o.start(t);o.stop(t+.4)}}catch(e){}navigator.vibrate&&navigator.vibrate(400)}
let geracao=0;const cala=()=>{geracao++;pendente69=null;calib=0;try{speechSynthesis.cancel()}catch(e){}ocup=0};
// som quase inaudível: mantém o Bluetooth do intercomunicador acordado (senão come a primeira sílaba)
let AX=null;const acorda=()=>{try{if(!AX){AX=new (window.AudioContext||window.webkitAudioContext)();const o=AX.createOscillator(),g=AX.createGain();o.frequency.value=55;g.gain.value=.004;o.connect(g).connect(AX.destination);o.start()}AX.resume()}catch(e){}};
const adorme=()=>{try{AX&&AX.suspend()}catch(e){}};
// Uma única reserva. Um pedido que termine depois de sair não pode ficar activo.
let WL=null,pedidoWL=null,epocaWL=0,manterWL=false,suspensa=false;
let sEsc=null,tRet=0,gps28=false,retorno28=false,aviso28=null,alarme28=0;
const falhaWL=()=>{const f=$('wl28');if(f)f.hidden=!M||!!WL||!!pedidoWL||document.hidden};
function ecOff(){
  manterWL=false;epocaWL++;pedidoWL=null;
  const l=WL;WL=null;
  if(l)Promise.resolve(l.release()).catch(()=>{});
  falhaWL();
}
function ecOn(){
  manterWL=true;
  if(document.hidden||WL||pedidoWL)return;
  const g=++epocaWL;
  pedidoWL=Promise.resolve().then(()=>navigator.wakeLock.request('screen')).then(l=>{
    if(g!==epocaWL||document.hidden||!manterWL)return l.release();
    WL=l;
    l.addEventListener('release',()=>{
      if(WL!==l)return;
      WL=null;falhaWL();if(M)acende();
    },{once:true});
  }).catch(()=>{}).finally(()=>{
    if(g===epocaWL){pedidoWL=null;falhaWL();if(M&&!WL)acende();}
  });
  falhaWL();return pedidoWL;
}
// Este aviso não ocupa o relógio nem a calibração das notas. A nota interrompe-o.
function interrompeAviso(){
  if(!aviso28)return;
  aviso28=null;clearTimeout(alarme28);
  try{speechSynthesis.cancel()}catch(e){}
}
function duvidas28(){
  // Uma nota em curso pode ter sido cortada. Uma nota começada já de volta não conta.
  const duvidas=sEsc?.prev||new Set();
  if(!gps28&&sEsc){
    for(const g of sEsc.pendentes.concat(VO.voz.slice(sEsc.de,sEsc.fim)))
      if(g.perdida||g.i==null||g.i<sEsc.ate)duvidas.add(g.n);
    // A primeira localização após a pausa pode ter registado omissões só agora.
    for(const g of VO.voz.slice(sEsc.fim))if(g.perdida&&g.t<=sEsc.ate+4000)duvidas.add(g.n)
  }
  return duvidas
}
function avisaRetoma(){
  if(!(gps28||retorno28)||!M||document.hidden||fora.on||!TTS||performance.now()<ocup||
    speechSynthesis.speaking||speechSynthesis.pending||!/^pt(?:[-_]|$)/i.test(VZ?.lang||''))return;
  // Ao voltar, espera pela primeira posição para saber que notas ficaram para trás com a página escondida
  if(retorno28&&sEsc&&(!(fix?.t>tRet)||duvida())&&Date.now()-tRet<4000)return;
  const n=duvidas28().size,texto=gps28?'Sem posição GPS':n?(n===1?'De volta. Pode ter falhado uma nota':`De volta. Podem ter falhado ${n} notas`):'Página retomada';sEsc=null;
  gps28=retorno28=false;
  try{
    const u=aviso28=new SpeechSynthesisUtterance(texto);
    u.voice=VZ;u.lang=VZ.lang;u.rate=ritmo(NORMAL);
    u.onend=u.onerror=()=>{if(aviso28===u){clearTimeout(alarme28);aviso28=null}};
    alarme28=setTimeout(interrompeAviso,4000);speechSynthesis.speak(u);
  }catch(e){interrompeAviso()}
}
function suspende28(){
  if(suspensa)return;
  suspensa=true;interrompeAviso();paraResposta69();pedida69=null;
  if(vigia69)para69('Chamada ou página oculta');
  if(M&&!vigia69)sEsc={de:VO.voz.length,pendentes:VO.voz.filter(g=>!g.x&&!g.perdida&&g.f==null),prev:retorno28?duvidas28():null};
  retorno28=false;
  if(cont!==null&&!M)cancela();
  if(M){claro();desarmaFim()}
  if(manterWL){ecOff();manterWL=true}
}
function retoma28(){
  if(document.hidden||!suspensa)return;
  suspensa=false;
  if(manterWL||M||APP.anda)ecOn();
  if(M){acorda();if(vigia69){sEsc=null;vigia69.parar(vigia69.pausa,apos69=Date.now());acende();alertaPausa69();return}retorno28=true;tRet=Date.now();
    if(sEsc){sEsc.ate=tRet-VO.ini;sEsc.fim=VO.voz.length}
    acende()}
}
document.addEventListener('visibilitychange',()=>document.hidden?suspende28():retoma28());
addEventListener('pagehide',suspende28);addEventListener('pageshow',retoma28);
// Pedido 69. A pausa trava o leitor, mas conserva o registo GPS e as notas na mesma passagem.
let pendente69=null,apos69=0,vigia69=null,previa69=null,resposta69=null,pedida69=null;
const fundo69=()=>M==='gps'&&APP.recce69?.()===false;
const pausa69=()=>!!vigia69?.pausa;
function corta69(V,g,codigo){
 if(g.x||g.perdida||g.f!=null)return;
 g.x=codigo;APP.corte69?.(V,g)
}
function limpaVoz69(){
 if(VO)for(const g of VO.voz)if(g.f==null&&!g.x&&!g.perdida)corta69(VO,g,2);
 cala()
}
function situa69(){
 return {visivel:!document.hidden,tm:fix?.tm,dv:duvida(),fora:fora.on,contra:contra.on}
}
function alertaPausa69(){
 const a=$('av');a.hidden=false;
 if(!$('retomar69')){
  const texto=document.createElement('span'),b=document.createElement('button');
  texto.id='causa69';b.id='retomar69';b.textContent='Retomar';
  b.onclick=()=>{
   if(!vigia69?.retomar(situa69()))return;
   aviso('');cala();s=fix.s;anc=null;salta();acende()
  };
  a.replaceChildren(texto,b);acende()
 }
 const q=situa69(),estado=q.dv||q.fora&&'Fora da rota'||q.contra&&'Sentido contrário'||q.tm<=apos69&&'Aguarda GPS'||'';
 const texto='Notas em pausa · '+vigia69.pausa+'. '+(estado?estado+'.':'Confirma o som e retoma.');
 const bt=$('retomar69');bt.disabled=!!estado;bt.textContent=estado?'Espera pela posição':'Retomar';
 if($('causa69').textContent!==texto)$('causa69').textContent=texto
}
function para69(motivo){
 if(!vigia69||!VO)return;
 const nova=!pausa69();
 vigia69.parar(motivo,apos69=Date.now());
 delete $('and').dataset.alerta69;
 gps28=retorno28=false;
 if(nova){limpaVoz69();bip()}
 alertaPausa69()
}
function sinal69(a,dv){
 if(pausa69()){alertaPausa69();return}
 pendente69?.();
 const el=$('and'),k=vigia69.passo(a,{dv,fora:fora.on||dv==='Fora do caminho',contra:contra.on});
 if(!k.frase){
  if(el.dataset.alerta69){delete el.dataset.alerta69;aviso('');cala()}
  return
 }
 el.dataset.alerta69=k.cor;
 const frase=k.frase+' · notas paradas';
 if($('av').textContent!==frase||$('av').hidden)aviso(frase);
 if(k.dizer){
  limpaVoz69();bip();
  fala(k.frase+', notas paradas',NORMAL,{avisoGPS:1,morta:()=>!vigia69||pausa69()||!el.dataset.alerta69})
 }
}
function paraResposta69(){
 if(!resposta69)return;
 resposta69=null;try{speechSynthesis.cancel()}catch(e){}
}
APP.responde69=texto=>{
 if(!TTS||!VO||!APP.recce69?.()||document.hidden)return false;
 pedida69={V:VO,texto,ate:performance.now()+4000};return true
};
function responde69(){
 if(!pedida69)return;
 const {V,texto,ate}=pedida69;
 if(V!==VO||document.hidden||performance.now()>=ate){pedida69=null;return}
 if(duvida()||fora.on||contra.on||calado||aviso28||performance.now()<ocup||speechSynthesis.speaking||speechSynthesis.pending)return;
 pedida69=null;
 const u=resposta69=new SpeechSynthesisUtterance(texto);
 u.lang='pt-PT';if(VZ)u.voice=VZ;u.rate=ritmo(NORMAL);
 u.onend=u.onerror=()=>{if(resposta69===u)resposta69=null};
 try{speechSynthesis.speak(u)}catch(e){resposta69=null}
}
function util69(e,c,lat=LAT){
 return !pausa69()&&!fix?.borda69&&!document.hidden&&!duvida()&&!fora.on&&!contra.on&&
 (e[9]?.apos?cabe60(e,c):Avisos69.cabe(Math.max(s,fix?.s??s),ate57(e),eta(ate57(e)),eta(e[6]),ndur(e[0],c),lat))
}

// ---------- estado ----------
/* v24: alarme de saída da rota (cruzamento falhado). Só conta depois de teres estado na rota; >25 m durante 2 s com GPS bom; volta abaixo de 15 m.
   Medido nas 6 voltas de 27/12: nenhum falso alarme a meio do troço. */
const LONGE=25,PERTO=15,DURA=2000,REPETE=8000;let fora={dentro:0,desde:0,on:0,dito:0,d:0};
/* 31/12/2026 (Valter: abriu a Irmandade no fim, sem a pôr em inverso; a contagem começou e não disse nada): no fim da rota o botão passa a oferecer o sentido inverso, e a andar ao contrário avisa em vez de se calar */
let noFim=false,contra={on:0,ext:0,dito:0};let sUlt=0,dmin=null,pode='',anc=null;let r=null,M=null,watch=null,s=0,v=0,kf=1,fix=null,it=0,ult=-1,VO=null,tick=null,cont=null,prox=null;
const ix=x=>Math.max(0,Math.min(r.d.length-1,Math.round(x/r.d.at(-1)*(r.d.length-1))));
const Tq=x=>{const i=ix(x);return r.T[Math.min(i,r.T.length-1)]};
// Em andamento. Se há dois ramos próximos, a projecção mais próxima pode saltar a curva.
function ramo(x,y,a,b,c,tm){
 const base=proj(x,y,a,b),[d,q]=base,dt=(tm-fix?.tm)/1000,vel=c.speed,ultimo=ultXY.at(-1);
 if(!ultimo||!(dt>0&&dt<=2.5&&fix.d<=LONGE&&d<=LONGE&&c.accuracy<=25&&fix.acc<=25&&Number.isFinite(vel)&&vel>1.5)||fora.on)return base;
 const andou=vel*dt,delta=Math.hypot(x-ultimo[0],y-ultimo[1]);
 const az=Number.isFinite(c.heading)&&c.heading>=0?c.heading*KO:delta>=3?Math.atan2(x-ultimo[0],y-ultimo[1]):null;
 const dir=i=>{const [u,w]=r.x[Math.max(0,i-1)],[h,j]=r.x[Math.min(r.x.length-1,i+1)];return Math.atan2(h-u,j-w)};
 const rumo=i=>az===null?0:Math.cos(az-dir(i));
 // Se o rumo confirma o recuo, conservar o reconhecimento do sentido contrário.
 const inv=contra.on||q<fix.s&&fix.s-q<=andou+5&&d<=3&&rumo(ix(fix.s))<-.7&&rumo(ix(fix.s+andou))<-.7&&rumo(ix(q))<-.7;
 const alvo=(fix.guiaR??fix.s)+(inv?-andou:andou);
 if(Math.abs(q-alvo)<=2.5)return fix.guiaR!=null&&delta<.5*andou?[d,q,alvo]:base;
 if(fix.guiaR==null&&delta>.5*andou&&Math.abs(q-alvo)<20&&Math.cos(dir(ix(q))-dir(ix(alvo)))>.5)return base;
 // A previsão desempata as projecções. A posição vem sempre de um segmento medido.
 let melhor=Infinity,par=base;
 for(let i=Math.max(1,a);i<Math.min(r.x.length,b);i++){
  const [erro,t]=proj(x,y,i,i+1);
  if(erro>LONGE)continue;
  const sentido=rumo(i)*(inv?-1:1),desl=Math.abs(t-alvo);
  const custo=erro+1.25*desl+1-sentido;
  if(custo<melhor){melhor=custo;par=[erro,t,desl<4?alvo:null]}
 }
 return par[0]<=Math.max(4,c.accuracy+1)||Math.abs(q-fix.s)>andou+12?par:base
}
function proj(x,y,a,b){let bd=1e9,bs=0;for(let i=Math.max(1,a);i<Math.min(r.x.length,b);i++){const p=r.x[i-1],q=r.x[i],dx=q[0]-p[0],dy=q[1]-p[1],L=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-p[0])*dx+(y-p[1])*dy)/L)),d=Math.hypot(x-p[0]-t*dx,y-p[1]-t*dy);if(d<bd){bd=d;bs=r.d[i-1]+t*(r.d[i]-r.d[i-1])}}return[bd,bs]}
/* Auditoria de 01/01/2027. Só se dão notas com uma posição medida há pouco, precisa e em cima da rota; na dúvida cala-se e diz porquê.
   Nas voltas do Valter o GPS chega de segundo a segundo, com ±4 m e a menos de 10 m da linha: estes limites só se atingem quando algo corre mal. */
const SILENCIO=2000,IMPRECISO=35;let primeira=null,boa=null,calado=null,ultXY=[],passe=null,soltaV=null;
const duvida=()=>!fix||Date.now()-fix.tm>SILENCIO?'Sem GPS':!Number.isFinite(fix.acc)||fix.acc>IMPRECISO?'GPS fraco':fix.d>LONGE?'Fora do caminho':desvio>=3?'Confirma o caminho':'';
/* Auditoria 2: um caminho paralelo a 12 m recebia as notas deste. Nas voltas do Valter nunca houve três posições boas seguidas a mais de 10 m da linha. */
let desvio=0;
// todas as vezes que a rota passa neste sítio, cada uma com a sua distância
function passagens(x,y,lim=LONGE){const P=[];let m=null;for(let i=1;i<r.x.length;i++){const p=r.x[i-1],q=r.x[i],dx=q[0]-p[0],dy=q[1]-p[1],L=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-p[0])*dx+(y-p[1])*dy)/L)),d=Math.hypot(x-p[0]-t*dx,y-p[1]-t*dy);
  if(d>=lim)continue;const c=r.d[i-1]+t*(r.d[i]-r.d[i-1]);if(m&&c-m.f<40){m.f=c;if(d<m.d){m.d=d;m.s=c}}else P.push(m={d,s:c,f:c})}return P}
// depois de perder a linha: só uma passagem a que o carro pudesse ter chegado (45 m/s) e, entre iguais, a mais perto de onde ia
function retomaEm(x,y,ag){const alc=boa?45*(ag-boa.t)/1000+PERTO:1/0,P=passagens(x,y).filter(c=>!boa||Math.abs(c.s-boa.s)<=alc);if(!P.length)return null;const m=Math.min(...P.map(c=>c.d)),c=P.filter(c=>c.d<=m+8).sort((a,b)=>boa?Math.abs(a.s-boa.s)-Math.abs(b.s-boa.s):a.d-b.d)[0];return[c.d,c.s]}
const vpr=x=>Math.max(3,r.vp[Math.min(ix(x),r.vp.length-1)]/3.6);
const xy=c=>[(c.longitude-r.p[0][1])*r.k[0],(c.latitude-r.p[0][0])*r.k[1]];
// segundos até ao ponto x, à velocidade REAL: o andamento da simulação (onde se trava e acelera) multiplicado pelo teu ritmo
const eta=x=>x<=s?0:v<1.5?(x-s)/1.5:Math.max((Tq(x)-Tq(s))/Math.max(.25,kf),(x-s)/45);
// ---------- início ----------
function inicio(){M=null;largaGPS();APP.volta()}
// apagar pede dois toques; passados 3 s volta ao normal
function duplo(b,f){const x=b.textContent;let h=0;b.classList.remove('c');b.onclick=()=>{if(b.classList.contains('c')){clearTimeout(h);f();return}b.classList.add('c');b.textContent='Confirmar';h=setTimeout(()=>{b.classList.remove('c');b.textContent=x},3000)}}
function abre(q){r=q;noFim=false;APP.noFim&&APP.noFim(false);piso(PISO);s=0;v=0;kf=1;fix=null;ecra('pro');$('pn').textContent=r.nome||r.n;$('gps').textContent='À procura do GPS…';$('gps').className='';$('gp2').textContent='';dmin=null;passe=null;$('gp3').dataset.k='';pode='Ainda não há GPS. Espera uns segundos num sítio aberto.';$('bpr').classList.add('nao');$('gp3').textContent=AC?`Acerto da voz: ${v1(AC)} s (põe-se a zero no início)`:'';acorda();ecOn();pedeGPS();calibra();preso()}
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>piso(b.dataset.p));
let epPos=0,paradoNaPartida=null;
let caducaGPS=null;
function largaGPS(){clearTimeout(caducaGPS);caducaGPS=null;++epPos;paradoNaPartida=null;if(watch!=null)navigator.geolocation.clearWatch(watch);watch=null}
function pedeGPS(){largaGPS();if(!navigator.geolocation){$('gps').textContent='Este telemóvel não dá o GPS a esta página.';$('gps').className='mau';return}
 const ep=epPos;
 watch=navigator.geolocation.watchPosition(p=>{if(ep===epPos)leGPS(p)},e=>{if(ep!==epPos)return;clearTimeout(caducaGPS);paradoNaPartida=null;const t=e.code===1?'Sem autorização para a localização. Autoriza-a no Chrome e volta a entrar.':'Sem sinal de GPS. Vai para um sítio aberto.';if(!M){$('gps').textContent=t;$('gps').className='mau';pode=t;$('bpr').classList.add('nao')}else if(VO)VO.err.push([Date.now(),e.code])},{enableHighAccuracy:true,maximumAge:0,timeout:8000})}
// A rota passa aqui mais do que uma vez: quem sabe em que passagem vai é o piloto (auditoria, 01/01/2027)
function escolhePasse(P,c){const k=P.map(q=>Math.round(q.s/20)).join()+(c?'|'+Math.round(c.s/20):''),e=$('gp3');if(e.dataset.k===k)return;const tinha=e.dataset.k;e.dataset.k=k;if(!P.length){if(tinha)e.innerHTML='';return}
 e.innerHTML='<p class="es">A rota passa aqui '+P.length+' vezes. Em que ponto vais?</p>';for(const q of P){const n=r.ev.find(v=>ate57(v)>=q.s+5),b=document.createElement('button');b.className=c&&Math.abs(c.s-q.s)<1?'on':'';b.innerHTML='km '+km(q.s)+'<small></small>';b.lastChild.textContent=n?'a seguir: '+n[0].replace(/\s*\|\s*/g,' '):'sem mais notas';b.onclick=()=>{passe=q.s;e.dataset.k='';pode='Aguarda uma posição GPS para confirmar a passagem.';$('gp2').textContent=pode;$('bpr').classList.add('nao');navigator.vibrate&&navigator.vibrate(40);escolhePasse(P,q)};e.append(b)}}
// A projecção no último ponto pode tanto vir de passar a meta como de estar ao lado.
function naMeta(x,y,d,q){
 if(q<r.tot-(APP.recce69?.()?1e-6:3)||d>40)return false;
 // Com desvio confirmado, só fechar junto ao eixo da meta, mesmo se a leitura vier já depois.
 const limite=desvio>=3?7:LONGE;
 if(d<=limite)return true;
 const b=r.x.at(-1),a=r.x.at(-2),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);
 return l>0&&Math.abs((x-b[0])*dy-(y-b[1])*dx)<=limite*l
}
function leGPS(p){const c=p.coords,[x,y]=xy(c),ag=Date.now(),cru=(ag-p.timestamp)/1000;
 // Um ponto isolado com hora futura não deve envelhecer as posições seguintes.
 if(dmin!==null&&Math.abs(dmin)<=.7&&cru<-.7)return;
 if(dmin!==null&&dmin<-.7&&Math.abs(cru)<=.7)dmin=null;
 if(!Number.isFinite(cru)||M==='gps'&&dmin!==null&&cru-dmin>3)return;
 gps28=false;if(aviso28?.text==='Sem posição GPS')interrompeAviso();
 dmin=dmin==null?cru:Math.min(dmin,cru);const idade=Math.max(0,Math.min(3,dmin>=0&&dmin<=.7?cru:cru-dmin+.2));   // se a hora do telemóvel e a do GPS não batem, conta só a diferença entre leituras
 if(!M){const d0=Math.hypot(x,y);let [d,q]=proj(x,y,1,1e9);const boa=Number.isFinite(c.accuracy)&&c.accuracy>=0&&c.accuracy<=15;
 const recente=Number.isFinite(cru)&&cru-dmin<=SILENCIO/1000,certa=Math.abs(dmin)<=3;   // a hora do telemóvel e a do GPS podem não bater: conta a diferença para a leitura mais fresca
 const arranque=APP.anda?(paradoNaPartida??=Guia.chegada(r.p[0],null))({
   lat:c.latitude,lon:c.longitude,t:p.timestamp+(dmin>=0&&dmin<=.7?0:dmin*1000),precisao:c.accuracy,velocidade:c.speed
 }):true;
 $('gps').className=boa?'bom':'mau';$('gps').textContent=`GPS ±${Math.round(c.accuracy)} m`+(boa?'':' · espera que melhore');const perto=(d0>=40||!APP.anda)&&d<40?passagens(x,y,40).filter(c=>c.d<=d+10):[];
 const PS=d0>=40?perto:perto.filter(c=>c.s<=r.tot-60);
 // Uma passagem intermédia ainda pode estar ao lado da partida, mesmo depois de excluir a meta.
 if(perto.length>PS.length&&PS.length===1&&PS[0].s>=60)PS.unshift({s:0,d:d0});
 const varias=PS.length>1,esc_=varias&&passe!=null&&PS.find(c=>Math.abs(c.s-passe)<60);if(esc_)q=esc_.s;noFim=(!varias&&d0>=40||!!esc_)&&d<40&&(q>r.tot-60||!r.ev.some(e=>ate57(e)>=q+5));escolhePasse(varias?PS:[],esc_);APP.noFim&&APP.noFim(noFim);$('gp2').textContent=varias&&!esc_?'':noFim?'Estás no fim desta rota, não na partida.':d0<40&&!esc_?'Estás na partida.':d<40?`Estás no troço, no km ${km(q)}. As notas começam daí.`:`Estás a ${d0>=1000?(d0/1000).toFixed(1).replace('.',',')+' km':Math.round(d0/10)*10+' m'} da partida.`;fix={t:ag-Math.max(0,cru-dmin)*1000,tm:ag-Math.max(0,cru-dmin)*1000,s:d<40&&(d0>=40||esc_)?q:0,medida69:q,d:Math.min(d,d0),acc:c.accuracy};
 pode=noFim?'Estás no fim desta rota, não na partida.':!certa?`O GPS chega atrasado ou a hora do telemóvel está errada (${Math.round(Math.abs(dmin))} s). Liga a hora automática nas definições.`:!recente?'Espera uma posição GPS recente.':varias&&!esc_?'Escolhe primeiro em que passagem vais.':!boa?'Espera que a precisão do GPS melhore.':
      !arranque?'Pára na partida e aguarda GPS estável.':d<40||d0<40?'':'Estás fora do troço. Não posso dar as notas daqui.';
 if(APP.anda)$('gp2').textContent=pode||'Na partida, carro parado.';
 $('bpr').classList.toggle('nao',!!pode);
 // O silêncio do receptor pode não chamar a função de erro.
 clearTimeout(caducaGPS);
 caducaGPS=setTimeout(()=>{
   caducaGPS=null;if(M||$('pro').hidden)return;
   paradoNaPartida=null;noFim=false;APP.noFim&&APP.noFim(false);
   pode='O GPS deixou de dar posição. Espera que volte.';
   $('gps').textContent=pode;$('gps').className='mau';$('gp2').textContent='';$('bpr').classList.add('nao')
 },Math.max(1,3001-(ag-fix.t)));return}
 if(M!=='gps')return;
 const real=Math.max(0,cru-dmin),tm=ag-real*1000,prec=Number.isFinite(c.accuracy)&&c.accuracy>=0&&c.accuracy<=25;
 const i=ix(s),jan=Math.max(60,v*5);
 // Limitar a retoma distante enquanto há velocidade e leituras seguidas.
 const dtR=(tm-fix?.tm)/1000,limR=dtR>0&&dtR<=2.5&&Number.isFinite(c.speed)&&c.speed>=0?
  (fix.limR??fix.s)+Math.max(v,c.speed)*dtR*1.25:Infinity;
 let [d,q,guiaR]=ramo(x,y,i-15,i+Math.ceil(jan/2),c,tm);
 // A primeira boa leitura após GPS fraco pode exceder o último segmento da janela.
 // Só prolongar uma recta contínua se houver uma única passagem junto ao eixo.
 const ponta=i+Math.ceil(jan/2)-1;
 if(fix?.acc>IMPRECISO&&prec&&c.accuracy<=10&&!fora.on&&!contra.on&&ponta>0&&ponta<r.d.length-1&&
    d>1&&d<=40&&Math.abs(q-r.d[ponta])<1e-6&&boa&&tm>boa.t){
   const ps=passagens(x,y,10);
   if(ps.length===1&&ps[0].d<=1&&ps[0].s>q&&ps[0].s<=Math.min(q+40,boa.s+45*(tm-boa.t)/1000+PERTO)){
     const a=r.x[ponta-1],b=r.x[ponta],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);
     let recta=l>0;
     for(let j=ponta+1;recta&&j<r.x.length&&r.d[j-1]<ps[0].s;j++){
       const u=r.x[j][0]-r.x[j-1][0],v=r.x[j][1]-r.x[j-1][1];
       recta=dx*u+dy*v>.995*l*Math.hypot(u,v)
     }
     if(recta){d=ps[0].d;q=ps[0].s;guiaR=undefined}
   }
 }
 if(d>40){const g=prec?retomaEm(x,y,tm):null;if(g&&g[1]<=limR+PERTO){
 // Se o GPS reaparecer já na meta, podem não caber três leituras antes de passar.
 // Exigir proximidade, precisão e uma distância possível no tempo decorrido (45 m/s).
 // Se a primeira for imprecisa, esperar pela seguinte enquanto continuar junto à meta.
 const meta=g[1]>=r.tot-3&&!contra.on&&!fora.on&&
   (prox?.meta||fix&&ag-fix.t>3000&&fix.d<=LONGE&&g[0]<PERTO);
 prox={s:g[1],n:prox&&Math.abs(g[1]-prox.s)<80?prox.n+1:1,meta};
 // Depois de uma falta de sinal (chamada, túnel), bastam duas posições boas num sítio que a rota só usa uma vez.
 const precisas=boa&&tm-boa.t>3000&&g[0]<PERTO&&c.accuracy<=15&&passagens(x,y).length===1?2:3;
 if(prox.n>=precisas||meta&&c.accuracy<=15){[d,q]=g;prox=null;s=q;contra={on:0,ext:q,dito:0};salta()}}}else prox=null;
 // Sem velocidade do receptor, conta-se o que se andou no terreno, seja para a frente ou para trás.
 ultXY.push([x,y,tm]);while(ultXY.length>1&&ultXY[0][2]<tm-3200)ultXY.shift();
 let vs=c.speed;if(vs==null||vs<0||isNaN(vs)){const a=ultXY[0],dt=(tm-a[2])/1000,m=Math.hypot(x-a[0],y-a[1]);vs=dt>.3?(m>Math.max(3,Math.min(10,(c.accuracy||5)*.6))?m/dt:0):v}
 v=vs;const nx=q+(vs>1.5?vpr(q)*(kf+=(Math.max(.25,Math.min(1.5,vs/vpr(q)))-kf)*.4):vs)*idade;   // ritmo = velocidade real / prevista NO MESMO PONTO
 APP.fix50?.(VO,cru,c.speed);
 VO.fix.push([ag-VO.ini,+c.latitude.toFixed(6),+c.longitude.toFixed(6),Math.round(c.accuracy),+vs.toFixed(1),c.heading==null||isNaN(c.heading)?null:Math.round(c.heading),Math.round(q),Math.round(d),+idade.toFixed(1)]);
 // Evitar que 10,000000000000002 m conte como desvio acima dos 10 m.
 if(d>10+1e-8&&c.accuracy<=10)desvio++;else if(d<=7)desvio=0;// No extremo da janela a projecção pode ficar atrás do carro após GPS fraco.
 const j69=i+Math.ceil(jan/2)-1;
 const borda69=j69<r.d.length-1&&q>=r.d[j69]-1e-6&&d>1e-6&&
   (x-r.x[j69][0])*(r.x[j69+1][0]-r.x[j69][0])+(y-r.x[j69][1])*(r.x[j69+1][1]-r.x[j69][1])>1e-6;
 fix={t:ag,tm,s:q,d,borda69,guiaR,limR:d<=LONGE?q:limR,acc:c.accuracy,meta:naMeta(x,y,d,q)};if(prec&&d<=LONGE)boa={t:tm,s:q};confere(d,c.accuracy);sentido(q,d,c.accuracy);
 pendente69?.();APP.ponto69?.(VO,{tm,s:q,d,acc:c.accuracy,v:vs,ruim:!!(duvida()||fora.on||contra.on||pausa69()||borda69)});
 if(fora.on){sinal('mau','Fora');aviso(`Fora da rota: ${d<100?Math.round(d):Math.round(d/10)*10} m`);return}
 if(d>40||duvida()&&duvida()!=='Confirma o caminho'){sinal('mau',d>LONGE||desvio>=3?'Fora':`GPS ±${Math.round(c.accuracy)} m`);return}if(contra.on)aviso('Vais em sentido contrário');else if(!calado)aviso('');
 if(nx>s||s-nx>25)s=nx;else s=s*.6+nx*.4;   // pequenas diferenças acertam-se devagar, para não andar aos saltos
 sinal(desvio<3&&c.accuracy<=15?'bom':'mau',desvio<3?`GPS ±${Math.round(c.accuracy)} m`:'Fora')}
function apita(){try{if(AX){const t=AX.currentTime;for(let k=0;k<3;k++){const o=AX.createOscillator(),g=AX.createGain();o.type='square';o.frequency.value=880;g.gain.setValueAtTime(.5,t+k*.22);g.gain.setValueAtTime(0,t+k*.22+.14);o.connect(g).connect(AX.destination);o.start(t+k*.22);o.stop(t+k*.22+.16)}}}catch(e){}navigator.vibrate&&navigator.vibrate([300,100,300])}
function alarme(){if(vigia69)return;const agora=Date.now();fora.dito=agora;apita();cala();const g=geracao;setTimeout(()=>{if(g===geracao&&fora.on)fala('Atenção, fora da rota',NORMAL)},700)}
function confere(d,acc){const agora=Date.now();
 if(d<PERTO){fora.dentro=1;fora.desde=0;if(fora.on){fora.on=0;if(!vigia69){aviso('');cala();fala('De volta à rota',NORMAL)}VO.fora[VO.fora.length-1].push(agora-VO.ini);salta()}return}
 if(!fora.dentro)return;
 if(!fora.on){if(d<=LONGE){fora.desde=0;return}if(acc>25)return;   // GPS fraco não dispara o alarme
  fora.desde=fora.desde||agora;if(agora-fora.desde<DURA)return;fora.on=1;VO.fora.push([agora-VO.ini,Math.round(s),Math.round(d)]);alarme()}
 else{if(d<LONGE&&d<=fora.d)return;if(agora-fora.dito>=REPETE)alarme()}
 fora.d=d}
function sentido(q,d,acc){if(d>LONGE||acc>25||fora.on)return;const ag=Date.now();
 if(!contra.on){contra.ext=Math.max(contra.ext,q);if(q>contra.ext-30||v<3)return;contra.on=1;contra.ext=q}
 else{contra.ext=Math.min(contra.ext,q);if(q>contra.ext+15){contra={on:0,ext:q,dito:0};aviso('');salta();return}}
 if(!vigia69&&ag-contra.dito>=REPETE){contra.dito=ag;apita();cala();const g=geracao;setTimeout(()=>{if(g===geracao&&contra.on)fala('Atenção, sentido contrário',NORMAL)},700)}}
const sinal=(k,t)=>{$('sg').className=k;$('sg').textContent=t};const aviso=t=>{if(pausa69())return;$('av').hidden=!t;$('av').textContent=t;if(t)acende()};
/* especial em notas: ecrã todo preto (com o ecrã apagado no botão o Android pára o GPS e a voz). Um toque mostra a nota 6 s; um aviso acende-o; no fim acende sozinho. */
let PR=0,protegerAte=0;
const claro=()=>{clearTimeout(PR);const tapado=!$('preto').hidden;$('preto').hidden=true;$('and').inert=false;
  if(tapado&&M&&!$('and').hidden)mostra()
};
function escurece(){
  clearTimeout(PR);
  if(!M||APP.preto===false||$('and').hidden||document.hidden)return;
  if(!WL||!$('av').hidden||$('sai').classList.contains('c')){
    PR=setTimeout(escurece,4000);return;
  }
  $('and').inert=true;$('preto').hidden=false;
}
function acende(){claro();if(M&&!document.hidden)PR=setTimeout(escurece,6000)}
function revelar(){protegerAte=performance.now()+250;desarmaFim();acende()}
$('preto').onclick=revelar;
$('preto').tabIndex=0;
$('preto').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();revelar()}};
$('and').addEventListener('pointerdown',()=>{if(M)acende()});
$('and').addEventListener('click',e=>{
  if(!$('preto').hidden||!$('cd').hidden||performance.now()<protegerAte){
    e.stopImmediatePropagation();e.preventDefault();return;
  }
  // 31/12/2026 (Valter): um toque acende, outro volta a apagar. Os botões continuam a ser botões
  if(M&&!e.target.closest('button'))escurece();
},true);
// Retroceder no preto só mostra a nota. Não arma a saída por baixo do ecrã.
const preso=()=>{try{history.pushState({cp:1},'')}catch(e){}};
addEventListener('popstate',()=>{if(!$('cd').hidden&&!M){cancela();return}if(M){preso();if(!$('preto').hidden){revelar();return}if(!$('cd').hidden)return;acende();$('sai').click();return}APP.atras&&APP.atras()});
// ---------- partida ----------
$('bpr').onclick=()=>{if(noFim&&APP.inverte&&APP.inverte())return;if(!pode&&fix&&Date.now()-fix.t>3000)pode='O GPS deixou de dar posição. Espera que volte.';if(pode){$('gps').textContent=pode;$('gps').className='mau';$('gp2').textContent='';navigator.vibrate&&navigator.vibrate([80,60,80]);return}parte('gps')};
function parte(m){if(M||cont!==null||document.hidden||$('pro').hidden)return;desarmaFim();protegerAte=0;$('cdx').hidden=false;$('pro').classList.remove('n');preso();acorda();ecOn();cala();
 clearTimeout(caducaGPS);caducaGPS=null;s=fix?fix.s:0;ecra('and');cur=-1;it=0;ult=-1;salta();botoes();aviso('');sinal('bom','GPS');mostra();
 const W=[['cinco','5'],['quatro','4'],['três','3'],['dois','2'],['um','1'],['vai','VAI']];let k=0;
 const g=geracao;
 const passo=()=>{
   if(g!==geracao||M)return;
   if(document.hidden||k===W.length-1&&m==='gps'&&(!fix||Date.now()-fix.t>3000||pode||fix.acc>15))return cancela();
   const w=W[k++];$('cd').hidden=false;$('cdn').textContent=w[1];
   $('cdn').style.fontSize=w[1].length>1?'min(34vw,60vh)':'';
   fala(w[0],NORMAL,{morta:()=>g!==geracao||k<W.length&&$('cd').hidden});
   if(k<W.length){cont=setTimeout(passo,1000);return}
   $('cdx').hidden=true;anda(m);falhaWL();
   cont=setTimeout(()=>{cont=null;$('cd').hidden=true;escurece()},700);
 };
 $('cdx').onclick=cancela;
 // Uma curva logo à saída já não cabe depois do «vai»: diz-se antes da contagem (auditoria, 01/01/2027)
 const e1=m==='gps'&&r.ev[it],ja=e1&&(!e1[9]?.apos||s>=e1[5])&&ate57(e1)>=s&&r.T[Math.min(r.T.length-1,ix(e1[2]))]-r.T[Math.min(r.T.length-1,ix(s))]<ndur(e1[0],MAXIMO)+LAT+SEG;
 primeira=null;previa69=null;
 // Rota em que ainda não fizeste uma volta inteira: avisa antes da contagem (Valter, 01/01/2027)
 const nova=m==='gps'&&APP.porConfirmar?.(r.z,r.sd)?'Rota por confirmar. Vai devagar.':'';
 if(!ja&&!nova)return passo();
 const t=[nova,ja?'logo à partida, '+e1[0].replace(/^\d+, /,''):''].filter(Boolean).join(' ');if(!ja){$('cd').hidden=false;$('cdn').textContent=''}else{primeira=it++;ult=primeira;mostra();$('cd').hidden=false;$('cdn').textContent=''}
 const pre=previa69={};
 fala(t,NORMAL,{morta:()=>g!==geracao||$('cd').hidden,ini:()=>pre.i=true,fim:()=>pre.f=true,falhou:()=>pre.x=1,semfim:()=>pre.x=2});cont=setTimeout(passo,(ndur(t,NORMAL)+LAT+.4)*1000)}
function cancela(){
  if(M||$('cd').hidden)return;
  clearTimeout(cont);cont=null;$('cd').hidden=true;cala();APP.cancela()
}
const chaveP=V=>'c1-pend-'+V.ini+(V.u?'-'+V.u:'');
function anda(m){M=m;prox=null;contra={on:0,ext:0,dito:0};if(m==='gps')APP.partiu?.();fora={dentro:0,desde:0,on:0,dito:0,d:0};anc=null;v=0;kf=1;boa=fix&&fix.acc<=25?{t:fix.tm,s}:null;calado=null;desvio=0;ultXY=[];VO={app:'c1',cx:APP.caixa?.(),u:Math.random().toString(36).slice(2,6).padEnd(4,'0'),ff:r.ff,rota:r.n,z:r.z,sd:r.sd,piso:PISO,modo:m,ini:Date.now(),s0:Math.round(s),ac0:AC,fix:[],voz:[],err:[],ac:[],fora:[],ua:navigator.userAgent,cal:Object.assign({k:+KV.toFixed(3)},calDe()),lat:+LAT.toFixed(2)};vigia69=fundo69()?Avisos69.cria():null;
 if(m==='gps'){APP.inicio50?.(VO);APP.arranca69?.(VO,r,fix)}
 if(primeira!=null){
  const g={n:primeira,t:0,s:Math.round(s),v:0,eta:0,E:r.ev[primeira][1],antes:1};
  VO.voz.push(g);
  if(previa69?.i){g.i=0;APP.dita69?.(VO,g,r.ev[g.n])}
  if(previa69?.i&&previa69.f){g.f=0;g.sf=g.s}
  else {corta69(VO,g,previa69?.x||2);if(vigia69)para69('Nota de partida interrompida')}
  primeira=null
 }
 soltaV=null;if(navigator.locks)navigator.locks.request('volta-'+chaveP(VO),()=>new Promise(ok=>{soltaV=ok})).catch(()=>{});let ant=performance.now(),gr=0,par=0;clearInterval(tick);
 tick=setInterval(()=>{const a=performance.now(),dt=Math.min(1,(a-ant)/1000);ant=a;const vp=vpr(s);
  {const dv=duvida();if(!pausa69()&&v>.5&&!dv&&!fora.on&&!contra.on)s=Math.min(r.tot,s+(v>1.5?vp*kf:v)*dt);if(dv==='Sem GPS')sinal('mau',dv);if(vigia69)sinal69(a,dv);else cala161(dv)}
  if(a-gr>1000){gr=a;if((par=(par+1)%5)===0&&VO.modo==='gps')guarda(chaveP(VO),VO)}
  if(pausa69())return;
  if(ult>=0&&s<sUlt-60)salta();
  if(M==='gps'&&(!anc||Math.abs(s-anc[0])>8)){if(anc&&a-anc[1]>5000&&ult>=0&&it===ult+1&&ate57(r.ev[ult])>s+10)it=ult;anc=[s,a]}   // paragem de mais de 5 s: a nota que ainda não passaste volta a ser dita
  voz();responde69();if($('preto').hidden)mostra();
  // A estimativa entre leituras serve as notas. Confirmar a meta com uma posição medida.
  if(VO&&s>=r.tot-3&&fix?.meta&&Number.isFinite(fix.acc)&&fix.acc>=0&&fix.acc<=15&&Date.now()-fix.t<=3000&&!fora.on&&!contra.on)termina(true);
  else if(!vigia69)avisaRetoma()},100)}
// Calou-se: diz porquê, no ecrã e na voz, e volta a dizê-lo enquanto durar. Os alarmes de saída e de sentido contrário têm a vez.
function cala161(dv){const ag=Date.now();
 if(!dv||fora.on||contra.on){if(calado){const c=calado;calado=null;if(!fora.on&&!contra.on){aviso('');if(c.dito&&performance.now()>=ocup&&!document.hidden)fala(c.dv==='Confirma o caminho'?'De volta ao caminho':'GPS de volta',NORMAL)}}return}
 if(!calado)calado={de:ag,dito:0};calado.dv=dv;const t=dv+' · notas paradas';if($('av').textContent!==t||$('av').hidden)aviso(t);
 if(ag-calado.de<(dv==='Sem GPS'?1000:dv==='Confirma o caminho'?0:2500)||calado.dito&&ag-calado.dito<20000||document.hidden)return;
 calado.dito=ag;bip();const g=calado;fala(dv==='Confirma o caminho'?'Confirma o caminho, notas paradas':dv==='Fora do caminho'?'Posição incerta, notas paradas':dv+', notas paradas',NORMAL,{avisoGPS:1,morta:()=>calado!==g})}
// ---------- a voz: começa E segundos antes da travagem ----------
function salta(){
 const de=it;
 it=0;while(it<r.ev.length&&ate57(r.ev[it])<s+5)it++;ult=-1;
 // Uma relocalização pode passar por várias notas sem chegar ao ciclo de voz.
 if(VO&&it>de){
   const registadas=new Set(VO.voz.map(g=>g.n));
   for(let n=de;n<it;n++)if(ate57(r.ev[n])>=VO.s0+5&&!registadas.has(n))
     VO.voz.push({n,t:Date.now()-VO.ini,s:Math.round(s),perdida:1})
 }
}
function voz(){if(fora.on||contra.on||calado||duvida()||pausa69()||fix?.borda69||document.hidden)return;while(it<r.ev.length&&(M==='gps'?ate57(r.ev[it])<=Math.max(s,fix?.s??s):ate57(r.ev[it])<s-4)){VO.voz.push({n:it,t:Date.now()-VO.ini,s:Math.round(s),perdida:1});it++}
 const e=r.ev[it];if(!e)return;const oc=Math.max(0,(ocup-performance.now())/1000),x=eta(e[2]),trava=e[1]>0,av=LAT+SEG+AC+BASE,mn=ndur(e[0],MAXIMO);   // mn = o mínimo que a nota demora
 if(s<e[5]-(e[9]?.apos?0:Math.max(0,av)*v))return;if(trava?x>Math.max(e[1],mn+.1)+av:x>av&&eta(e[6])>mn+av)return;   // ponto de início validado; só antecipa se nem no máximo couber
 if(vigia69&&(oc>0||document.hidden||!resposta69&&TTS&&(speechSynthesis.speaking||speechSynthesis.pending)))return;
 if(oc>0&&x>mn+LAT)return;   // espera que acabe a anterior; se já aperta, fala logo a seguir
 let ha=(trava?x-SEG:eta(e[6]))-LAT-oc-AC-BASE;const n=r.ev[it+1];   // tempo que há: até à travagem e até ter de começar a nota seguinte
 if(n)ha=Math.min(ha,Math.max(eta(n[5]),eta(n[2])-(n[1]>0?ndur(n[0],MAXIMO):0))-2*LAT-.2-oc);
 const c=Math.max(NORMAL,Math.min(trava&&x<e[1]-.4?APERTO:MAXIMO,letras(e[0])/Math.max(.05,ha-.2)));
 if(M==='gps'&&!util69(e,c)){VO.voz.push({n:it++,t:Date.now()-VO.ini,s:Math.round(s),perdida:1});return}
 if(e[9]?.apos){
  if(oc>0)return;  // Não pôr na fila. Verificar de novo quando a voz ficar livre.
  if(!cabe60(e,c)){VO.voz.push({n:it++,t:Date.now()-VO.ini,s:Math.round(s),perdida:1});return}
 }
 const g={n:it,t:Date.now()-VO.ini,s:Math.round(s),v:Math.round(v*3.6),eta:+x.toFixed(1),E:e[1],ac:AC,c:+c.toFixed(1),r:+ritmo(c).toFixed(2)};VO.voz.push(g);const V=VO,ger=geracao;g.sU=s;sUlt=s;anc=[s,performance.now()];fala(e[0],c,{nota69:true,prazo69:M==='gps'?()=>util69(e,c,0):null,morta:()=>ger!==geracao||VO!==V,util:()=>!duvida()&&!fora.on&&!contra.on&&(e[9]?.apos?cabe60(e,MAXIMO):s<ate57(e)&&eta(e[6])>mn+.2),falhou:()=>corta69(V,g,1),semfim:()=>corta69(V,g,2),ini:()=>{g.i=Date.now()-V.ini;APP.dita69?.(V,g,e)},fim:q=>{const f=Date.now()-V.ini;APP.fim50?.(g,f);g.f=f-Math.round(q*1000);g.sf=Math.round(s)}});ult=it;it++}
// ---------- nota gigante + metros ----------
// converte o desenho da nota (caderno) para a letra do ecrã; mesma ordem, mesmos sinais
function sinais(h){const d=new DOMParser().parseFromString(h,'text/html').querySelector('svg'),E=[...d.children],U=E.filter(e=>e.tagName==='rect').map(e=>[+e.getAttribute('x')-1,+e.getAttribute('x')+ +e.getAttribute('width')+1]);
 return E.filter(e=>e.tagName!=='rect').map(e=>{const T=e.tagName==='text',m=T?null:e.getAttribute('d').match(/-?\d+(\.\d+)?/g),x=T?+e.getAttribute('x'):+m[0],c=e.getAttribute(T?'fill':'stroke'),k=(c==='#1B7F3B'?' g':c==='#C62828'?' r':'')+(U.some(u=>x>=u[0]&&x<=u[1])?' u':'');
  if(T){const w=e.textContent;return `<span class="i${c==='#1565C0'?' d':k}${/^[a-z2]/.test(w)&&w.length>2&&c!=='#1565C0'?' p':''}">${w}</span>`}
  const seta=/H/.test(e.getAttribute('d'))&&/M.*M/.test(e.getAttribute('d')),canto=/V/.test(e.getAttribute('d')),abre=!seta&&!canto&&+m[2]<+m[0];
  return `<span class="i${k}"><svg viewBox="0 0 ${seta?100:48} 74" fill="none" stroke="currentColor" stroke-width="13"><path d="${seta?'M4 37H92M62 8L94 37L62 66':canto?'M8 74V8H46':abre?'M42 6L8 37L42 68':'M6 6L40 37L6 68'}"/></svg></span>`}).join('')}
const montaR=r=>{r.k=[Math.cos(r.p[0][0]*KO)*111320,110540];r.x=r.p.map(q=>[(q[1]-r.p[0][1])*r.k[0],(q[0]-r.p[0][0])*r.k[1]]);r.d=[0];for(let i=1;i<r.x.length;i++)r.d.push(r.d[i-1]+2);const f=r.tot/r.d.at(-1);r.d=r.d.map(q=>q*f);r.T=[0];for(let i=1;i<r.vp.length;i++)r.T.push(r.T[i-1]+2/Math.max(1,r.vp[i-1]/3.6));r.Ts={};for(const p in r.vps){const T=[0],q=r.vps[p];for(let i=1;i<q.length;i++)T.push(T[i-1]+2/Math.max(1,q[i-1]/3.6));r.Ts[p]=T};const q=r;q.nt=q.tk.slice(1).map((t,k)=>{const e=q.ev.find(e=>!e[4]&&e[6]<=t[1]&&e[7]>=t[1]),px=q.tk[k+2];return{h:sinais(t[0]),s:t[1],f:e&&!(px&&px[1]<=e[7])?e[7]:t[1]}});q.nt.push({h:'<span class="i">Final</span>',s:q.tot,f:q.tot,z:1});return r};
let cur=-1;
function cabe(){const n=$('nota'),b=$('nb');let f=Math.min(300,b.clientHeight*.72,b.clientWidth*.62);for(;f>30;f*=.95){n.style.fontSize=f+'px';if(n.scrollWidth<=b.clientWidth&&n.scrollHeight<=b.clientHeight&&[...n.children].every(c=>c.offsetLeft+c.offsetWidth<=n.clientWidth+n.offsetLeft+2))break}}
function qual(){const L=r.nt;let k=L.findIndex(q=>s<=q.f+6);if(k<0)k=L.length-1;const e=ult>=0?r.ev[ult]:null;if(e&&!e[4]){const w=L.findIndex(q=>q.s>=e[6]);if(w>k)k=w}return k}   // muda quando passas a nota ou quando a voz diz a seguinte
function marca(){const k=qual();if(k===cur)return;cur=k;const L=r.nt;$('nota').innerHTML=L[k].h;$('idx').textContent=L[k].z?'Final':`Nota ${k+1}/${L.length-1}`;const m=innerWidth>innerHeight&&innerHeight<=620?Math.max(1,Math.floor((innerHeight-230)/50)):innerHeight>780?4:innerHeight>690?3:2;$('ls').innerHTML=L.slice(k+1,k+1+m).map(q=>`<div class="li"><div class="nt">${q.h}</div><span>${km(q.s)}</span></div>`).join('');document.querySelectorAll('.li .nt').forEach(e=>{const w=[...e.children].at(-1);const q=w.offsetLeft+w.offsetWidth-e.offsetLeft;if(q>e.clientWidth)e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*e.clientWidth/q*.98+'px'})}
const refaz=()=>{if(!$('and').hidden){cur=-1;mostra()}};addEventListener('resize',refaz);if(document.fonts){document.fonts.load('800 40px "Barlow Condensed"');document.fonts.ready.then(refaz)}
function mostra(){const c0=cur;marca();const d=r.nt[cur].s-s,a=d<5,nx=r.nt[cur+1],q=a?(nx?nx.s-s:-1):d,fm=x=>(x>=20?Math.round(x/10)*10:Math.round(x/5)*5)+' m',tx=q>=5?fm(q)+(a?'<small>seguinte</small>':''):'';if($('dist').innerHTML!==tx)$('dist').innerHTML=tx;$('dist').classList.toggle('seg',a);   /* v11: dentro da nota em curso, os metros até à nota SEGUINTE, a cinzento */$('kv').textContent=Math.round(v*3.6)+' km/h';$('kk').textContent='km '+km(s);$('tt').textContent=VO?mmss((Date.now()-VO.ini)/1000):'0:00';if(cur!==c0)cabe()}
function botoes(){const t=AC?`acerto ${v1(AC)} s`:'';$('mcs').textContent=AC>0?t:'';$('mts').textContent=AC<0?t:'';$('mcs').hidden=!(AC>0);$('mts').hidden=!(AC<0)}
const acerto=d=>{AC=Math.max(-2,Math.min(3,Math.round((AC+d)*2)/2));guarda('cp3-ac',AC);if(VO)VO.ac.push([Date.now()-VO.ini,AC]);botoes();navigator.vibrate&&navigator.vibrate(60)};$('mc').onclick=()=>acerto(.5);$('mt').onclick=()=>acerto(-.5);$('rep').onclick=()=>{
 if(ult<0||performance.now()<=ocup)return;
 const e=r.ev[ult];
 if(vigia69&&!util69(e,NORMAL))return;
 fala(e[0].replace(/^\d+,\s*/,'').replace(/\s*\|\s*/g,' '),NORMAL,vigia69?{nota69:true,prazo69:()=>util69(e,NORMAL,0),falhou:()=>{}}:{})
}   // sem a distância: já não é verdade;
let sc=null,armado28=0;
function desarmaFim(){
  clearTimeout(sc);const b=$('sai');b.classList.remove('c');b.textContent='Terminar';
}
$('sai').onclick=()=>{
  if(!M)return;
  const b=$('sai');
  if(b.classList.contains('c')){
    if(performance.now()-armado28<250)return;
    desarmaFim();termina(false);return
  }
  armado28=performance.now();b.classList.add('c');b.textContent='Confirmar fim';
  sc=setTimeout(desarmaFim,3000)
};
// ---------- fim e gravação ----------
function termina(ok){
 if(vigia69)cala();
 vigia69=null;delete $('and').dataset.alerta69;pedida69=null;paraResposta69();aviso('');
 clearTimeout(cont);cont=null;$('cd').hidden=true;desarmaFim();gps28=retorno28=false;interrompeAviso();claro();clearInterval(tick);tick=null;const V=VO;if(V){V.solta=soltaV;soltaV=null}if(V)for(const g of V.voz)if(!g.perdida&&g.f==null&&!g.x)corta69(V,g,2);VO=null;M=null;calado=null;falhaWL();largaGPS();if(!V){APP.volta();return}V.fim=Date.now();V.ok=ok;if(!ok)cala();const gFim=epocaWL;setTimeout(()=>{if(APP.anda||M||gFim!==epocaWL||!$('pro').hidden)return;adorme();ecOff()},ok&&!APP.anda?6000:0);claro();APP.fim(V,ok,r)}
window._cp={get s(){return s},get v(){return v},get it(){return it},get M(){return M},get r(){return r},set lat(x){LAT=x}};

// Recce. Metros no sentido em uso. Não há interpolação entre passagens.
const Cobertura69 = (() => {
  const num=Number.isFinite;
  function chave({z,sd,ff,tot}){
    if(!(typeof z==='string' && z && (sd===0||sd===1) && typeof ff==='string' && ff && num(tot) && tot>0))
      throw TypeError('Recce sem rota, sentido, versão ou distância');
    return {z,sd,ff,tot};
  }
  function junta(meta,...estados){
    const c=chave(meta), {z,sd,ff,tot}=c, todos=[],trechos=[],faltas=[];
    for(const a of estados){
      if(a?.z!==z||a.sd!==sd||a.ff!==ff||a.tot!==tot||!Array.isArray(a.trechos))continue;
      for(const p of a.trechos)if(Array.isArray(p)&&p.length===2&&num(p[0])&&num(p[1])&&p[0]>=0&&p[1]<=tot&&p[0]<p[1])todos.push(p.slice());
    }
    for(const p of todos.sort((a,b)=>a[0]-b[0])){
      const u=trechos.at(-1);
      if(!u||p[0]>u[1])trechos.push(p);
      else u[1]=Math.max(u[1],p[1]);
    }
    let fim=0;
    for(const [a,b] of trechos){if(fim<a)faltas.push([fim,a]);fim=b}
    if(fim<tot)faltas.push([fim,tot]);
    return {...c,trechos,faltas,vista:faltas.length===0};
  }
  function cria(meta,anterior){
    const c=chave(meta);
    let cob=junta(c,anterior),ultima=null,relogio=-Infinity;
    function corta(){ultima=null}
    function ponto(p){
      const {tm,s,d,acc,v,ruim}=p||{};
      // Uma entrega exactamente repetida não prova avanço nem corta um par válido.
      if(ultima&&!ruim&&tm===ultima.tm&&s===ultima.s&&d===ultima.d&&acc===ultima.acc&&v===ultima.v)return false;
      if(!num(tm)||tm<=relogio){corta();return false}
      relogio=tm;
      if(ruim || !num(s)||s<0||s>c.tot+1e-8 || !num(d)||d<0||d>10+1e-8 ||
         !num(acc)||acc<0||acc>15||v!=null&&(!num(v)||v<0)){
        corta();return false;
      }
      const a=ultima, b=ultima={tm,s:Math.min(c.tot,s),v,d,acc};
      if(!a || b.s<=a.s || tm-a.tm>2000)return false;
      const dt=(tm-a.tm)/1000,vel=Math.max(v??0,a.v??0);
      if(a.v!=null&&v!=null&&vel<=.5)return false;
      // Rejeitar saltos de projecção. Sem velocidade, só resta o limite absoluto.
      const limite=Math.min(80*dt+1,v==null&&a.v==null?Infinity:(vel+5)*dt+5);
      if(b.s-a.s>limite || !cob.faltas.some(([x,y])=>x<b.s&&y>a.s))return false;
      cob=junta(c,cob,{...c,trechos:[[a.s,b.s]]});
      return true;
    }
    return {ponto,corta,estado:()=>junta(c,cob)};
  }
  return {cria,junta};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Cobertura69;
else globalThis.Cobertura69=Cobertura69;

// Recce. A única referência para um toque é o início efectivo da última nota.
// A frase de resposta, o desenho e o índice já preparado para a próxima não a mudam.
const Emendas69=(()=>{
 const respostas=new Map([['-','Menos'],['ok','Certo'],['+','Mais'],['nc','Não corta'],['cuidado','Cuidado']]);
 function sessao(V,tot){
  let g=null,e=null,ord=0;
  const alvo=()=>g&&Number.isFinite(g.i)&&!g.x&&!g.perdida?g:null;
  function dita(x,ev){
   if(!x||!Number.isInteger(x.n)||x.n<0||!Number.isFinite(x.i)||x.perdida||x.x||!Array.isArray(ev)||typeof ev[0]!=='string')return false;
   if(g&&x.i<g.i)return false;
   g=x;e=ev;return true
  }
  function toca(acao,t){
   if(!respostas.has(acao)||!alvo()||!Number.isFinite(t)||t<g.i)return null;
   const s=Number.isFinite(e[6])?e[6]:e[2];
   if(!Number.isFinite(s)||s<0||s>tot)return null;
   return {id:[V.ini,V.u,++ord].join('-'),z:V.z,sd:V.sd,piso:V.piso,n:g.n,s,texto:e[0],acao,t}
  }
  return {dita,alvo,toca,corte:x=>{if(x===g)g=null}}
 }
 function junta(...grupos){
  const m=new Map();
  for(const grupo of grupos)for(const e of grupo||[])if(e?.id&&!m.has(e.id))m.set(e.id,e);
  return [...m.values()]
 }
 // No sentido oposto só se sinaliza o perigo. Nunca se inventa uma nota inversa.
 function cuidados(L,z,sd,total,origem){
  if(!(total>0&&origem>0))return [];
  return junta(L).filter(e=>e.z===z&&e.sd===1-sd&&e.acao==='cuidado'&&Number.isFinite(e.s)&&e.s>=0&&e.s<=origem)
   .map(e=>({id:e.id,s:total*(1-e.s/origem),confirmar:true})).sort((a,b)=>a.s-b.s)
 }
 return {sessao,junta,cuidados,resposta:a=>respostas.get(a)}
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Emendas69;

/* CoNotes no telemóvel: liga-se uma vez ao PC pelo código QR, fica sempre igual a ele e funciona sem rede.
   Rotas e rallies, em notas ou em roadbook; ligações com a voz do roadbook; pausa, etapas e regresso. Protótipo v3 validado em 31/12/2026. */
(()=>{'use strict';
const URLC=window.__caixa||'https://tavarsgarage.com/api/conotes/index.php',q=s=>document.querySelector(s),qq=s=>document.querySelectorAll(s),liga=(s,f)=>{const e=q(s);if(e)e.onclick=f},PI=[['s','Seco'],['h','Húmido'],['m','Molhado']];
let I=null,FCH=null,SEG='',CH={},T={ec:'lista'},SY={a:0,rede:navigator.onLine!==false,erro:''},FILA=[],DON={},GW=null,GU=null,VO2=null,POS=null,PED=null,h0=0;
/* ---------- memória do telemóvel ---------- */
const BD=(()=>{let p=null;const abre=()=>p||(p=new Promise((ok,nao)=>{const r=indexedDB.open('conotes',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>ok(r.result);r.onerror=()=>{p=null;nao(r.error)}})),faz=(m,f)=>abre().then(d=>new Promise((ok,nao)=>{const t=d.transaction('k',m),r=f(t.objectStore('k'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>nao(t.error)}));
 return{le:k=>faz('readonly',o=>o.get(k)),poe:(k,v)=>faz('readwrite',o=>o.put(v,k)),tira:k=>faz('readwrite',o=>o.delete(k)),
  // A amostra só pode ficar se houver lugar também para o dono.
  amostra:(id,d,dono)=>faz('readwrite',o=>{try{o.put(d,id);const r=o.get('donos');r.onsuccess=()=>o.put({...r.result,...juntaD(r.result),[id]:dono},'donos');return r}catch(e){o.transaction.abort();throw e}}),
  // Outra janela pode ter escrito entretanto: junta-se só o que esta mudou (contraprova 58)
  donos:()=>faz('readwrite',o=>{const r=o.get('donos');r.onsuccess=()=>o.put(juntaD(r.result),'donos');return r}),
  recce:(k,V)=>faz('readwrite',o=>{
    const v={z:V.z,sd:V.sd,ff:V.ff,recce:structuredClone(V.recce)},r=o.get(k);
    r.onsuccess=()=>{try{o.put(une69(r.result,v),k)}catch(e){o.transaction.abort()}};
    return r
  }),
  nomes:()=>faz('readonly',o=>o.getAllKeys())}})();
const rota=(id,r=T.r0)=>(r?.fixadas||I?.rotas)?.find(q=>q.id===id),ficha=async f=>CH[f]||(CH[f]=await BD.le(f)),nomeS=(z,d)=>(rota(z)||{nome:['?','?']}).nome[d],nk=k=>k.toFixed(2).replace('.',',');
/* ---------- igual ao PC ---------- */
const pede=async(a,n,b)=>{const ab=new AbortController(),t=setTimeout(()=>ab.abort(),45000);try{const r0=await fetch(URLC+'?a='+a+(n?'&n='+n:''),{method:b?'POST':'GET',body:b,signal:ab.signal,cache:'no-store',headers:{'X-Caixa':FCH.caixa,'X-Chave':FCH.chave,...(b?{'Content-Type':'application/octet-stream'}:{})}});const c=await r0.arrayBuffer(),r={ok:r0.ok,status:r0.status,arrayBuffer:async()=>c,json:async()=>JSON.parse(new TextDecoder().decode(c))};SY.rede=true;return r}catch(e){SY.rede=false;throw Error('rede')}finally{clearTimeout(t)}};
let DON0={};const juntaD=(X={})=>{const M={...X};for(const id of new Set([...Object.keys(DON0),...Object.keys(DON)]))if(JSON.stringify(DON0[id])!==JSON.stringify(DON[id])){if(DON[id])M[id]=DON[id];else delete M[id]}return M};
const gDon=async()=>{const S=structuredClone(DON),X=juntaD(await BD.donos());DON0=S;for(const id in X)if(!(id in S)&&!(id in DON))DON0[id]=DON[id]=X[id]},dono=id=>{DON[id]={c:DON[id]?.c||FCH?.caixa};return gDon()},alheias=()=>[...new Set([...FILA,...Object.keys(DON).filter(id=>DON[id]?.s)])].filter(id=>FCH&&DON[id]?.c&&DON[id].c!==FCH.caixa);
// uma volta a decorrer noutra janela segura um trinco com o nome dela
const emCurso=async(kk,c)=>{if(!navigator.locks)return Date.now()-(c.ini+(c.fix.at(-1)?.[0]||0))<60000;return!await navigator.locks.request('volta-'+kk,{ifAvailable:true},l=>!!l).catch(()=>true)};
const parado=()=>T.ec==='ver'||T.ec==='lista'||T.ec==='rota'||T.ec==='fim'||T.ec==='pausa';let ts=0;const jaS=(ms=0)=>{clearTimeout(ts);ts=setTimeout(sinc,ms)};
async function sinc(){clearTimeout(ts);if(!SEG||SY.a)return;SY.a=1;let prox=60000;pinta1();
  try{if(!FCH)FCH=await FC.chaves(SEG);
    // A cópia do telemóvel só se apaga quando o PC já foi buscar a volta à caixa. As de outro PC ficam à tua espera (auditoria, 01/01/2027).
    for(const id of FILA.slice()){if(DON[id]?.c&&DON[id].c!==FCH.caixa)continue;const d=await BD.le(id);if(d){const r=await pede('poe',id,await FC.fecha(FCH,id,d));if(!r.ok)throw Error(r.status===403?'desligado':'servidor');DON[id]={c:FCH.caixa,s:Date.now()};await gDon()}FILA=FILA.filter(x=>x!==id);pinta1()}
    const fora=Object.keys(DON).filter(id=>DON[id].s&&DON[id].c===FCH.caixa),sairam=[];
    if(fora.length){const r=await pede('lista');if(r.status===403)throw Error('desligado');if(r.ok){const la=new Set((await r.json()).f.map(f=>f.n));sairam.push(...fora.filter(id=>!la.has(id)))}}
    const r=await pede('le','indice');if(r.status===403)throw Error('desligado');if(r.status===404){SY.erro=I?'':'espera';prox=5000}else{if(!r.ok)throw Error('servidor');const N=await FC.abre(FCH,'indice',await r.arrayBuffer());SY.erro='';
      // só se apaga o que o PC diz que recebeu. Se ao fim de meia hora não disser, manda-se outra vez
      for(const id of sairam)if(!N.rec||N.rec.includes(id)){await BD.tira(id);delete DON[id];await gDon()}else if(Date.now()-DON[id].s>1800000){DON[id]={c:FCH.caixa};if(!FILA.includes(id))FILA.push(id);await gDon()}
      if(!I||N.t!==I.t){const fs=[...N.rotas,...N.ral].map(x=>x.f),tem=new Set(await BD.nomes());let k=0;const falta=fs.filter(f=>!tem.has(f));for(const f of falta){SY.prog=`${++k} de ${falta.length}`;pinta1();const x=await pede('le',f);if(!x.ok)throw Error(x.status===403?'desligado':'servidor');await BD.poe(f,await FC.abre(FCH,f,await x.arrayBuffer()))}
        SY.prog='';await BD.poe('indice',N);I=N;CH={};const usa=new Set(fs);if(parado())for(const n of await BD.nomes())if(/^[ry]-/.test(n)&&!usa.has(n)&&!(await emUso()).has(n))await BD.tira(n);if(T.ec==='lista'||T.ec==='rota')pinta();prox=I.falta?6000:2000}
      SY.quando=Date.now();guarda('c1-quando',SY.quando);{const c=await pede('poe','tel',await FC.fecha(FCH,'tel',{visto:Date.now(),t:I.t,ua:navigator.userAgent}));if(c.status===403)throw Error('desligado')}if(I&&I.falta)prox=6000}}
  catch(e){SY.prog='';SY.erro=e.message==='rede'?'':e.message;
    // a caixa foi apagada: o que lá estava por receber volta para a fila
    if(e.message==='desligado'&&FCH){let m=0;for(const id of Object.keys(DON))if(DON[id].s&&DON[id].c===FCH.caixa){DON[id]={c:FCH.caixa};if(!FILA.includes(id))FILA.push(id);m=1}if(m)await gDon().catch(()=>{})}
   // Sem rede declarada, a fila espera 2, 4 e depois 5 minutos. «online» continua a acordá-la.
   if(e.message==='rede'){
     prox=20000;
     if(FILA.length&&navigator.onLine===false)prox=SY.espera=Math.min(300000,(SY.espera||60000)*2)}}
  if(SY.rede||!FILA.length||navigator.onLine!==false)SY.espera=0;
  if(SY.rede&&SEG&&!SY.erro&&FILA.some(id=>!alheias().includes(id)))prox=Math.min(prox,2000);SY.a=0;pinta1();jaS(prox)}
const emUso=async()=>{const s=new Set(),r=await BD.le('ral');for(const x of[T.r0,r&&r.r0])if(x){s.add(x.f);x.L.forEach(([z])=>{const w=rota(z,x);w&&s.add(w.f)})}try{for(const k of Object.keys(localStorage))if(/^c1-pend-/.test(k)){const c=le(k,null);c?.ff&&s.add(c.ff)}}catch(e){}return s};
addEventListener('online',()=>{jaS(300);VE?.rede?.(true)});addEventListener('offline',()=>{SY.rede=false;pinta1();VE?.rede?.(false)});document.addEventListener('visibilitychange',()=>{if(!document.hidden)jaS(200)});
const hora=t=>{const d=new Date(t),h=d.toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'});return(d.toDateString()===new Date().toDateString()?'às ':'a '+d.toLocaleDateString('pt-PT',{day:'2-digit',month:'2-digit'})+' às ')+h};
const estado=()=>SY.erro==='desligado'?['es','Este telemóvel foi desligado no PC. Para o voltar a ligar, lê o código outra vez.']:SY.erro==='espera'?['es','Ligado. À espera da primeira rota do PC: deixa lá o CoNotes aberto.']:SY.erro?['es','O servidor não respondeu. Tento outra vez daqui a pouco.']:SY.prog?['es','A receber '+SY.prog+'…']:!SY.rede?['es',I?'Sem rede. Tens tudo guardado.':'Sem rede. Ainda não recebeste as rotas do PC.']:I&&I.falta?['es','O PC ainda está a enviar. O que já vês pode usar-se.']:SY.quando?['ok','Igual ao PC, '+hora(SY.quando)]:['es','A ligar ao PC…'];
const pinta1=()=>{const e=q('#est');if(e){const x=estado();e.className=x[0];e.textContent=x[1]}const f=q('#fil'),al=alheias();if(f&&al.length){f.hidden=false;if(f.dataset.n!=al.length){f.dataset.n=al.length;f.innerHTML=`${al.length===1?'1 volta ficou':al.length+' voltas ficaram'} por receber no outro PC. <button id="mig">Mandar para este PC</button>`;liga('#mig',async()=>{for(const id of alheias()){DON[id]={c:FCH.caixa};if(!FILA.includes(id))FILA.push(id)}await gDon();pinta1();jaS(0)})}}else if(f){delete f.dataset.n;f.hidden=!FILA.length;f.textContent=SY.erro==='desligado'?(FILA.length===1?'1 volta por enviar.':FILA.length+' voltas por enviar.')+' Lê outra vez o código no PC.':FILA.length===1?'1 volta por enviar. Segue sozinha com rede.':FILA.length+' voltas por enviar. Seguem sozinhas com rede.'}};
/* ---------- ecrãs ---------- */
const lar=(h,c)=>{ecra('lar');q('#lar').className='ec'+(c?' '+c:'');q('#lar').innerHTML=h},vai=e=>{T.ec=e;pinta()},esp='<div class="mola"></div>',L10=a=>a>=1000?(a/1000).toFixed(1).replace('.',',')+' km':Math.max(0,Math.round(a/10)*10)+' m';
let PW=null,ocultaI=false;addEventListener('beforeinstallprompt',e=>{e.preventDefault();PW=e;if(T.ec==='lista')pinta()});
/* Só a app instalada abre logo em ecrã inteiro e sem o aviso do Chrome: uma página aberta no Chrome só o pode pedir depois de um toque, e o aviso é dele (Valter, 01/01/2027) */
const modo=m=>matchMedia(`(display-mode: ${m})`).matches,instalada=()=>modo('fullscreen')&&!document.fullscreenElement||modo('standalone');
const cartI=()=>INST||ocultaI||le('c1-semicone',0)?'':`<div class="inst"><b>Abrir em ecrã inteiro</b><p>${PW?'Abre o CoNotes pelo ícone da aplicação. Um atalho antigo pode continuar a abrir o Chrome. Se ainda não tens a aplicação, carrega em «Instalar».':'Se o atalho antigo abre o Chrome, usa o ícone da aplicação CoNotes. Para instalar, procura «Instalar aplicação» ou «Adicionar ao ecrã principal» no menu ⋮ do Chrome e escolhe «Instalar».'}</p><div class="gt">${PW?'<button id="pw" class="pri">Instalar</button>':''}<button id="pwn">${PW?'Agora não':'Já sei'}</button></div></div>`;
const INST=instalada();document.documentElement.classList.toggle('sep',!INST);
addEventListener('appinstalled',()=>{PW=null;ocultaI=true;diz('Quando a instalação terminar, abre o CoNotes pelo ícone da aplicação.');if(T.ec==='lista')pinta()});
function pinta(){({lista,rota:rotaE,lig:ligE,rb:rbE,pausa:pausaE,parou:parouE,etapas:etapasE,ult:ultE,fim:fimE,ver:verE,esp:()=>{}}[T.ec]||lista)();pinta1()}
function lista(){if(!SEG)return lar(`<div class="meio"><img src="simbolo.svg" alt="" width="120"><h1>CoNotes</h1><p>No PC, abre <b>Telemóvel</b> e aponta a câmara deste telemóvel para o código.</p><p class="mut">Só se faz uma vez.</p></div>`);
  const ral=I?I.ral:[],ro=I?I.rotas:[];lar(`<h1>CoNotes</h1><p id="est"></p><p id="fil" class="es" hidden></p>${T.guardado?`<button class="ac" id="rt"><span>Continuar ${esc(T.guardado)}</span><small>em pausa</small></button>`:''}${ral.length?'<h5>Rallies</h5>':''}${ral.map(r=>`<button data-r="${esc(r.id)}"><span>${esc(r.n)}</span><small>${previstas(r).length} ${previstas(r).length===1?'especial':'especiais'}</small></button>`).join('')}${ro.length?'<h5>Rotas</h5>':''}${ro.map(r=>`<button data-r="${esc(r.id)}"><span>${esc(r.nome[0])}</span><small>${nk(r.km)} km</small></button>`).join('')}${esp}${cartI()}<div class="gt"><button id="tv">Testar a voz</button>${AC?`<button id="ac0">Acerto da voz: ${v1(AC)} s</button>`:''}</div><p class="es">${esc(APP.vinfo||'')}</p>`);
  qq('[data-r]').forEach(b=>b.onclick=()=>{const m=T.guardado;T={ec:'rota',id:b.dataset.r,inv:0,md:le('c1-md',0),guardado:m};const r=rota(T.id);if(r&&r.so)T.md=1;history.pushState(1,'');pinta()});
  liga('#rt',async()=>{const lista=T,d=await BD.le('ral');if(T!==lista)return;if(!d)return vai('lista');
    const Y=await ficha(d.r0?.f).catch(()=>null);if(T!==lista)return;
    T={...d,ec:'pausa',an:d.ec==='pausa'?d.an:d.ec==='rb'?'parou':d.ec};T.p0=T.p0||Date.now();T.H=Y?horarioActual(Y):null;pinta()});liga('#tv',()=>{acorda();cala();fala('80, esquerda 2 tarde, não corta',NORMAL);calibra()});liga('#ac0',()=>{AC=0;guarda('cp3-ac',0);pinta()});liga('#pw',async()=>{const convite=PW;PW=null;try{await convite.prompt()}catch(e){diz('Não foi possível instalar. Tenta pelo menu do Chrome.')}if(T.ec==='lista')pinta()});liga('#pwn',()=>{if(PW)ocultaI=true;else guarda('c1-semicone',1);pinta()})}
function rotaE(){const y=I&&I.ral.find(r=>r.id===T.id),r=rota(T.id);if(!r&&!y)return T={ec:'lista',guardado:T.guardado},pinta();const so=y?y.L.every(([z])=>(rota(z)||{}).so):r.so,misto=y&&!so&&y.L.some(([z])=>(rota(z)||{}).so);
  lar(`${y?'<div class="ficha">':''}<h1>${esc(y?y.n:r.nome[T.inv])}</h1><p>${y?`${previstas(y).length} ${previstas(y).length===1?'especial':'especiais'}, partida às ${esc(y.h)}`:nk(r.km)+' km'}</p>${y?`<ol id="hor" class="hor">${previstas(y).map(([z,d],k)=>`<li><b>…</b><span>${k+1}. ${esc(nomeS(z,d))}</span></li>`).join('')}</ol><p class="mut" id="hon" hidden>Horas de chegada a cada início. Já contam 15% de folga nas ligações${paraY(y)?` e ${paraY(y)} min de paragem antes de cada especial, menos a primeira`:''}.</p>`:`<h5>Sentido</h5><div class="pi"><button data-iv="0" class="${T.inv?'':'on'}">Normal</button><button data-iv="1" class="${T.inv?'on':''}">Inverso</button></div>`}
  ${so?'<p class="mut">Só tem roadbook. As notas calculam-se no PC.</p>':`<h5>${y?'Especiais em':'Modo'}</h5><div class="pi"><button data-md="0" class="${T.md?'':'on'}">Notas</button><button data-md="1" class="${T.md?'on':''}">Roadbook</button></div>${misto&&!T.md?'<p class="mut">As que ainda não têm notas fazem-se em roadbook.</p>':''}`}${T.md?'':`<h5>Piso</h5><div class="pi">${PI.map(([p,t])=>`<button data-pp="${p}" class="${PISO===p?'on':''}">${t}</button>`).join('')}</div>`}<h5>Ver</h5><div class="gt"><button data-ver="c">Caderno</button><button data-ver="r">Roadbook</button><button data-ver="m">Mapa</button></div>${y?'</div>':esp}<button class="gd" id="pr">${y?'Começar':'Avançar'}</button><button class="c" id="vo">Voltar</button>`,y?'rally':'');
  qq('[data-iv]').forEach(b=>b.onclick=()=>{T.inv=+b.dataset.iv;pinta()});qq('[data-md]').forEach(b=>b.onclick=()=>{T.md=+b.dataset.md;guarda('c1-md',T.md);pinta()});qq('[data-pp]').forEach(b=>b.onclick=()=>{piso(b.dataset.pp);pinta()});liga('#vo',larV);liga('#pr',()=>{if(T.ec==='rota')return!y?especial(T.id,T.inv,T.md):T.guardado?dois('#pr','Perdes o rally em pausa. Começar?',()=>comeca(y)):comeca(y)});ligaVer();if(y)pintaH(y)}
/* ---------- horário ----------
   As mesmas contas do PC: 15% de folga nas ligações, a paragem escolhida no rally antes de cada especial, menos a primeira, e tudo arredondado ao minuto para cima. */
const folgaL=t=>Math.ceil(t*1.15/60),hm=m=>{m=((m%1440)+1440)%1440;return String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')},deH=h=>{const[a,b]=String(h||'09:00').split(':').map(Number);return a*60+b},agoraM=d=>d.getHours()*60+d.getMinutes()+d.getSeconds()/60;
const diaLocal=d=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
const tEsp=(z,d,y)=>{const r=rota(z,y),x=r?.t?.[d],i='shm'.indexOf(PISO),m=!r?.so&&x&&String(x[i]||x[0]).match(/^(\d+):(\d+)/);return Math.ceil((m?+m[1]*60+ +m[2]:Math.round(r?.km*1000/15.5))/60)};
const regresso=L=>[...L].reverse().map(([z,d])=>[z,1-d]);
const previstas=(y,Y)=>(Y?.b??y.b)==='mesmo'?[...y.L,...regresso(y.L)]:y.L;
// Cada passagem conta uma vez. Uma ligação desconhecida interrompe as horas seguintes.
function ligHorario(Y,de,para,volta){
  const final=para==='B',g=(volta&&final&&Y?.lig?.[de+'>A'])||Y?.lig?.[de+'>'+para];
  // Uma ficha antiga pode conter a hora de outra chegada com a mesma chave.
  if(de==='A'&&g?.a&&Y?.A?.p&&metros(g.a,Y.A.p)>=60)return;
  const alvo=final&&(volta?Y?.A:Y?.B)?.p;
  if(alvo&&g?.b&&metros(alvo,g.b)>=60)return;
  return g
}
const paraY=y=>Number.isFinite(y?.pa)?y.pa:3;
function horario(y,Y,L,volta=false){let h=deH(y.h),de='A';const o=[];
  const soma=para=>{const g=ligHorario(Y,de,para,volta),t=Number.isFinite(g?.t)&&g.t>=0?folgaL(g.t):NaN;
    h+=t;o.push({h,m:g?.m,t});de=para};
  L.forEach(([z,d],k)=>{soma(chE(z,d));h+=(k?paraY(y):0)+tEsp(z,d,y)});
  soma('B');o.at(-1).fim=1;return o}
// Conservar a ordem mesmo quando «Etapas» limpa o tempo para repetir uma especial.
// Numa pausa antiga só se conhecem os tempos ainda presentes.
const feitas=()=>T.passagens??=T.L.map((_,j)=>j).filter(j=>T.ts[j]!=null);
function concluida(t){feitas().push(T.i);T.ts[T.i]=t;T.de=chE(T.z,T.d);seguinte()}
function horarioActual(Y){
  const pendentes=porF(),ordem=[...feitas()];
  if(pendentes.includes(T.i))ordem.push(T.i);
  ordem.push(...pendentes.filter(j=>j!==T.i));
  const L=ordem.map(j=>T.L[j]);
  if(!T.vt&&!T.ch&&(Y.b??T.r0.b)==='mesmo')L.push(...regresso(T.L));
  const lista=horario(T.r0,Y,L,T.vt),H=Array(T.L.length+1);
  ordem.forEach((j,k)=>H[j]=lista[k]);H[T.L.length]=lista.at(-1);
  return H
}
const linL=x=>x.m>0&&Number.isFinite(x.t)?`<li class="lg">Ligação, ${L10(x.m)}, ${x.t} min</li>`:'';
async function pintaH(y){const e=q('#hor'),Y=await ficha(y.f).catch(()=>null);if(!Y||!e||!e.isConnected)return;const L=previstas(y,Y),H=horario(y,Y,L);
  e.innerHTML=`<li><b>${hm(deH(y.h))}</b><span>Partida</span></li>`+H.map((x,k)=>linL(x)+`<li><b>${x.h>=0?hm(x.h):'…'}</b><span>${x.fim?'Chegada':k+1+'. '+esc(nomeS(...L[k]))+`<small>${nk(rota(L[k][0])?.km||0)} km</small>`}</span></li>`).join('');q('#hon').hidden=false}
// numa ligação: a hora prevista no horário e se vais adiantado ou atrasado
function atraso(){if(!T.H||!T.g)return'';const x=T.H[T.i<0?T.H.length-1:T.i];if(!Number.isFinite(x?.h)||x.h<0)return'';
  // Uma retoma no dia seguinte não apaga o atraso. Em pausas antigas só sabemos a hora.
  const agora=new Date,tempo=T.g.t;
  const c=agoraM(agora)+1440*(diaLocal(agora)-T.r0.diaH);
  const d=Number.isFinite(tempo)&&tempo>0?Math.round(c+tempo/60*Math.max(0,1-(T.s||0)/T.g.m)-x.h):NaN;
  return`${T.i<0?'Chegada':'Início da especial'} às <b>${hm(x.h)}</b>. ${!Number.isFinite(d)||Math.abs(d)>360?'':d>1?`<b class="es">${d} min atrasado</b>`:d<-1?`<b class="ok">${-d} min de folga</b>`:'<b class="ok">A horas</b>'}`}
// o rally em pausa continua à vista enquanto os ficheiros dele estiverem cá, mesmo que o PC já o tenha mudado ou retirado (39)
const emPausa=async()=>{try{const d=await BD.le('ral');if(!d)return'';const tem=new Set(await BD.nomes());return tem.has(d.r0.f)&&d.L.every(([z])=>{const w=rota(z,d.r0);return w&&tem.has(w.f)})?d.r0.n:''}catch(e){return''}};
const larV=async()=>{paraG();largaGPS();cala();APP.anda=0;T={ec:'lista'};T.guardado=await emPausa();sair();pinta();jaS(200)};
const sair=()=>{adorme();ecOff()};
/* ---------- uma especial, em notas ou em roadbook ---------- */
async function rotaN(z,d){const R=rota(z),x=await ficha(R.f);if(!x)throw 0;const s=x.sent[d];return{R,s}}
async function especial(z,d,md,entrada50){const ep=++epVista;let x;try{x=await rotaN(z,d);if(ep!==epVista)return}catch(e){return diz('Esta rota ainda não chegou ao telemóvel. Abre-a com rede.')}
  T.z=z;T.d=d;T.rb=md||x.R.so?1:0;paraG();APP.anda=!!T.r0;
  if(T.rb){if(!x.s.livro)return diz('O roadbook desta rota ainda não chegou. Abre o CoNotes no PC, com Internet.');T.ec='rb0';guardaR();return espera(x)}
  T.obs50=entrada50;T.ec='esp';guardaR();const nn='Rota '+x.s.n%100+(x.s.n>100&&x.s.n<200||x.s.n>1000&&x.s.n%2===0?' inversa':'');const o={n:nn,nome:x.R.nome[d],z,sd:d,f:x.s.n,tot:x.s.tot,p:x.s.p,vps:x.s.vps,evs:x.s.evs,vp:x.s.vps.s,ev:x.s.evs.s,tk:x.s.tk};o.ff=x.R.f;
  let meta;const ep69=epVista;
  // sem os dados do Recce a especial abre na mesma: conta como por ver, e avisa
  try{meta=await le69(z,d,o.ff,o.tot)}catch(e){meta={...Cobertura69.junta({z,sd:d,ff:o.ff,tot:o.tot}),cuidados:[],emendas:[],antigas:[]};if(ep69===epVista)diz('Não consegui ler o que já viste nesta especial. Conta como por ver.',8000)}
  if(ep69!==epVista||T.ec!=='esp'||T.z!==z||T.d!==d)return;
  escolhe69(meta);T0=o;abre(montaR({...o}));botoesP()}
const tiraL=k=>{try{localStorage.removeItem(k)}catch(e){}};let T0=null;// a rota tal como veio do PC: segue com a volta, para se comparar sempre com as notas com que andaste
function botoesP(){const e=q('#prx'),ra=!!T.r0;e.innerHTML=ra?`<div class="gt"><button id="pz">Pausa</button><button id="et">Etapas</button></div>`:'<button class="c" id="vol">Voltar</button>';q('#pne').textContent=ra?`${nEs()}. Pára aqui: só começa quando carregares em «Pronto», com o carro parado.`:'';liga('#prx #pz',pausa);liga('#prx #et',etapas);liga('#prx #vol',larV)}
APP.noFim=x=>{const b=q('#bpr'),v=x&&!T.r0;b.textContent=v?'Fazer no sentido inverso':'Pronto';b.classList.toggle('inv',v)};APP.inverte=()=>{if(T.r0)return false;T.inv=1-T.d;T.id=T.z;especial(T.z,T.inv,0);return true};
APP.volta=larV;APP.cancela=()=>especial(T.z,T.d,0);
APP.atras=()=>{if(T.ec==='ver')return preso(),fechaVer();if(T.ec==='rb')return preso(),q('#pp')?.click();if(T.r0&&!['pausa','etapas','fim'].includes(T.ec))return preso(),pausa();if(T.ec==='etapas')return preso(),voltaE();if(T.ec==='pausa')return preso();if(T.ec!=='lista')larV()};
// rota por confirmar: sem nenhuma volta inteira neste sentido, nem no PC nem neste telemóvel
/* Recce · mesmo armazenamento e mesma fila das voltas. Chave por caixa e por rota. */
let M69=null,A69=null;
const chave69=(cx,z)=>'recce:'+JSON.stringify([cx,z]);
const dados69=V=>V.recce&&(V.recce.emendas.length||V.recce.cobertura.length);
function une69(h,V){
 const u=V.recce,a={z:V.z,sd:V.sd,ff:V.ff,tot:u.total},k=JSON.stringify([a.ff,a.sd,a.tot]);
 const de=h?.[k];
 return {...h,[k]:{...Cobertura69.junta(a,de,{...a,trechos:u.cobertura}),emendas:Emendas69.junta(de?.emendas,u.emendas)}}
}
const salva69=V=>dados69(V)&&V.cx?BD.recce(chave69(V.cx,V.z),V):Promise.resolve({});
async function le69(z,sd,ff,tot){
 const meta={z,sd,ff,tot},cx=(FCH||=await FC.chaves(SEG).catch(()=>null))?.caixa||'';
 const todos=Object.values(await BD.le(chave69(cx,z))||{}),mesma=todos.filter(x=>x.ff===ff);
 const actual=mesma.find(x=>x.sd===sd&&x.tot===tot),rev=mesma.find(x=>x.sd!==sd);
 const cuidados=Emendas69.cuidados(rev?.emendas,z,sd,tot,rev?.tot);
 return {...Cobertura69.junta(meta,actual),cuidados,emendas:actual?.emendas||[],
    antigas:todos.filter(x=>x.ff!==ff&&x.sd===sd).flatMap(x=>x.emendas||[])}
}
function indicacao69(a){
 if(!a)return '';
 const falta=a.faltas.reduce((n,[x,y])=>n+y-x,0);
 return (a.vista?'Vista neste sentido':'Recce · faltam '+Math.ceil(falta)+' m')+
  (a.cuidados.length?' · ⚠ Cuidado por confirmar ao km '+a.cuidados.map(x=>nk(x.s/1000)).join(', '):'')
}
function modo69(recce){
 M69.recce=recce;APP.preto=!recce;
 qq('[data-m69]').forEach(b=>{const on=recce===(b.dataset.m69==='r');b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))});
 q('#bt').classList.toggle('recce69',recce);
 q('#ult69').textContent='Espera pela primeira nota';
 qq('[data-e69]').forEach(b=>b.disabled=true);
}
function escolhe69(meta){
 M69=meta;A69=null;
 if(!q('#modo69')){
  q('#bpr').insertAdjacentHTML('beforebegin','<div id="falta69" class="es"></div><div class="pis" id="modo69"><button data-m69="r">Recce</button><button data-m69="a">A fundo</button></div>');
  qq('[data-m69]').forEach(b=>b.onclick=()=>modo69(b.dataset.m69==='r'));
  q('#bt').insertAdjacentHTML('afterbegin','<span id="ult69" role="status"></span>'+
   [['-','−'],['ok','✓'],['+','+'],['nc','NC'],['cuidado','⚠ Cuidado']].map(([a,t])=>'<button data-e69="'+a+'" aria-label="'+Emendas69.resposta(a)+'">'+t+'</button>').join(''));
  qq('[data-e69]').forEach(b=>b.onclick=()=>emenda69(b.dataset.e69));
 }
 q('#falta69').textContent=indicacao69(meta);
 modo69(!meta.vista)
}
APP.recce69=()=>!!M69?.recce;
// em Recce já se vai ver a rota: o aviso só faz falta a quem parte a fundo sem a ter visto
APP.porConfirmar=(z,d)=>!APP.recce69()&&!(M69?.z===z&&M69.sd===d&&M69.vista);
APP.arranca69=(V,r,fix)=>{
 if(!APP.recce69()||V.modo!=='gps')return;
 V.recce={emendas:[],total:r.tot,cobertura:[]};
 A69={V,meta:M69,c:Cobertura69.cria(M69),m:Emendas69.sessao(V,r.tot)};
 if(fix)A69.c.ponto({...fix,s:fix.medida69??fix.s})
};
APP.ponto69=(V,p)=>{
 if(A69?.V===V&&A69.c.ponto(p))V.recce.cobertura=A69.c.estado().trechos
};
function nota69(){
 const g=A69?.m.alvo();
 q('#ult69').textContent=g?'Nota '+(g.n+1)+' · '+r.ev[g.n][0]:'Espera pela próxima nota';
 qq('[data-e69]').forEach(b=>b.disabled=!g)
}
APP.dita69=(V,g,e)=>{if(A69?.V===V&&A69.m.dita(g,e))nota69()};
APP.corte69=(V,g)=>{if(A69?.V===V){A69.m.corte(g);nota69()}};
function emenda69(a){
 const x=A69;
 if(!x||VO!==x.V||document.hidden||!APP.recce69())return;
 const V=x.V,e=x.m.toca(a,Date.now()-V.ini);if(!e)return nota69();
 V.recce.emendas.push(e);
 const copia=guarda(chaveP(V),V);
 const frase=Emendas69.resposta(a);
 q('#ult69').textContent='Nota '+(e.n+1)+' · '+frase;
 if(copia)APP.responde69(frase);
 salva69(V).then(()=>{
   if(!copia&&A69===x){APP.responde69(frase);diz('Emenda local. Termina a passagem para a enviar ao PC.',7000)}
 }).catch(()=>{diz(copia?'Emenda em cópia de recurso.':'Sem espaço. Emenda ainda por guardar.',8000);if(!copia&&A69===x)APP.responde69('Por guardar')})
}
function fecha69(V){
 const x=A69;A69=null;APP.preto=true;
 if(x?.V!==V||!V.recce)return;
 const e=Cobertura69.junta(x.meta,x.meta,x.c.estado());
 x.meta.vista=e.vista;x.meta.faltas=e.faltas;x.meta.trechos=e.trechos;
 if(dados69(V))salva69(V).catch(()=>diz('A cobertura ainda não ficou guardada.',9000))
}
function linhas69(a){
 if(!a)return '';
 const linha=x=>'<p>Nota '+(x.n+1)+' · '+esc(x.texto)+' · '+esc(Emendas69.resposta(x.acao))+'</p>';
 return '<p class="es">'+esc(indicacao69(a))+'</p>'+a.emendas.map(linha).join('')+
  (a.antigas.length?'<details><summary>Emendas anteriores ao recálculo ('+a.antigas.length+')</summary>'+a.antigas.map(linha).join('')+'</details>':'')
}
function mapa69(C,L,m,P){
 const rotas=P.filter(x=>x.rec69&&x.p?.length>=2);
 if(!rotas.length)return;
 const painel=document.createElement('div');painel.id='mapa69';C.append(painel);
 const linhas=L.layerGroup().addTo(m);
 function mostra(i){
  linhas.clearLayers();
  const x=rotas[i],a=x.rec69;
  // No regresso podem coexistir duas linhas coincidentes. Mostrar uma de cada vez.
  const falta=([de,ate])=>{
   const ini=noKm(x,de),fim=noKm(x,ate),k=x.c.at(-1)/x.tot;
   const p=[ini,...x.p.filter((_,j)=>x.c[j]>k*de&&x.c[j]<k*ate),fim];
   L.polyline(p,{color:'#ff3852',weight:7,dashArray:'10 6',interactive:false}).addTo(linhas)
  };
  a.faltas.forEach(falta);
  for(const c of a.cuidados)L.circleMarker(noKm(x,c.s),{radius:10,color:'#fff',fillColor:'#d34900',fillOpacity:1}).bindPopup('⚠ Cuidado por confirmar').addTo(linhas);
  painel.querySelector('[data-falta]')?.remove();
  if(a.faltas.length){
    const sel=document.createElement('select');sel.dataset.falta='';sel.setAttribute('aria-label','Ver intervalo em falta');
    sel.add(new Option('Localizar falta…',''));
    a.faltas.forEach(([de,ate],j)=>sel.add(new Option(Math.floor(de)+'–'+Math.ceil(ate)+' m',String(j))));
    sel.onchange=()=>{
      if(!sel.value){m.fitBounds(L.latLngBounds(P.flatMap(x=>x.p)),{padding:[40,40]});return}
      const [de,ate]=a.faltas[+sel.value];
      m.fitBounds(L.latLngBounds([noKm(x,de),noKm(x,(de+ate)/2),noKm(x,ate)]),{paddingTopLeft:[32,64],paddingBottomRight:[32,Math.min(220,C.clientHeight*.46)],maxZoom:19})
    };
    painel.append(sel)
  }
  painel.querySelector('span').textContent=(a.vista?'':'Vermelho tracejado · ')+indicacao69(a)
 }
 if(rotas.length>1){
  const lista=document.createElement('select');lista.setAttribute('aria-label','Cobertura da especial');
  rotas.forEach((x,i)=>lista.add(new Option(x.n,String(i))));lista.onchange=()=>mostra(+lista.value);painel.append(lista)
 }
 painel.append(document.createElement('span'));mostra(0)
}

APP.caixa=()=>FCH?.caixa;
APP.fim=async(V,ok,r)=>{
  fecha69(V);
  const t=(V.fim-V.ini)/1000,kk='c1-pend-'+V.ini+(V.u?'-'+V.u:''),gravar=!!dados69(V)||(ok||t>20)&&V.fix.length>5,solta=V.solta;delete V.solta;
  const rally=!!T.r0,referencia=T0;
  const copia=gravar&&guarda(kk,V);if(!gravar)tiraL(kk);
  // A ligação ou a escolha do regresso grava o progresso. Enfileirar primeiro esse registo:
  // o Chrome pode fechar o separador depois de gravar a volta e antes de notificar a aplicação.
  if(rally){
    if(ok&&!gravar)diz('O tempo fica no rally. A volta não ficou guardada: o GPS deu posições a menos.',12000);
    if(ok){concluida(t)}
    else{guardaR('parou');vai('parou')}
  }
  if(gravar){
    if(await poeVolta({v:V,r:referencia}))tiraL(kk);
    else{const c=le(kk,null),u=c&&c.fix&&c.fix.at(-1);
      const existe=await BD.le(idV(V)).catch(()=>null);
      diz(existe?.v?.fim===V.fim&&existe.v.ini===V.ini&&existe.v.fix?.length===V.fix.length?'A volta ficou no telemóvel. Abre o CoNotes outra vez para voltar a pô-la na fila.':copia?'O telemóvel não tem espaço. A volta ficou numa cópia: liberta espaço e abre outra vez o CoNotes.':u?`O telemóvel não tem espaço. Desta volta só ficaram guardados os primeiros ${mmss(u[0]/1000)}. Liberta espaço antes da próxima.`:'O telemóvel não tem espaço e esta volta perdeu-se. Liberta espaço antes da próxima.',12000)}
  }
  solta&&solta();
  if(rally)return;
  sair();if(!ok)return T={...T,ec:'rota'},pinta();T.t=t;T.V=gravar?V:null;T.nv=!gravar;return vai('fim')
};
const idV=v=>'v'+Math.round(v.ini).toString(36)+(v.u||'');
/* Só na edição de ensaio. A observação é facultativa, nunca altera a cópia de recuperação. */
const obs50=new WeakMap();
APP.inicio50=V=>{const lig=T.obs50;delete T.obs50;obs50.set(V,lig?{gps:[],lig}:{gps:[]})};
APP.fix50=(V,cru,v)=>{
  const o=obs50.get(V);if(!o)return;
  const real=Number.isFinite(v)&&v>=0;
  if(o.gps.length<2048)o.gps.push([Math.round(cru*1000),+real,real?v:null]);else o.incompleta=1
};
APP.fim50=(g,f)=>obs50.set(g,f);
async function poe50(id,d){
  const obs=obs50.get(d.v);
  if(obs)try{
    const voz=d.v.voz.map(g=>obs50.has(g)?{...g,fRaw:obs50.get(g)}:g);
    const autor={c:DON[id]?.c??FCH?.caixa};
    await BD.amostra(id,{...d,v:{...d.v,obs50:obs,voz}},autor);
    DON[id]=autor;return
  }catch(e){} // Nenhuma escrita parcial. Tentar a volta normal sem a amostra.
  await BD.poe(id,d);await dono(id)
}
async function poeVolta(d){const id=idV(d.v);let ok=1;try{await poe50(id,d);if(!FILA.includes(id))FILA.push(id)}catch(e){ok=0}jaS(300);return ok}
/* ---------- GPS das ligações e do roadbook ---------- */
let epGPS=0,epVista=0,velhasG=0;
const paraG=()=>{delete T.obs50;++epGPS;++epVista;if(GW!=null)navigator.geolocation.clearWatch(GW);GW=null;if(VO2){try{VO2.fechar()}catch(e){}VO2=null}GU=null;clearInterval(PED);PED=null;POS=null};
const agoraG=(f,erro)=>{const ep=++epGPS;h0=0;T.gps='';velhasG=0;
  const falha=e=>{if(ep!==epGPS)return;POS=null;
    T.gps=e.code===1?'Sem autorização para a localização. Autoriza-a no Chrome.':'Sem sinal de GPS.';
    if(erro)erro(T.gps);else pintaG()};
  if(!navigator.geolocation)return falha({});
  GW=navigator.geolocation.watchPosition(p=>{if(ep!==epGPS)return;const c=p.coords,recebido=Date.now(),at=recebido-p.timestamp;
    // Uma posição atrasada manda virar depois do cruzamento. Conta a idade real dela, não só a diferença para as anteriores (auditoria, 01/01/2027).
    const idade=Math.max(0,at); // Um carimbo adiantado não envelhece as posições seguintes.
    if(idade>2500||at< -3000){velhasG=3;const n=Math.round(Math.abs(at)/1000);T.gps=`O GPS chega atrasado ${n} s, ou a hora do telemóvel está errada. Sem indicações.`;const ja=T.est==='atrasado'||T.atr;T.est='atrasado';T.atr=1;if(!ja&&VO2){VO2.suspende();fala('GPS atrasado, sem indicações',NORMAL)}POS=null;if(erro)erro(T.gps);return erro?0:pintaG()}
    const nova={recebido,at,lat:c.latitude,lon:c.longitude,t:recebido-idade,idade,
      velocidade:c.speed==null||isNaN(c.speed)?undefined:c.speed,precisao:c.accuracy,rumo:c.heading};
    // A segunda só serve para localizar. A voz só recebe a terceira posição fresca.
    if(velhasG&&--velhasG){if(velhasG===1&&VO2&&GU)GU.passo(nova);return}
    T.atr=0;POS=nova;f(POS)},falha,{enableHighAccuracy:true,maximumAge:0,timeout:15000})};
const metros=(a,b)=>{const k=Math.cos(a[0]*KO)*111320;return Math.hypot((b[1]-a[1])*k,(b[0]-a[0])*110540)},rumo=(a,b)=>(Math.atan2((b[1]-a[1])*Math.cos(a[0]*KO),b[0]-a[0])/KO+360)%360;
// uma indicação que não se chegou a ouvir aparece escrita, com um sinal
const perdido=()=>{if(T.est==='sem_gps'||T.est==='atrasado')T.semD=1;else if(T.est==='em_rota'||T.est==='parado')T.semD=0;return!!T.semD},falhouL=e=>{if(e.tipo==='dita'&&e.categoria==='manobra'&&T.mv){clearTimeout(T.mvt);T.mv='';return pintaG()}if(!e.alvos?.length||e.categoria!=='manobra'||e.motivo!=='erro_de_voz')return;const t=T;t.mv='Não se ouviu: '+e.texto.replace(/^(depois, )?\d+, /,'');bip();clearTimeout(t.mvt);t.mvt=setTimeout(()=>{t.mv='';if(T===t)pintaG()},6000);pintaG()};
const falaG=()=>Voz.notas({fala,cala,voz:()=>VZ});
function guia50(guia,parcial){
  const plano=guia.planos[guia.indice]?.chamadas||[];
  const l=T.obs50={ini:Date.now(),alvos:plano.slice(0,256).map(x=>x.s_m),fix:[],voz:[]};
  if(parcial||plano.length>256)l.incompleta=1;
  let actual=null;
  const agora=()=>Date.now()-l.ini;
  function avisa(e){
    falhouL(e);
    if(e.categoria!=='manobra')return;
    if(e.tipo==='inicio'||e.tipo==='omitida'){
      const a={t:agora(),alvos:e.alvos,tipo:e.tipo,motivo:e.motivo};
      if(l.voz.length<256)l.voz.push(a);else l.incompleta=1;
      if(e.tipo==='inicio')actual=a
    }else if(actual){actual.tipo=e.tipo;actual.motivo=e.motivo;actual=null}
  }
  const leitor=(t,c,o)=>{
    const a=actual;
    if(a){const fim=o.fim;o.ini=()=>{a.i=agora()};o.fim=q=>{a.f=agora();fim(q)}}
    fala(t,c,o)
  };
  return {fala:Voz.notas({fala:leitor,cala,voz:()=>VZ}),avisa}
}
/* saiu da ligação: mostra onde está e o ponto mais perto do troço que falta. As indicações recomeçam sozinhas lá */
// No primeiro encontro após um salto, procurar no traçado inteiro, incluindo a partida.
const entradaPlano=(P,p)=>{
 let alvo=P[0],dist=metros(p,alvo);
 const k=Math.cos(p[0]*KO)*111320;
 for(let j=1;j<P.length;j++){
  const a=P[j-1],b=P[j],x=(p[1]-a[1])*k,y=(p[0]-a[0])*110540,
    dx=(b[1]-a[1])*k,dy=(b[0]-a[0])*110540,l=dx*dx+dy*dy;
  if(!l)continue;
  const u=Math.max(0,Math.min(1,(x*dx+y*dy)/l)),r=Math.hypot(x-u*dx,y-u*dy);
  if(r<dist){dist=r;alvo=[a[0]+u*(b[0]-a[0]),a[1]+u*(b[1]-a[1])]}
 }
 return [dist,alvo]
};
const perto=(P,s0,p)=>{let m=[1e9,null,0],s=0;for(let i=1;i<P.length;i++){s+=metros(P[i-1],P[i]);if(s<s0)continue;const d=metros(p,P[i]);if(d<m[0])m=[d,P[i],s]}return m};
function mapaF(P,p,alvo,dir){const k=Math.cos(p[0]*KO),X=a=>[(a[1]-p[1])*k*111320,-(a[0]-p[0])*110540],A=X(alvo),e=Math.max(120,Math.hypot(...A)*1.35),pt=a=>{const x=X(a);return(x[0]/e*150).toFixed(1)+','+(x[1]/e*150).toFixed(1)},perto1=P.filter(a=>{const x=X(a);return Math.abs(x[0])<e*2&&Math.abs(x[1])<e*2}),g=dir==null||isNaN(dir)?0:-dir;
  return`<svg class="mf" viewBox="-160 -160 320 320" role="img" aria-label="Mapa até à ligação"><g transform="rotate(${g})"><polyline points="${perto1.map(pt).join(' ')}" fill="none" stroke="#0B8DFF" stroke-width="7" stroke-linejoin="round"/><line x1="0" y1="0" x2="${pt(alvo).split(',')[0]}" y2="${pt(alvo).split(',')[1]}" stroke="#FFB20E" stroke-width="3" stroke-dasharray="7 7"/><circle cx="${pt(alvo).split(',')[0]}" cy="${pt(alvo).split(',')[1]}" r="9" fill="#FFB20E"/></g><path d="M0-15L11 13L0 6L-11 13Z" fill="#fff" stroke="#000" stroke-width="2"/></svg>`}
/* ---------- rally ---------- */
const chE=(z,d)=>z+'/'+d,nE=j=>nomeS(...T.L[j]),nEs=()=>{const n=T.vt?T.L.length/2:T.L.length;return(T.vt?(T.i<n?'Ida, especial ':'Regresso, especial '):'Especial ')+(T.i%n+1)+' de '+n},porF=()=>T.L.map((_,j)=>j).filter(j=>T.ts[j]==null&&!T.sal[j]),guardaR=(an=T.ec==='pausa'?T.an:T.ec)=>{
  if(!T.r0)return;
  const {r0,md,L,i,ts,sal,vt,de,ch,p0,z,d,velho}=T;
  // Guardar o progresso. Ao reabrir, a acção «Continuar» recria os sensores e o guia.
  return BD.poe('ral',structuredClone({ec:'pausa',an,r0,md,L,i,ts,sal,vt,de,ch,p0,z,d,velho,passagens:feitas(),dir:an==='lig'&&T.dir?1:0})).catch(()=>diz('Não consegui guardar o progresso do rally.'))
};
APP.partiu=()=>guardaR('parou');
async function comeca(y){
  // Conservar o ficheiro e os nomes de cada especial até acabar o rally, mesmo em pausa.
  const fixadas=(I?.rotas||[]).filter(r=>y.L.some(([z])=>z===r.id));
  if(!I?.ral.some(r=>r.id===y.id&&r.f===y.f)||y.L.some(([z])=>!fixadas.some(r=>r.id===z))){
    diz('Este rally ainda não chegou todo ao telemóvel. Abre-o com rede.');return larV()
  }
  const ep=++epVista;
  // Partir a outra hora desloca o horário inteiro; até meia hora de diferença vale o que está marcado.
  // A hora marcada mais próxima pode cair ontem ou amanhã. Comparar antes de arredondar.
  const agora=new Date,ag=agoraM(agora),prev=deH(y.h),marcada=prev+1440*Math.round((ag-prev)/1440);
  const m=Math.abs(ag-marcada)>30?Math.round(ag):marcada,h=hm(m),diaH=diaLocal(agora)+Math.floor(m/1440);
  T={ec:'lig',r0:{...y,h,diaH,fixadas},md:T.md,L:y.L.map(x=>[...x]),i:-1,ts:[],sal:[],vt:0,de:'A'};try{T.Y=1;if(!await ficha(y.f))throw 0;if(ep!==epVista)return}catch(e){diz('Este rally ainda não chegou todo ao telemóvel. Abre-o com rede.');return larV()}acorda();calibra();seguinte()}
function seguinte(){const k=porF()[0];if(k==null){if(!T.vt&&!T.ch){guardaR('ult');return vai('ult')}return lig(-1)}lig(k)}
async function lig(k,directo=false){const parcial50=T.ec==='pausa'||T.ec==='etapas'||directo;paraG();T.dir=directo?1:0;const ep=epVista;T.i=k;T.aChegar=0;T.ec='lig';guardaR('lig');APP.anda=1;T.pf=0;T.mv='';T.atr=0;ecOn();const Y=await ficha(T.r0.f);if(ep!==epVista)return;let candidata=ligHorario(Y,T.de,k<0?'B':chE(...T.L[k]),T.vt);T.H=Y?horarioActual(Y):null;T.ec='lig';T.s=0;T.gps='';T.est='a_localizar';T.fora=T.dir;
  let alvo=null;
  if(k>=0){const x=await rotaN(...T.L[k]).catch(()=>null);if(ep!==epVista)return;alvo=x?.s?.p?.[0]||x?.s?.livro?.route?.[0]}
  else if(!T.vt && Y?.b==='fim' && !Y.B)return fimR();
  else alvo=T.vt?Y?.A?.p:(Y?.B?.p||candidata?.b);
  // Saltaste uma especial e não há caminho directo calculado: serve a ligação do plano, a partir do sítio onde a apanhares
  let parte=0;if(!candidata&&k>0){const p=ligHorario(Y,chE(...T.L[k-1]),chE(...T.L[k]),T.vt);if(p?.m>0&&p.pts?.length>1){candidata=p;parte=1}}
  T.parte=parte;T.alvo=alvo;T.C=T.px=T.g=null;
  if(!alvo){
    T.gps='Falta o destino no telemóvel. Confere as etapas.';return pinta()
  }
  // m=0 pode corresponder a duas pontas distintas, até 15 m no PC.
  const g=T.g=candidata?.m>0 && candidata.pts?.length>=2 &&
    (!candidata.b || metros(alvo,candidata.b)<60) ? candidata : null;
  if(g&&k<0)alvo=T.alvo=g.pts.at(-1);   // a chegada pode estar fora da estrada: conta o fim da ligação
  const confirma=Guia.chegada(alvo,g,Object.values(Y?.lig||{}).map(x=>x?.b));
  if(g){const total=g.m,lv=g.livro||{steps:[{s:0,rel:0,ev:[],alts:[],cap:0},{s:total,rel:0,ev:[],alts:[],cap:0}]};T.C=g.livro?{st:lv.steps,H:RB.casas(lv.steps)}:null;GU=Guia.cria({tipo:'ligacao',retomar:!!T.parte,pts:g.pts,m:total,livro:lv},{seguinte:k<0?'fim':'especial'});VO2=Voz.cria({guia:GU,...(k<0?{fala:falaG(),avisa:falhouL}:guia50(GU,parcial50)),aoSilencio:()=>{T.est='sem_gps';pintaG()}})}
  if(T.parte)T.fora=1;
  if(avisosL().some(t=>/vau/.test(t)))fala('Atenção, esta ligação tem um vau',NORMAL);
  pinta();agoraG(p=>{if(T.ec!=='lig')return;T.gps='';let e=null;if(VO2){e=VO2.passo(p);T.s=e.s;if(e.estado==='fora_da_rota'&&!T.fora){T.fora=1;T.dir=0;const ef=epGPS;setTimeout(()=>{if(ef===epGPS&&VO2&&T.fora&&!T.dir)VO2.iniciaRegresso()},2500)}else if(T.fora&&(e.estado==='em_rota'||e.estado==='parado'))T.fora=0;T.est=e.estado;T.px=e.proxima;T.fal=e.distancia;}else T.est='sem_ligacao';
    const l=T.obs50;
    if(l&&e){
      if(l.fix.length<2048)l.fix.push([p.recebido-l.ini,e.s,Math.round(p.at),p.precisao,e.estado]);
      else l.incompleta=1
    }
    if(confirma(p,e,!!T.dir))return chegou();
    if(e && (e.estado==='aguarda_pronto'||e.estado==='terminado') || !g){
      T.est='alvo';
      T.gps='Confirma a posição e pára no destino. Se necessário usa «Já cheguei».'
    }
    pintaG()})}
function chegou(){if(T.ec!=='lig'||T.aChegar)return;T.aChegar=1;const entrada=T.obs50;paraG();if(T.i<0)return fimR();const[z,d]=T.L[T.i];fala('Chegaste ao início da especial. Pára e carrega em Pronto.',NORMAL);especial(z,d,T.md,entrada)}
/* os avisos da ligação: o vau fica sempre à vista e diz-se logo à saída; os outros saem do ecrã ao fim de 300 m */
const avisosL=()=>(T.g?.avisos||[]).filter(t=>!/Calculada na Internet/.test(t));
function ligE(){lar(`<p class="cen">${T.vt?'Regresso':'Ligação'} para <b>${esc(T.i<0?'a chegada':nE(T.i))}</b></p><p class="cen mut" id="hr"></p>${avisosL().map(t=>`<p class="cen ${/vau/.test(t)?"es":"mut"}" data-av>${esc(t)}</p>`).join("")}<div id="gx" class="gx"></div>${esp}<p class="es cen" id="av2"></p><div class="gt"><button id="pz">Pausa</button><button id="et">Etapas</button></div><button class="c" id="ja">Já cheguei</button>`);liga('#pz',pausa);liga('#et',etapas);if(!T.alvo)q('#ja').disabled=true;else liga('#ja',()=>dois('#ja','Confirmar chegada',chegou));pintaG()}
function pintaG(){const e=q('#gx');if(!e)return;if(T.ec==='rb')return pintaRB();if(T.ec!=='lig')return;const hr=q('#hr');if(hr){const t=atraso();if(hr.dataset.t!==t){hr.dataset.t=t;hr.innerHTML=t}}if(T.s>300)qq('[data-av]:not(.es)').forEach(e=>e.hidden=true);const a=q('#av2'),p=POS&&[POS.lat,POS.lon],g=T.g;a.textContent=T.mv||T.gps||(T.est==='sem_gps'?'Sem sinal de GPS.':T.est==='a_localizar'||T.est==='incerto'&&!T.s?'À procura do GPS…':'');
  if(T.est==='alvo'&&p&&T.alvo){
    const d=metros(p,T.alvo);
    e.innerHTML=mapaF([T.alvo],p,T.alvo,POS.rumo)+'<div class="rel">'+Math.round(d)+' m</div><p class="cen mut">Em linha recta até ao destino.</p>';return
  }
  const longe=T.fora||T.est==='sem_ligacao';
  if(longe&&p&&T.alvo){const P=g?g.pts:[T.alvo],dr=metros(p,T.alvo),n=g?(T.parte&&!T.s?entradaPlano(P,p):perto(P,T.s||0,p)):null,dir=!g||T.dir,al=dir?T.alvo:n[1]||T.alvo,d=dir?dr:n[0];
    e.innerHTML=`<p class="cen es">${g?(dir?'Directo à especial':T.parte&&!T.s?'Não há caminho calculado daqui. As indicações começam no ponto amarelo':'Volta à ligação no ponto amarelo'):'Sem ligação calculada: segue a seta'}</p>${mapaF(P,p,al,POS.rumo)}<div class="rel">${L10(d)}</div><p class="cen mut">Em linha recta. ${dir?'':'As indicações recomeçam sozinhas quando lá chegares.'}</p>${g&&T.i>=0?`<div class="pi"><button id="d0" class="${dir?'':'on'}">Voltar à ligação<br>${L10(n[0])}</button><button id="d1" class="${dir?'on':''}">Ir directo à especial<br>${L10(dr)}</button></div>${dir&&g.via?.length?'<p class="es cen">Assim saltas o ponto de passagem.</p>':''}`:''}`;liga('#d0',()=>{T.dir=0;VO2&&VO2.iniciaRegresso();pintaG()});liga('#d1',()=>{T.dir=1;pintaG()});return}
  if(p)T.dir=0;if(!g||!T.C){e.innerHTML=`<div class="rel">${g?g.curta?Math.max(0,Math.round(g.m-T.s))+' m':L10(Math.max(0,g.m-T.s)):''}</div><p class="cen mut">${g?.curta?'Falta até ao fim deste trecho.':g?'Falta até ao fim da ligação. Ainda não tem roadbook: abre o CoNotes no PC, com Internet.':''}</p>`;return}
  const px=T.px&&!T.px.fim?T.px:null,k=px?px.casa-1:T.C.st.length-1,f=Math.max(0,(px?px.s_m:g.m)-T.s);e.innerHTML=`<div class="kmt"><span>${px?'Daqui a':'Chegada a'}<br><b>${perdido()?'…':L10(f)}</b></span><span class="dir2">Faltam<br><b>${perdido()?'…':L10(Math.max(0,g.m-T.s))}</b></span></div><div class="rbk">${T.C.H[k]}</div>${px&&px.rua?`<p class="rua">${esc(px.rua)}</p>`:''}`}
/* ---------- roadbook ---------- */
function espera(x){const st=x.s.livro.steps;T.C={st,H:RB.casas(st)};T.nm=x.R.nome[T.d];T.tot=x.s.livro.sum.tot;const ini=x.s.livro.route[0];lar(`<h1>${esc(T.nm)}</h1><p>${T.r0?`${nEs()}, em roadbook.`:'Em roadbook.'}</p><p id="gx0">À procura do GPS…</p>${esp}<button class="gd" id="pe">Pronto</button>${T.r0?'<div class="gt"><button id="pz">Pausa</button><button id="et">Etapas</button></div>':'<button class="c" id="vo">Voltar</button>'}`);acorda();ecOn();
  let testa=Guia.chegada(ini,null),pronta=false;
  const info=t=>{const e=q('#gx0');if(e)e.textContent=t};
  agoraG(p=>{
    const d=metros([p.lat,p.lon],ini);
    pronta=T.r0?testa(p):Number.isFinite(p.precisao)&&p.precisao>=0&&p.precisao<=15&&d<40;
    info('GPS ±'+Math.round(p.precisao)+' m. '+(pronta?'Na partida.':d>25?'Partida a '+L10(d)+'.':'Pára na partida e aguarda GPS estável.'))
  },t=>{testa=Guia.chegada(ini,null);pronta=false;info(t)});
  liga('#pz',pausa);liga('#et',etapas);liga('#vo',()=>{paraG();sair();vai('rota')});
  liga('#pe',()=>{
    if(T.ec!=='rb0'||document.hidden)return;
    if(!pronta||!POS||!(Date.now()-POS.t<=3000&&POS.t<=Date.now()+500))return info('Pára na partida e aguarda GPS estável.');
    paraG();correRB(x)
  })}
function correRB(x){T.ec='rb';APP.partiu();T.s=0;T.k=1;T.gps='';T.t0=Date.now();T.fora=0;APP.anda=1;preso();GU=Guia.cria({tipo:'roadbook',pts:x.s.livro.route,livro:x.s.livro,m:x.s.livro.sum.tot},{seguinte:'fim'});VO2=Voz.cria({guia:GU,fala:falaG(),avisa:falhouL,aoSilencio:()=>{T.est='sem_gps';pintaG()}});pinta();
  agoraG(p=>{if(T.ec!=='rb')return;T.gps='';const e=VO2.passo(p);T.s=e.s;if(e.estado==='fora_da_rota'&&!T.fora){T.fora=1;apita();fala('Atenção, fora da rota',NORMAL)}else if(T.fora&&e.estado==='em_rota'){T.fora=0;fala('De volta à rota',NORMAL)}T.est=e.estado;const S=T.C.st;let k=S.findIndex(c=>c.s>T.s);T.k=k<0?S.length-1:k;if(e.estado==='terminado')return fimRB();pintaG()})}
function rbE(){if(!T.C||!GU)return T.r0?lig(T.i):larV();lar(`<div id="gx" class="gx"></div>${esp}<p class="es cen" id="av2"></p><button class="vm c" id="pp">Parar</button>`);liga('#pp',()=>dois('#pp','Outra vez para parar',()=>{paraG();if(T.r0)return vai('parou');APP.anda=0;sair();T={ec:'rota',id:T.z,inv:T.d,md:1};pinta()}));pintaG()}
function pintaRB(){const f=Math.max(0,T.C.st[T.k].s-T.s),v=nk(T.s/1000);q('#av2').textContent=T.mv||T.gps||(T.fora?'Fora da rota. As casas voltam sozinhas quando regressares.':T.est==='sem_gps'?'Sem sinal de GPS.':T.est==='a_localizar'?'À procura do GPS…':'');q('#gx').innerHTML=`<div class="kmt"><span>Total<br><b>${v}</b></span><span class="dir2">Faltam<br><b class="fl">${perdido()?'…':L10(f)}</b></span></div><div class="rbk">${T.C.H[T.k]}</div>${T.C.H[T.k+1]?`<h5>A seguir</h5><div class="rbk sg">${T.C.H.slice(T.k+1,T.k+3).join('')}</div>`:''}`}
function fimRB(){const t=(Date.now()-T.t0)/1000;paraG();fala('Fim da especial',NORMAL);if(T.r0){return concluida(t)}APP.anda=0;sair();T.t=t;T.V=null;vai('fim')}
/* ---------- gerir o rally ---------- */
function dois(s,t,f){const b=q(s);if(b.dataset.c)return f();b.dataset.c=1;b.dataset.h=b.innerHTML;b.textContent=t;setTimeout(()=>{if(b.isConnected){delete b.dataset.c;b.innerHTML=b.dataset.h}},3000)}
function pausa(){paraG();largaGPS();cala();T.an=T.ec==='pausa'||T.ec==='etapas'?T.an:T.ec;T.ec='pausa';T.p0=T.p0||Date.now();APP.anda=0;guardaR();sair();pinta()}
function pausaE(){lar(`<h1>Rally em pausa</h1><div class="rel" id="rel"></div><p class="cen">${T.an==='ult'?'Acabaste as especiais.':T.i<0?'Falta só chegar.':'A seguir: '+esc(nE(T.i))}</p><h5>Ver</h5><div class="gt"><button data-ver="c">Caderno</button><button data-ver="r">Roadbook</button><button data-ver="m">Mapa</button></div>${esp}<button class="gd" id="co">Continuar</button><div class="gt"><button id="et">Etapas</button><button id="gs">Guardar e sair</button></div><button class="vm c" id="tr">Terminar o rally</button>`);const r=()=>{const e=q('#rel');e?e.textContent=mmss((Date.now()-T.p0)/1000):clearInterval(PED)};r();clearInterval(PED);PED=setInterval(r,500);
  liga('#co',()=>{T.p0=0;acorda();continua()});liga('#et',etapas);liga('#gs',larV);liga('#tr',()=>dois('#tr','Confirmar: terminar',fimR));ligaVer()}
/* «Continuar»: volta à ligação que ficou a meio e entra no ponto que faltar, onde quer que estejas */
function continua(){if(T.an==='ult')return vai('ult');if(T.an==='parou')return vai('parou');if(T.an==='esp'||T.an==='rb0')return APP.anda=1,especial(...T.L[T.i],T.md);lig(T.i,T.an==='lig'&&T.dir)}
function etapas(){if(T.ec!=='pausa'){paraG();largaGPS();cala();T.an=T.ec;T.ea=T.ec}else T.ea='pausa';T.ec='etapas';pinta()}
// desistir de uma repetição deixa o tempo que já lá estava
const desiste=()=>{const v=T.velho?.[T.i];if(v!=null){T.ts[T.i]=v;delete T.velho[T.i]}else T.sal[T.i]=1};
const voltaE=()=>{if(T.ea==='pausa'){T.ec='pausa';return pinta()}continua()};
function etapasE(){lar(`<h1>Etapas</h1><p>Carrega numa para ir já para ela. As que já fizeste podem repetir-se.</p>${T.L.map((x,j)=>`<button data-j="${j}" class="${j===T.i?'ac':T.ts[j]!=null||T.sal[j]?'fe':''}"><span>${j+1}. ${esc(nE(j))}</span><small>${T.ts[j]!=null?'✓ '+mmss(T.ts[j]):T.sal[j]?'saltada':j===T.i?'a seguir':''}${T.ts[j]==null&&!T.sal[j]&&T.H?.[j]?.h>=0?' '+hm(T.H[j].h):''}</small></button>`).join('')}${esp}${T.i>=0&&T.ts[T.i]==null?`<button class="c" id="sj">Saltar a ${T.i+1}.ª</button>`:''}<button class="c" id="ve">Voltar</button>`);
  qq('[data-j]').forEach(b=>b.onclick=()=>{const j=+b.dataset.j;feitas();for(const k in T.velho||{})if(T.ts[k]==null&&!T.sal[k])T.ts[k]=T.velho[k];T.velho={};if(T.ts[j]!=null)T.velho[j]=T.ts[j];T.ts[j]=null;T.sal[j]=0;T.p0=0;acorda();lig(j)});liga('#ve',voltaE);liga('#sj',()=>{desiste();T.p0=0;acorda();seguinte()})}
function parouE(){lar(`<h5>Paraste a especial</h5><h1>${esc(nE(T.i))}</h1><p>Esta passagem não conta.</p>${esp}<button class="gd" id="rp">Fazer outra vez</button><button class="c" id="sl">Seguir sem a fazer</button><button class="c" id="pz">Pausa</button>`);liga('#rp',()=>especial(...T.L[T.i],T.md));liga('#sl',()=>{desiste();T.de=chE(...T.L[T.i]);seguinte()});liga('#pz',pausa)}
function ultE(){const V=regresso(T.L),n=T.L.length,sl=T.sal.filter((x,j)=>x&&T.ts[j]==null).length;lar(`<h5>Fim da ida</h5><h1>E agora?</h1><p>${n===1?'No regresso passas pela especial ao contrário.':`No regresso passas pelas ${n} especiais ao contrário${sl?sl===1?', incluindo a que saltaste':', incluindo as que saltaste':''}:`}</p><ol class="rgs">${V.map(([z,d],k)=>{const j=n-1-k;return`<li><i>${k+1}</i><span>${esc(nomeS(z,d))}${T.sal[j]&&T.ts[j]==null?'<em>Saltada na ida</em>':''}</span></li>`}).join('')}</ol>${esp}<button class="gd men" id="re">Regressar pelo mesmo trajecto</button><button class="c" id="ch">Seguir para a chegada</button><button class="c" id="pz">Pausa</button>`);liga('#re',()=>{if(T.vt||T.ec!=='ult')return;T.vt=1;T.L=[...T.L,...regresso(T.L)];seguinte()});liga('#ch',()=>{T.ch=1;lig(-1)});liga('#pz',pausa)}
async function fimR(){paraG();APP.anda=0;const L=T.L.map((_,j)=>[nE(j),T.ts[j],T.sal[j]]);await BD.tira('ral').catch(()=>{});T={ec:'fim',ra:T.r0.n,L};
  // Os tempos já estão em L e cada volta leva a sua referência. As fichas ficam em IndexedDB.
  CH={};T0=null;if(!M)r=null;
  sair();pinta();fala('Fim do rally',NORMAL)}
function fimE(){const V=T.V;lar(T.ra?`<h1>Fim do rally</h1><p>${esc(T.ra)}</p>${T.L.map((x,i)=>`<div class="ln3"><span>${i+1}. ${esc(x[0])}</span><span>${x[1]!=null?mmss(x[1]):x[2]?'saltada':'por fazer'}</span></div>`).join('')}<p id="fil" class="es"></p>${esp}<button class="az" id="vo">Voltar ao início</button>`:`<p>${esc(nomeS(T.z,T.d))}</p><div class="rel">${mmss(T.t)}</div>${V?.recce?'<p class="es">'+esc(indicacao69(M69))+'. Vê onde no mapa da rota.</p>':''}${V?`<p class="cen">${V.voz.filter(x=>x.f!=null).length} notas ditas${V.voz.some(x=>x.perdida||x.x)?', '+V.voz.filter(x=>x.perdida||x.x).length+' em falta':''}.</p>`:`<p class="cen mut">${T.nv?'Esta volta não ficou guardada: o GPS deu posições a menos.':'Em roadbook não se compara com o calculado.'}</p>`}<p id="fil" class="es"></p>${V?'<p class="mut cen">Vê no PC, em «Voltas», as velocidades e os sítios onde ganhaste ou perdeste.</p>':''}${esp}<button class="gd men" id="iv">Fazer no sentido inverso</button><button class="c" id="vo">Voltar ao início</button>`);liga('#vo',larV);
  /* 31/12/2026 (Valter): acabada a especial, já se está na partida do outro sentido */
  liga('#iv',()=>{const{z,rb,guardado}=T,d=1-T.d;T={ec:'fim',id:z,inv:d,md:rb,guardado};acorda();especial(z,d,rb)})}
/* ---------- ver o caderno, o roadbook e o mapa, com o carro parado (Valter, 31/12/2026) ---------- */
let VE=null;
// «Continuar» pode ainda estar a ler a especial, com os botões da pausa no ecrã.
const ligaVer=()=>{const t=T,de=T.ec;qq('[data-ver]').forEach(b=>b.onclick=()=>{
  if(T===t&&T.ec===de&&(de!=='pausa'||T.p0)&&b.isConnected)abreVer(b.dataset.ver)
})};
const fechaVer=()=>{largaM();const de=VE?.de||'lista';VE=null;vai(de)},largaM=()=>{if(VE?.gw!=null)navigator.geolocation.clearWatch(VE.gw);if(VE?.m)VE.m.remove();if(VE){VE.gw=null;VE.m=null;VE.rede=null;VE.irEu=0}};
/* as partes: uma rota só, ou as ligações e as especiais do rally pela ordem em que se fazem */
async function abreVer(aba){const ep=++epVista,de=T.ec,indice=I,ral=T.r0||I.ral.find(r=>r.id===T.id),L=T.r0?T.L:ral?ral.L:[[T.id,T.inv]],P=[],falta=()=>diz('Ainda não chegou tudo ao telemóvel. Abre o CoNotes com rede.');
  let incompleto=false;
  try{
    // O plano do PC guarda apenas a ida. «Regressar» já acrescentou a volta em T.L.
    const Y=ral?await ficha(ral.f):null;
    if(ral&&!Y)throw 0;
    const volta=ral&&(Y.b??ral.b)==='mesmo'&&!(T.r0&&(T.vt||T.ch));
    const ordem=volta?[...L,...[...L].reverse().map(([z,d])=>[z,1-d])]:L;
    let anterior='A';
    const lig=(a,b,n,alvo)=>{
      const g=ligHorario(Y,a,b,volta||T.vt);
      if(g?.m>0&&g.pts?.length>1&&(!alvo||!g.b||metros(alvo,g.b)<60))
        P.push({n:'Ligação para '+n,lig:1,p:g.pts,tot:g.m,lv:g.livro,cu:g.curta&&g.avisos?.[0]})
    };
    for(let i=0;i<ordem.length;i++){
      if(T.r0&&T.sal?.[i])continue;
      const [z,d]=ordem[i],w=rota(z,ral),x=w&&await ficha(w.f),s=x?.sent[d];if(!s)throw 0;
      const lv=s.livro,livro=w.so&&lv?.route?.length>1;
      const p=livro?lv.route:s.p?.length>1?s.p:lv?.route;
      if(ral){
        // Saltar na ligação e parar a meio da especial deixam origens diferentes.
        const origem=T.r0&&T.i===i&&T.ts?.[i]==null&&T.de||anterior;
        lig(origem,chE(z,d),w.nome[d],s.p?.[0]||lv?.route?.[0]);
        anterior=chE(z,d)
      }
      const rec69=!w.so&&s.tot?await le69(z,d,w.f,s.tot).catch(()=>null):null;
      P.push({rec69,n:(ral?i+1+'. ':'')+w.nome[d],num:ral?i+1:0,p,tot:livro?lv.sum.tot:s.tot||lv?.sum.tot,lv,tk:s.tk})
    }
    if(ral&&ordem.length){
      const voltaA=volta||T.r0&&T.vt,alvo=voltaA?Y.A?.p:Y.B?.p;
      if(voltaA||Y.b!=='fim'||Y.B)lig(T.r0&&T.i<0&&T.de||anterior,'B','a chegada',alvo)
    }
  }catch(e){incompleto=true}
  if(ep!==epVista||T.ec!==de)return;
  // Durante a leitura pode ter chegado outro índice. Não misturar a ordem anterior com as novas especiais.
  if(!T.r0&&indice!==I)return abreVer(aba);
  if(incompleto)return falta();
  VE={de,aba,P:P.filter(x=>x.p),n:ral?ral.n:P[0].n,foco:null,m:null,gw:null,y:{}};if(!VE.P.length){VE=null;return falta()}preso();vai('ver')}
/* o ponto a s metros do princípio */
const noKm=(x,s)=>{if(!x.c){x.c=[0];for(let i=1;i<x.p.length;i++)x.c.push(x.c[i-1]+metros(x.p[i-1],x.p[i]))}const f=s/x.tot*x.c.at(-1);let i=1;while(i<x.c.length-1&&x.c[i]<f)i++;const t=Math.max(0,Math.min(1,(f-x.c[i-1])/((x.c[i]-x.c[i-1])||1))),a=x.p[i-1],b=x.p[i];return[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]};
function verE(){if(!VE)return vai('lista');largaM();const{aba,P}=VE;
  lar(`<div class="gt ab">${[['c','Caderno'],['r','Roadbook'],['m','Mapa']].map(([k,t])=>`<button data-aba="${k}" aria-pressed="${aba===k}" class="${aba===k?'on':''}">${t}</button>`).join('')}</div><div id="vc" class="vc v-${aba}" tabindex="0"></div><button class="c" id="vv">Voltar</button>`,'ver');
  const C=q('#vc');liga('#vv',fechaVer);qq('[data-aba]').forEach(b=>b.onclick=()=>{VE.y[VE.aba]=C.scrollTop;VE.aba=b.dataset.aba;VE.foco=null;pinta()});
  const cab=(x,i)=>`<h2>${esc(x.n)}<small>${nk(x.tot/1000)} km</small></h2>`,toca=()=>C.onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;VE.y[VE.aba]=C.scrollTop;VE.foco=[+b.dataset.x,+b.dataset.s,b.dataset.t||''];VE.aba='m';pinta()};
  if(aba==='c'){const N=P.map((x,i)=>[x,i]).filter(([x])=>!x.lig);
    C.innerHTML=N.map(([x,i])=>cab(x)+linhas69(x.rec69)+(x.tk?`<div class="cdn">${x.tk.map(([h,s])=>`<span class="tk" data-x="${i}" data-s="${s}">${h}</span>`).join('')}</div>`:'<p class="mut">Só tem roadbook. As notas calculam-se no PC.</p>')).join('');
    // como no caderno: o km de cada linha fica na margem
    const margem=()=>C.querySelectorAll('.cdn').forEach(c=>{c.querySelectorAll('i').forEach(e=>e.remove());let y=-99;[...c.querySelectorAll('.tk')].forEach(e=>{if(e.offsetTop-y<12)return;y=e.offsetTop;const k=document.createElement('i');k.textContent=nk(e.dataset.s/1000);k.style.top=y+'px';k.style.height=e.offsetHeight+'px';c.append(k)})});margem();VE.margem=margem;document.fonts?.load('20px Kalam').then(()=>VE?.aba==='c'&&margem());toca()}
  else if(aba==='r'){C.innerHTML=P.map((x,i)=>cab(x)+(x.lv?`<div class="rbk">${RB.casas(x.lv.steps).map((h,k)=>`<div data-x="${i}" data-s="${x.lv.steps[k].s}" data-t="${k+1}">${h}</div>`).join('')}</div>`:x.cu?`<p class="mut">${esc(x.cu)}</p>`:'<p class="mut">O roadbook ainda não chegou. Abre o CoNotes no PC, com Internet.</p>')).join('');toca()}
  else mapaV(C);
  if(aba!=='m'&&VE.y[aba])C.scrollTop=VE.y[aba]}
let LFT=null;const leaf=()=>window.L?.map?Promise.resolve():LFT||(LFT=new Promise((ok,nao)=>{const e=document.createElement('script');e.src='leaflet.js';e.onload=ok;e.onerror=()=>{LFT=null;e.remove();nao(Error('mapa'))};document.head.append(e)}));
async function mapaV(C){const eu=VE;C.innerHTML='<div id="mpv"></div><p id="mpa" class="es" hidden></p><button id="eu" aria-label="Onde estou" hidden>Onde estou</button>';try{await leaf()}catch(e){C.textContent='Não consegui abrir o mapa. Tenta outra vez.';return}if(VE!==eu||VE.aba!=='m'||!C.isConnected||VE.m)return;
  const L=window.L,A='https://server.arcgisonline.com/ArcGIS/rest/services/',m=VE.m=L.map('mpv',{zoomControl:false,zoomSnap:.5});m.attributionControl.setPrefix('');let foi=0;const av=t=>{if(VE?.m!==m)return;const e=q('#mpa');if(e){e.textContent=t;e.hidden=!t}};
  L.tileLayer(A+'World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:20,maxNativeZoom:19,attribution:'Imagem © Esri, estradas © OpenStreetMap'}).on('tileerror',()=>foi||av('Sem rede: só se vê o traçado.')).on('tileload',()=>{foi=1;if(navigator.onLine!==false)av('')}).addTo(m);L.tileLayer(A+'Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}',{maxZoom:20,maxNativeZoom:19,opacity:.6}).addTo(m);L.tileLayer(A+'Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',{maxZoom:20,maxNativeZoom:19}).addTo(m);
  // A ligação pode voltar sem novo gesto no mapa. Recarregar só as imagens, sem mover o foco.
  VE.rede=ligada=>{
    if(VE?.m!==m)return;
    if(!ligada)return av(foi?'Sem rede. Só se mantêm as imagens já carregadas.':'Sem rede: só se vê o traçado.');
    foi=0;m.eachLayer(x=>{if(x instanceof L.TileLayer)x.redraw()})
  };
  if(navigator.onLine===false)VE.rede(false);
  const P=VE.P,ral=P.some(x=>x.lig||x.num),et=(p,t,c)=>L.marker(p,{keyboard:false,icon:L.divIcon({className:'mk '+c,html:'<b>'+esc(t)+'</b>',iconSize:null})}).addTo(m);
  [...P].sort((a,b)=>(b.lig||0)-(a.lig||0)).forEach(x=>{L.polyline(x.p,{color:'#000',weight:x.lig?6:9,opacity:.6,interactive:false}).addTo(m);L.polyline(x.p,{color:x.lig?'#35A7FF':'#FFB20E',weight:x.lig?3:5,interactive:false}).addTo(m)});
  mapa69(C,L,m,P);
  if(ral){et(P[0].p[0],'Partida','pt');P.forEach(x=>{if(!x.lig)et(x.p[0],x.num,'es1')});et(P.at(-1).p.at(-1),'Chegada','ch')}else{et(P[0].p[0],'Partida','pt');et(P[0].p.at(-1),'Fim','ch')}
  const tudo=()=>m.fitBounds(L.latLngBounds(P.flatMap(x=>x.p)),{paddingTopLeft:[32,64],paddingBottomRight:[32,Math.min(186,C.clientHeight*.43)],animate:false});
  if(VE.foco){const[i,s,t]=VE.foco,x=P[i],lv=t&&x.lv;
    // A casa pode estar num eixo diferente do caderno. Usar o ponto do livro, como no PC.
    const p=lv?.steps?.[+t-1]?.p||noKm(lv?.route?.length>1?{p:lv.route,tot:lv.sum.tot}:x,s);
    et(p,t?'Casa '+t:'km '+nk(s/1000),'aq');m.setView(p,17,{animate:false})}else tudo();
  // Só reenquadrar a vista geral. Uma nota, o GPS, um arrasto ou uma ampliação deixam de seguir o enquadramento automático.
  if(!VE.foco){
    let geral=true;
    m.on('movestart zoomstart',()=>{geral=false});
    m.on('resize',()=>{if(geral&&VE?.m===m){tudo();geral=true}})
  }
  // a tua posição, se o telemóvel já a dá a esta página
  const st=await navigator.permissions?.query({name:'geolocation'}).catch(()=>null);if(VE!==eu||VE.m!==m)return;let b=null;const segue=()=>{if(VE.gw==null)VE.gw=navigator.geolocation.watchPosition(p=>{if(VE?.m!==m)return;const c=[p.coords.latitude,p.coords.longitude],n=!b;if(b)b.setLatLng(c);else b=L.circleMarker(c,{radius:8,color:'#fff',weight:3,fillColor:'#0B62E0',fillOpacity:1}).addTo(m);if(n&&VE.irEu){VE.irEu=0;m.setView(c,Math.max(16,m.getZoom()))}},()=>{if(VE?.m===m&&VE.irEu){VE.irEu=0;diz('Sem posição do GPS.')}},{enableHighAccuracy:true,timeout:15000,maximumAge:3000})};
  if(navigator.geolocation){const e=q('#eu');e.hidden=false;e.onclick=()=>{if(b)return m.setView(b.getLatLng(),Math.max(16,m.getZoom()));VE.irEu=1;segue()};if(st?.state==='granted')segue()}}
addEventListener('resize',()=>{if(VE&&T.ec==='ver'){VE.m?.invalidateSize();VE.aba==='c'&&VE.margem?.()}});
let td=0;const diz=(t,ms=4500)=>{const e=q('#to');e.textContent=t;e.hidden=false;clearTimeout(td);td=setTimeout(()=>e.hidden=true,ms)};
/* aberta no Chrome ou pelo ícone (31/12/2026: pelo ícone ficava a barra do telemóvel): ao primeiro toque passa a ecrã inteiro, e volta a ele no toque seguinte se saíres */
const inteiro=e=>{if(e.target.closest?.('#pw')||!SEG||document.fullscreenElement||modo('fullscreen'))return;try{const p=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen({navigationUI:'hide'});p&&p.catch(()=>{})}catch(e){}};document.addEventListener('click',inteiro,true);
/* ---------- arranque ---------- */
(async()=>{qq('[data-p]').forEach(b=>b.onclick=()=>piso(b.dataset.p));const h=location.hash.slice(1);try{SEG=await BD.le('segredo')||''}catch(e){diz('O telemóvel não deixou ler o que está guardado. Fecha o CoNotes e abre-o outra vez.',12000);return lar('<div class="meio"><h1>CoNotes</h1><p>Não consegui abrir o que está guardado. Fecha a app e abre-a outra vez.</p></div>')}const antigo=SEG;
  const codigo=/^[A-Za-z0-9_-]{43}$/.test(h);
  if(codigo)history.replaceState(null,'',location.pathname+location.search);
  const pendentes=['c1-pend','c1-curso'];
  try{pendentes.push(...Object.keys(localStorage).filter(k=>/^c1-pend-\d+(-[a-z0-9]+)?$/.test(k)))}catch(e){if(codigo&&h!==antigo)return diz('Não consegui conferir as voltas guardadas. Abre o CoNotes outra vez.',12000)}
  try{
    DON=await BD.le('donos')||{};DON0=structuredClone(DON);
    const guardadas=(await BD.nomes()).filter(n=>/^v[a-z0-9]{4,20}$/.test(n));
    if(codigo&&h!==antigo){
      // Atribuir também parciais e cópias de recurso ANTES de trocar de PC.
      const ids=new Set(guardadas);
      for(const kk of pendentes){
        // se a leitura falhar, não se troca de PC: a volta podia seguir para o PC errado
        const cru=localStorage.getItem(kk);let c=null;try{c=JSON.parse(cru)}catch(e){}
        if(c&&Array.isArray(c.fix)&&c.modo==='gps')ids.add(idV(c))
      }
      const cx=antigo?(await FC.chaves(antigo)).caixa:'origem-desconhecida';
      for(const id of ids)if(!DON[id]?.c)DON[id]={c:cx};
      if(ids.size)await gDon();
      await BD.tira('indice');await BD.poe('segredo',h);SEG=h
    }
    FILA=guardadas.filter(n=>!DON[n]?.s)
  }catch(e){return diz('Não consegui conferir a origem das voltas. Abre o CoNotes outra vez.',12000)}
  if(codigo)try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
  I=await BD.le('indice').catch(()=>null)||null;SY.quando=I?le('c1-quando',0):0;
  for(const kk of pendentes){
    const c=le(kk,null);
    if(!c||!Array.isArray(c.fix)||c.modo!=='gps')continue;
    const parcial=kk==='c1-curso'||c.fim==null;
    // Outra janela ainda está a fazer esta volta: não lhe mexer.
    if(parcial&&await emCurso(kk,c))continue;
    // Preservar também a passagem interrompida com mais de 20 s e pelo menos 6 posições,
    // tal como ao parar à mão. Manter as cópias com mais de 20 posições já aceites.
    const curta=parcial&&c.fix.length<=20&&!(c.fix.at(-1)?.[0]>20000);
    if(dados69(c))try{await salva69(c)}catch(e){diz('Emendas em cópia de recurso.',8000);continue}
    if(!dados69(c)&&(c.fix.length<=5||curta)||FILA.includes(idV(c))||DON[idV(c)]?.s){tiraL(kk);continue}
    if(!c.ff&&(!I||!rota(c.z)))continue;
    if(parcial){c.fim=c.ini+Math.max(c.fix.at(-1)?.[0]||0,c.recce?.emendas?.at(-1)?.t||0);c.ok=false}
    try{
      // As notas com que se andou, mesmo que a rota já tenha mudado.
      const fx=c.ff?await ficha(c.ff):null;if(c.ff&&!fx){if(parcial)guarda(kk,{...c,fim:undefined,ok:undefined});continue}
      const x=fx?{s:fx.sent[c.sd]}:await rotaN(c.z,c.sd);
      if(c.cx&&!DON[idV(c)]?.c){DON[idV(c)]={c:c.cx};await gDon()}   // a volta é do PC com que começou
      if(await poeVolta({v:c,r:{n:c.rota,z:c.z,sd:c.sd,ff:c.ff,f:x.s.n,tot:x.s.tot,p:x.s.p,vps:x.s.vps,evs:x.s.evs,vp:x.s.vps.s,ev:x.s.evs.s,tk:x.s.tk}}))tiraL(kk)
    }catch(e){} // falta a rota ou a gravação falhou. Repetir na próxima abertura.
  }
  history.pushState(1,'');await larV()})();
/* versão nova: entra sozinha, mas só com a app na lista de rotas, nunca a meio de uma volta ou de um rally */
if('serviceWorker'in navigator){const sw=navigator.serviceWorker;let RG=null,tinha=!!sw.controller;const livre=()=>T.ec==='lista'&&SEG&&!SY.a,troca=()=>{if(RG&&RG.waiting&&sw.controller&&livre())RG.waiting.postMessage('ja')};
  sw.addEventListener('controllerchange',()=>{if(tinha&&livre())location.reload();tinha=true});
  sw.register('sw.js').then(r=>{RG=r;setInterval(troca,3000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(()=>{})}
window._app={get T(){return T},get I(){return I},get SY(){return SY},get FILA(){return FILA},sinc:()=>jaS(0),get GU(){return GU}}})();
