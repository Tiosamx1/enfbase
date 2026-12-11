/* Instrumental cirúrgico: fichas no formato de cartão. Textos escritos para o EnfBase e desenhos em SVG feitos para o EnfBase
   (ilustrativos, fora de escala). Lista organizada pelos tempos cirúrgicos. */
const CIR_G={die:'Diérese',hem:'Hemostasia',pre:'Preensão',afa:'Afastamento',sin:'Síntese',esp:'Especiais',lap:'Videolaparoscopia'};

/* ---------- desenho ---------- */
const CS={f:'#e3e9ee',s:'#5f6f7d',h:'#f7f9fb',d:'#8a99a6'};
const R=n=>Math.round(n*10)/10;
/* linha central da mandíbula: devolve pontos [x,y,θ] do encaixe até a ponta (θ = desvio da vertical, em graus) */
function cirPath(o,cx,y0){
  const n=48,ds=o.J/n,pts=[];let x=cx,y=y0;
  for(let i=0;i<=n;i++){const t=i/n;const th=cirTheta(o,t)*Math.PI/180;pts.push([x,y,th]);x+=Math.sin(th)*ds;y-=Math.cos(th)*ds}
  return pts;
}
function cirTheta(o,t){
  const b=o.bend||'reta';
  if(b==='reta')return 0;
  if(b==='curva')return (o.ang||32)*Math.pow(t,1.6);
  if(b==='angulo')return t<(o.at||.55)?0:Math.min(1,(t-(o.at||.55))/.18)*(o.ang||85);
  if(b==='satinsky')return t<.25?0:(o.ang||115)*Math.pow((t-.25)/.75,.9);
  return 0;
}
/* mandíbula fechada: contorno, linha de fechamento e padrão de serrilha */
function cirJaw(o,cx,y0){
  const P=cirPath(o,cx,y0),w=t=>o.wL+(o.wT-o.wL)*t,n=P.length-1;
  const E=(i,s)=>{const [x,y,th]=P[i],ww=w(i/n)/2*s;return [x+Math.cos(th)*ww,y+Math.sin(th)*ww]};
  const L=P.map((p,i)=>E(i,-1)),Rr=P.map((p,i)=>E(i,1));
  const [tx,ty,tth]=P[n],tw=w(1)/2;
  const tip=`Q${R(tx+Math.sin(tth)*tw*1.4)} ${R(ty-Math.cos(tth)*tw*1.4)} `;
  let d='M'+L.map(p=>R(p[0])+' '+R(p[1])).join('L')+tip+Rr.slice().reverse().map(p=>R(p[0])+' '+R(p[1])).join('L')+'Z';
  let s=`<path d="${d}" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.3"/>`;
  s+=`<path d="M${P.map(p=>R(p[0])+' '+R(p[1])).join('L')}" stroke="${CS.s}" stroke-width=".8" fill="none"/>`;
  const sr=o.serr||'part',a0=sr==='part'?.5:.04;
  if(sr==='part'||sr==='full'){for(let i=Math.ceil(a0*n);i<=n-1;i++){const a=E(i,-.85),b=E(i,.85);s+=`<path d="M${R(a[0])} ${R(a[1])}L${R(b[0])} ${R(b[1])}" stroke="${CS.d}" stroke-width=".7"/>`}}
  if(sr==='long'||sr==='atr'){const off=sr==='atr'?[-.5,.5]:[-.5,.5];off.forEach(k=>{s+=`<path d="M${P.slice(Math.ceil(n*.08)).map((p,i)=>{const q=E(i+Math.ceil(n*.08),k);return R(q[0])+' '+R(q[1])}).join('L')}" stroke="${CS.d}" stroke-width="${sr==='atr'?1.1:.8}" ${sr==='atr'?'stroke-dasharray="1.4 1.6"':''} fill="none"/>`})}
  if(o.cross){for(let i=Math.ceil(.78*n);i<=n-1;i++){const a=E(i,-.85),b=E(i,.85);s+=`<path d="M${R(a[0])} ${R(a[1])}L${R(b[0])} ${R(b[1])}" stroke="${CS.d}" stroke-width=".6"/>`}}
  if(o.teeth){const [x,y,th]=P[n];const ux=Math.sin(th),uy=-Math.cos(th);s+=`<path d="M${R(x-Math.cos(th)*3)} ${R(y-Math.sin(th)*3)}l${R(ux*4)} ${R(uy*4)}M${R(x+Math.cos(th)*3)} ${R(y+Math.sin(th)*3)}l${R(ux*4)} ${R(uy*4)}" stroke="${CS.s}" stroke-width="1.4"/>`}
  if(o.tip==='ring'){const [x,y,th]=P[n];const r=(o.tipR||7);s+=`<ellipse cx="${R(x+Math.sin(th)*r)}" cy="${R(y-Math.cos(th)*r)}" rx="${R(r*.8)}" ry="${R(r*1.25)}" transform="rotate(${R(th*180/Math.PI)} ${R(x+Math.sin(th)*r)} ${R(y-Math.cos(th)*r)})" fill="#fff" stroke="${CS.s}" stroke-width="${o.tipW||3}"/>`}
  if(o.tip==='hook'){const [x,y]=P[n];s+=`<path d="M${R(x-4)} ${R(y+2)}q-2-9 5-11M${R(x+4)} ${R(y+2)}q2-9-5-11" stroke="${CS.s}" stroke-width="2" fill="none"/>`}
  if(o.clip){const [x,y,th]=P[n];s+=`<path d="M${R(x-5)} ${R(y+2)}L${R(x)} ${R(y-12)}L${R(x+5)} ${R(y+2)}" stroke="#b88a3d" stroke-width="2.2" fill="none"/>`}
  return {svg:s,P,tip:P[n],mid:P[Math.round(n*.55)]};
}
/* instrumento inteiro (anéis, hastes, cremalheira, articulação, mandíbula) */
function cirClamp(o,cx,yL,k){
  k=k||1;const rr=24*k,dx=36*k,yR=yL+(o.H||230)*k,ySh=yL+12*k;
  const shank=sx=>`<path d="M${cx-sx*3*k} ${ySh}L${cx+sx*(dx-rr*.42)} ${yR-rr*.92}L${cx+sx*(dx-rr*.08)} ${yR-rr*.98}L${cx+sx*4*k} ${ySh}Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.2"/>`;
  const ring=sx=>`<circle cx="${cx+sx*dx}" cy="${yR}" r="${rr}" fill="none" stroke="${CS.s}" stroke-width="${7*k}"/><circle cx="${cx+sx*dx}" cy="${yR}" r="${rr}" fill="none" stroke="${o.gold?'#d8b54a':CS.f}" stroke-width="${4.4*k}"/>`;
  const yC=yR-rr-14*k,xc=t=>cx+(dx-rr*.25)*t;
  let rat=`<rect x="${R(xc(-.62))}" y="${yC}" width="${R(xc(.62)-xc(-.62))}" height="${7*k}" rx="${2*k}" fill="${CS.f}" stroke="${CS.s}" stroke-width="1"/>`;
  for(let i=-3;i<=3;i++)rat+=`<path d="M${cx+i*3.2*k} ${yC}v${7*k}" stroke="${CS.s}" stroke-width=".7"/>`;
  const jaw=cirJaw({...o,J:o.J*k,wL:o.wL*k,wT:o.wT*k},cx,yL-8*k);
  const lock=`<rect x="${cx-9*k}" y="${yL-10*k}" width="${18*k}" height="${22*k}" rx="${4*k}" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.2"/><circle cx="${cx}" cy="${yL+1*k}" r="${4*k}" fill="${CS.h}" stroke="${CS.s}"/><path d="M${cx-2.5*k} ${yL+1*k-1.5*k}l${5*k} ${3*k}" stroke="${CS.s}" stroke-width=".9"/>`;
  if(o.noRat)rat='';
  return {svg:ring(-1)+ring(1)+shank(-1)+shank(1)+rat+jaw.svg+lock,jaw,ring:[cx-dx,yR],rr,lock:[cx,yL],rat:[cx,yC+3*k],shank:[cx-(dx-rr*.4)*.5-2,(ySh+yR-rr)/2]};
}
/* bulldog: clipe de mola, sem anéis */
function cirBulldog(cx,cy,k){
  k=k||1;
  return `<g transform="translate(${cx} ${cy}) scale(${k})"><path d="M-6 -110 L-4 -10 L4 -10 L6 -110 Q0 -116 -6 -110Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.3"/><path d="M0 -112V-12" stroke="${CS.s}" stroke-width=".8"/><path d="M-3.5 -104V-16M3.5 -104V-16" stroke="${CS.d}" stroke-width="1.1" stroke-dasharray="1.4 1.6"/>
<rect x="-12" y="-12" width="24" height="16" rx="3" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.3"/>${[-8,-4,0,4,8].map(x=>`<path d="M${x} -10v12" stroke="${CS.s}" stroke-width="1.6"/>`).join('')}
<path d="M-8 4 L-26 70 Q-28 80 -18 80 L-4 12Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.3"/><path d="M8 4 L26 70 Q28 80 18 80 L4 12Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.3"/>
${[48,56,64].map(y=>`<path d="M${-19+(y-48)*-.2} ${y}h10M${9-(y-48)*-.2} ${y}h10" stroke="${CS.d}" stroke-width=".8"/>`).join('')}</g>`;
}
/* lupa: detalhe da ponta (padrão da mandíbula) */
const ZOOM_TXT={part:'Serrilha só na metade da ponta',full:'Serrilha em toda a mandíbula',teeth:'Serrilha total + dentes na ponta',long:'Ranhuras longitudinais',atr:'Dentes finos atraumáticos (DeBakey)',ang:'Ponta em ângulo reto',clip:'Clipe entre as pontas',heaney:'Ranhuras + dente na ponta'};
const ZT=z=>ZOOM_TXT[z]||(typeof CZ!=='undefined'&&CZ[z]?CZ[z][0]:'');
function cirZoomInner(z){
  if(typeof CZ!=='undefined'&&CZ[z])return CZ[z][1]();
  const bar=(x1,y1,x2,y2,w)=>{const a=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(a)*w/2,ny=Math.cos(a)*w/2;return `<path d="M${R(x1+nx)} ${R(y1+ny)}L${R(x2+nx*.55)} ${R(y2+ny*.55)}Q${R(x2+Math.cos(a)*6)} ${R(y2+Math.sin(a)*6)} ${R(x2-nx*.55)} ${R(y2-ny*.55)}L${R(x1-nx)} ${R(y1-ny)}Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.4"/>`};
  const ser=(x1,y1,x2,y2,w,f0,f1,step,kind)=>{let s='';const L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L,nx=-uy,ny=ux;
    if(kind==='x'){for(let d=L*f0;d<=L*f1;d+=step){const x=x1+ux*d,y=y1+uy*d,ww=w/2*(1-.45*d/L)*.85;s+=`<path d="M${R(x+nx*ww)} ${R(y+ny*ww)}L${R(x-nx*ww)} ${R(y-ny*ww)}" stroke="${CS.d}" stroke-width="1.6"/>`}}
    else{[-.28,.28].forEach(k=>{s+=`<path d="M${R(x1+ux*L*f0+nx*w*k)} ${R(y1+uy*L*f0+ny*w*k)}L${R(x1+ux*L*f1+nx*w*k*.6)} ${R(y1+uy*L*f1+ny*w*k*.6)}" stroke="${CS.d}" stroke-width="${kind==='a'?2.4:1.6}" ${kind==='a'?'stroke-dasharray="2.2 2.4"':''}/>`})}
    return s};
  if(z==='ang')return bar(20,112,62,40,20)+`<path d="M54 52 L62 40 Q66 34 74 36 L104 40" stroke="${CS.s}" stroke-width="20" stroke-linecap="round" fill="none"/><path d="M54 52 L62 40 Q66 34 74 36 L104 40" stroke="${CS.f}" stroke-width="17" stroke-linecap="round" fill="none"/>`+ser(20,112,62,40,20,.15,1,6,'x')+[70,78,86,94,100].map(x=>`<path d="M${x} 31v16" stroke="${CS.d}" stroke-width="1.6"/>`).join('');
  const A=[14,104,86,26],B=[40,112,104,40];let s=bar(...A,22)+bar(...B,22);
  const both=(f0,f1,step,kind)=>ser(...A,22,f0,f1,step,kind)+ser(...B,22,f0,f1,step,kind);
  if(z==='part')s+=both(.5,.92,6,'x');
  else if(z==='full'||z==='teeth'||z==='clip')s+=both(.06,.92,6,'x');
  else if(z==='long'||z==='heaney')s+=both(.06,.92,6,'l')+(z==='long'?both(.72,.92,5,'x'):'');
  else if(z==='atr')s+=both(.06,.92,6,'a');
  if(z==='teeth'||z==='heaney')s+=`<path d="M80 30l9-5M84 36l9-5M98 44l9-5" stroke="${CS.s}" stroke-width="2.6" stroke-linecap="round"/>`;
  if(z==='clip')s+=`<path d="M70 52L92 30L96 54" stroke="#b88a3d" stroke-width="4" fill="none" stroke-linejoin="round"/>`;
  return s;
}
function cirZoomSvg(z,lbl){return `<svg viewBox="0 0 120 130" class="cf-zm" role="img" aria-label="${lbl||ZT(z)}"><defs><clipPath id="zc-${z}"><circle cx="60" cy="62" r="56"/></clipPath></defs><circle cx="60" cy="62" r="56" fill="#fff" stroke="#0f766e" stroke-width="3"/><g clip-path="url(#zc-${z})">${cirZoomInner(z)}</g></svg>`}

/* figura principal com nomes das partes */
function cirTwoLines(t,x,y){const w=t.split(' '),L=[];let cur='';const max=t.length>30?17:Math.max(12,Math.ceil(t.length/2)+2);w.forEach(v=>{if(cur&&(cur+' '+v).length>max){L.push(cur);cur=v}else cur=cur?cur+' '+v:v});if(cur)L.push(cur);return `<text x="${x}" y="${y}" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">${L.map((l,k)=>k?`<tspan x="${x}" dy="15">${l}</tspan>`:l).join('')}</text>`}
function cirBody(it){
  const o=it.d;let Hh,body,parts,ref,zx=272,zy;
  if(o.fig){const f=CIR_FIG[o.fig](o);Hh=f.H;body=f.svg;parts=f.parts;ref=f.ref;zy=f.zy||Math.min(250,Hh-110);if(f.zx)zx=f.zx}
  else if(o.bulldog){Hh=330;body=cirBulldog(165,190,1.4);parts=[['Mandíbula',165,90],['Mola',165,186],['Hastes',139,275]];ref=[175,100];zy=110}
  else{const c=cirClamp(o,165,150,1.25);body=c.svg;Hh=Math.round(150+(o.H||230)*1.25+40);zy=Math.min(250,Math.round(150+(o.H||230)*1.25-130));ref=[c.jaw.mid[0]+8,c.jaw.mid[1]];
    parts=[['Ponta',c.jaw.tip[0],c.jaw.tip[1]],[o.jawLbl||'Mandíbula',c.jaw.mid[0],c.jaw.mid[1]],[o.lockLbl||'Articulação',c.lock[0]-8,c.lock[1]],['Hastes',c.shank[0],c.shank[1]]].concat(o.noRat?[]:[['Cremalheira',c.rat[0]-14,c.rat[1]]],[['Anéis',c.ring[0]-c.rr+2,c.ring[1]]])}
  return {Hh,body,parts:parts.map(p=>p.slice(0,3)),ref,zx,zy};
}
function cirFig(it){
  const o=it.d,W=340;let {Hh,body,parts,ref,zx,zy}=cirBody(it);
  const wrap=t=>{if(t.length<=12)return [t];const w=t.split(' ');let best=[t],bd=1e9;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),b=w.slice(i).join(' '),d=Math.max(a.length,b.length);if(d<bd){bd=d;best=[a,b]}}return best};
  let ly=[],lh=0;parts.sort((a,b)=>a[2]-b[2]).forEach(p=>{const n=wrap(p[0]).length;let y=Math.max(n>1?24:18,p[2]);ly.forEach(([q,qn])=>{const gap=(qn+n)*12+2;if(Math.abs(q-y)<gap)y=q+gap});ly.push([y,n]);p.push(y)});
  const lab=parts.map(([t,x,y,yy])=>{const L=wrap(t),fs=L.length>1||t.length>11?12:13;return `<path d="M90 ${yy}L${R(x-4)} ${R(y)}" stroke="#0f766e" stroke-width="1"/><circle cx="${R(x-3)}" cy="${R(y)}" r="2" fill="#0f766e"/><text x="86" y="${L.length>1?yy-3:yy+4}" text-anchor="end" font-size="${fs}" font-weight="700" fill="currentColor">${L.length>1?`${L[0]}<tspan x="86" dy="14">${L[1]}</tspan>`:t}</text>`}).join('');
  const zoom=`<g transform="translate(${zx-60} ${zy-62})">${cirZoomSvg(o.zoom).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')}</g>${cirTwoLines(ZT(o.zoom),zx,zy+80)}`;
  const arrow=`<path d="M${R(ref[0]+6)} ${R(ref[1])}Q${zx-60} ${R((ref[1]+zy)/2-10)} ${zx-60} ${zy+(ref[1]>zy?8:-8)}" stroke="#0f766e" stroke-width="2" fill="none" marker-end="url(#cfar)"/>`;
  return `<svg viewBox="0 0 ${W} ${Hh}" class="cf-svg" role="img" aria-label="Desenho: ${it.n} com o nome das partes"><defs><marker id="cfar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0f766e"/></marker></defs>${body}${lab}${arrow}${zoom}</svg>`;
}
function cirMini(o){if(o.fig){const f=CIR_FIG[o.fig](o);return `<svg viewBox="${f.mini||'95 0 140 '+f.H}" class="cf-mini" role="img">${f.svg}</svg>`}if(o.bulldog)return `<svg viewBox="0 0 80 180" class="cf-mini">${cirBulldog(40,100,.75)}</svg>`;const c=cirClamp(o,40,78,.5);return `<svg viewBox="0 0 80 205" class="cf-mini" role="img">${c.svg}</svg>`}

/* ---------- fichas ---------- */
const KEL={J:70,wL:10,wT:4,H:230,serr:'part',zoom:'part'};
const CRI={J:70,wL:10,wT:4,H:230,serr:'full',zoom:'full'};
const HAL={J:48,wL:7,wT:2.6,H:200,serr:'full',zoom:'full'};
const KOC={J:78,wL:11,wT:5,H:240,serr:'full',teeth:true,zoom:'teeth'};
const PEA={J:96,wL:13,wT:6,H:250,serr:'full',zoom:'full'};
const CAR={J:86,wL:12,wT:5,H:245,serr:'long',cross:true,zoom:'long'};
const cv=(o,a)=>({...o,bend:'curva',ang:a||32});
const CIR=[
{id:'kellyr',num:24,g:'hem',n:'Pinça Kelly reta',d:KEL,
 serve:'Pinçar vasos de pequeno e médio calibre para controlar o sangramento. A reta também é muito usada para reparar (segurar) fios e pontas de gaze.',
 cls:'Hemostasia (pinça hemostática).',
 rec:'Anéis, cremalheira e mandíbula reta com serrilhas transversais só na metade da ponta; a metade perto da articulação é lisa.',
 onde:'Cirurgia geral e várias especialidades, em planos mais superficiais.',
 tipos:'Reta e curva; cerca de 14 a 16 cm.',
 vari:[['Reta',KEL],['Curva',cv(KEL)]],
 nc:{a:['Kelly','part'],b:['Crile','full'],t:'As duas têm o mesmo tamanho. Kelly: serrilha só na metade da ponta. Crile: serrilha em toda a mandíbula.'},
 dica:'Kelly = "meia" serrilha. Olhe a mandíbula de perto: se a metade perto da articulação é lisa, é Kelly.'},
{id:'kellyc',num:25,g:'hem',n:'Pinça Kelly curva',d:cv(KEL),
 serve:'Hemostasia de vasos de pequeno e médio calibre. A curva deixa a ponta visível durante o pinçamento, por isso é a mais usada para hemostasia.',
 cls:'Hemostasia (pinça hemostática).',
 rec:'Igual à Kelly reta, mas com a mandíbula curva. Serrilha só na metade da ponta.',
 onde:'Cirurgia geral e várias especialidades, inclusive em planos mais profundos.',
 tipos:'Reta e curva; cerca de 14 a 16 cm.',
 vari:[['Reta',KEL],['Curva',cv(KEL)]],
 nc:{a:['Kelly curva','part'],b:['Crile curva','full'],t:'A curvatura é igual nas duas. Quem decide é a serrilha: metade (Kelly) ou total (Crile).'},
 dica:'Na hemostasia, a ponta curva fica para cima, à vista: você enxerga o que está pinçando.'},
{id:'crile',num:26,g:'hem',n:'Pinça Crile',d:cv(CRI),
 serve:'Pinçar vasos e tecidos para hemostasia, com preensão mais firme que a Kelly por ter serrilha em toda a mandíbula.',
 cls:'Hemostasia (pinça hemostática).',
 rec:'Anéis, cremalheira e mandíbula com serrilhas transversais em toda a extensão, da articulação até a ponta.',
 onde:'Cirurgia geral e várias especialidades.',
 tipos:'Reta e curva; cerca de 14 a 16 cm.',
 vari:[['Reta',CRI],['Curva',cv(CRI)]],
 nc:{a:['Crile','full'],b:['Kelly','part'],t:'Crile: serrilha completa. Kelly: serrilha parcial (metade da ponta).'},
 dica:'Crile = Completa. As duas palavras começam com C.'},
{id:'halstedr',num:27,g:'hem',n:'Pinça Halsted (mosquito) reta',d:HAL,
 serve:'Hemostasia de vasos de pequeno calibre e preensão delicada. A reta também serve para reparar fios finos.',
 cls:'Hemostasia (pinça hemostática delicada).',
 rec:'Pinça pequena (cerca de 12,5 cm), com mandíbula fina e delicada e serrilha em toda a extensão.',
 onde:'Cirurgia plástica, pediátrica, vascular, de mão e procedimentos delicados.',
 tipos:'Reta e curva.',
 vari:[['Reta',HAL],['Curva',cv(HAL,28)]],
 nc:{a:['Halsted','full'],b:['Crile','full'],t:'As duas têm serrilha total. A Halsted (mosquito) é menor e tem pontas bem mais finas.'},
 dica:'Mosquito é pequeno: a pinça também. Ponta fina para vaso fino.'},
{id:'halstedc',num:28,g:'hem',n:'Pinça Halsted (mosquito) curva',d:cv(HAL,28),
 serve:'Hemostasia precisa de vasos pequenos, com a ponta à vista graças à curvatura.',
 cls:'Hemostasia (pinça hemostática delicada).',
 rec:'Pequena, de pontas finas e curvas, com serrilha em toda a mandíbula.',
 onde:'Cirurgia plástica, pediátrica, vascular e procedimentos delicados.',
 tipos:'Reta e curva; existem versões com pontas extrafinas (microcirurgia).',
 vari:[['Reta',HAL],['Curva',cv(HAL,28)]],
 nc:{a:['Mosquito curva','full'],b:['Kelly curva','part'],t:'A Kelly é maior e tem serrilha só na metade da ponta. A mosquito é menor, fina e com serrilha total.'},
 dica:'Compare o tamanho: a mosquito cabe "dentro" de uma Kelly.'},
{id:'kocher',num:29,g:'hem',n:'Pinça Kocher',d:KOC,
 serve:'Preensão firme de tecidos resistentes, como aponeurose e fáscia, e tração. Também auxilia na hemostasia de tecidos grossos.',
 cls:'Hemostasia e preensão (traumática).',
 rec:'Anéis, cremalheira, serrilha em toda a mandíbula e dentes na ponta que se encaixam (1 de um lado e 2 do outro).',
 onde:'Cirurgia geral, ortopedia e ginecologia. Não deve ser usada em vasos delicados nem em alças intestinais, porque os dentes lesam o tecido.',
 tipos:'Reta e curva; vários tamanhos.',
 vari:[['Reta',KOC],['Curva',cv(KOC,26)]],
 nc:{a:['Kocher','teeth'],b:['Crile','full'],t:'As duas têm serrilha total, mas só a Kocher tem dentes na ponta.'},
 dica:'Kocher tem "dente de rato" na ponta: é a pinça que morde. Tecido delicado, nunca.'},
{id:'pean',num:30,g:'hem',n:'Pinça Rochester-Péan',d:cv(PEA,28),
 serve:'Hemostasia de pedículos e tecidos volumosos e pinçamento em planos profundos.',
 cls:'Hemostasia (pinça hemostática grande).',
 rec:'Maior que a Kelly, com mandíbula longa e larga e serrilha transversal em toda a extensão. Não tem dentes.',
 onde:'Cirurgia geral, ginecológica e abdominal, em cavidades profundas.',
 tipos:'Reta e curva; de cerca de 16 a 24 cm.',
 vari:[['Reta',PEA],['Curva',cv(PEA,28)]],
 nc:{a:['Rochester-Péan','full'],b:['Kocher','teeth'],t:'Tamanhos parecidos, mas a Péan não tem dentes na ponta. A Kocher tem.'},
 dica:'Péan = pesada: grande, larga e sem dentes, para pedículos grossos.'},
{id:'mixter',num:31,g:'hem',n:'Pinça Mixter',d:{J:92,wL:11,wT:4,H:245,serr:'full',bend:'angulo',at:.62,ang:85,zoom:'ang'},
 serve:'Dissecar por trás de vasos e ductos e passar o fio ao redor deles para a ligadura.',
 cls:'Hemostasia e dissecção.',
 rec:'Ponta dobrada em ângulo reto (ou quase), com serrilha na mandíbula, anéis e cremalheira.',
 onde:'Cirurgia geral (ex.: ducto cístico e artéria cística na colecistectomia), torácica e vascular.',
 tipos:'Ângulos e comprimentos variados; versões mais finas e mais robustas.',
 nc:{a:['Mixter','ang'],b:['Kelly curva','part'],t:'A Kelly curva tem curvatura suave. A Mixter dobra em ângulo de cerca de 90 graus.'},
 dica:'Mixter faz a curva "em L": passa por trás da estrutura e traz o fio de volta.'},
{id:'carmalt',num:32,g:'hem',n:'Pinça Carmalt',d:cv(CAR,24),
 serve:'Pinçar pedículos para ligadura. As ranhuras longitudinais deixam a pinça sair com facilidade depois que o fio é amarrado.',
 cls:'Hemostasia (pinça para pedículos).',
 rec:'Mandíbula com ranhuras longitudinais (no sentido do comprimento) e ranhuras cruzadas só na ponta.',
 onde:'Ginecologia (histerectomia, ooforectomia) e cirurgia geral.',
 tipos:'Reta e curva; de cerca de 16 a 21 cm.',
 vari:[['Reta',CAR],['Curva',cv(CAR,24)]],
 nc:{a:['Carmalt','long'],b:['Rochester-Péan','full'],t:'Péan: ranhuras transversais (de lado a lado). Carmalt: ranhuras longitudinais (ao longo da mandíbula).'},
 dica:'Carmalt: ranhuras compridas, como trilhos, para o fio deslizar ao soltar a pinça.'},
{id:'satinsky',num:33,g:'hem',n:'Pinça Satinsky',d:{J:110,wL:11,wT:5,H:250,serr:'atr',bend:'satinsky',ang:110,zoom:'atr'},
 serve:'Ocluir parcialmente a parede de grandes vasos, como aorta e veia cava, sem interromper todo o fluxo. Usada em anastomoses.',
 cls:'Hemostasia e controle vascular (clamp atraumático).',
 rec:'Mandíbula longa e bem curva, em forma de gancho, com dentes finos atraumáticos (padrão DeBakey), anéis e cremalheira.',
 onde:'Cirurgia cardíaca, vascular e torácica.',
 tipos:'Vários tamanhos e curvaturas.',
 nc:{a:['Satinsky','atr'],b:['Kelly','part'],t:'A Kelly tem serrilha traumática. A Satinsky tem dentes finos que seguram sem lesar a parede do vaso.'},
 dica:'Satinsky "abraça" só um pedaço do vaso: o sangue continua passando pelo resto.'},
{id:'bulldog',num:34,g:'hem',n:'Pinça Bulldog',d:{bulldog:true,zoom:'atr'},
 serve:'Ocluir temporariamente vasos pequenos e médios, de forma atraumática.',
 cls:'Hemostasia e controle vascular (clamp de mola).',
 rec:'Clamp pequeno, sem anéis, fechado por uma mola. Mandíbula com dentes finos atraumáticos.',
 onde:'Cirurgia vascular, cardíaca, transplantes e microcirurgia.',
 tipos:'Reto, curvo e angulado; tamanhos e forças de mola diferentes.',
 nc:{a:['Bulldog','atr'],b:['Halsted','full'],t:'A mosquito tem anéis e serrilha traumática. A bulldog não tem anéis, fecha por mola e é atraumática.'},
 dica:'Como um buldogue: pequeno, morde e não solta, mas sem machucar o vaso.'},
{id:'debakey',num:35,g:'hem',n:'Clamp vascular DeBakey',d:{J:96,wL:12,wT:5,H:250,serr:'atr',bend:'angulo',at:.35,ang:55,zoom:'atr'},
 serve:'Ocluir vasos (como a aorta) sem lesar a parede interna, para cirurgias vasculares.',
 cls:'Hemostasia e controle vascular (clamp atraumático).',
 rec:'Anéis e cremalheira, mandíbula angulada ou curva com fileiras de dentes finos que se encaixam (padrão DeBakey).',
 onde:'Cirurgia vascular e cardíaca.',
 tipos:'Retos, curvos e angulados, em vários tamanhos.',
 nc:{a:['DeBakey','atr'],b:['Crile','full'],t:'A Crile tem serrilha transversal e lesa o vaso. O padrão DeBakey tem dentes finos em fileiras, atraumáticos.'},
 dica:'DeBakey = Delicado com o vaso: dentes finos em fileira, como um zíper.'},
{id:'heaney',num:36,g:'hem',n:'Pinça Heaney',d:{J:78,wL:13,wT:7,H:245,serr:'long',teeth:true,bend:'curva',ang:34,zoom:'heaney'},
 serve:'Pinçar com firmeza pedículos e ligamentos na histerectomia para depois ligá-los.',
 cls:'Hemostasia (pinça para pedículos, ginecológica).',
 rec:'Pinça robusta e curva, com ranhuras na mandíbula e dente na ponta para não escorregar.',
 onde:'Ginecologia: histerectomia abdominal e vaginal.',
 tipos:'Curva e reta; mandíbula simples ou dupla.',
 nc:{a:['Heaney','heaney'],b:['Kocher','teeth'],t:'As duas têm dentes, mas a Heaney é mais robusta e curva, feita para pedículos ginecológicos.'},
 dica:'Heaney = histerectomia (as duas começam com H).'},
{id:'clipador',num:37,g:'hem',n:'Aplicador de clipes (hemoclipes)',d:{J:58,wL:12,wT:8,H:235,serr:'none',clip:true,zoom:'clip'},
 serve:'Aplicar clipes metálicos (geralmente de titânio) para fechar vasos e ductos sem precisar amarrar fio.',
 cls:'Hemostasia (ligadura com clipe).',
 rec:'Pinça com anéis e mandíbula curta com canaleta, onde se encaixa o clipe em forma de "V".',
 onde:'Cirurgia geral, vascular e torácica; existe versão para videolaparoscopia.',
 tipos:'Tamanhos de clipe pequeno, médio e grande; o aplicador precisa ser do mesmo tamanho do clipe.',
 nc:{a:['Aplicador de clipes','clip'],b:['Kelly','part'],t:'A Kelly segura o vaso temporariamente. O aplicador deixa um clipe que fecha o vaso de forma definitiva.'},
 dica:'Confira se o clipe e o aplicador são do mesmo tamanho (cor da embalagem) antes de entregar ao cirurgião.'}
];
/* perguntas do quiz: [id da ficha, pergunta, certa, errada1, errada2, errada3, explicação] */
const CIR_Q=[
['kellyr','Onde fica a serrilha da pinça Kelly?','Só na metade da ponta da mandíbula','Em toda a mandíbula','Não tem serrilha','Só nos anéis','A metade perto da articulação é lisa.'],
['kellyr','Além da hemostasia, para que a Kelly reta é muito usada?','Reparar fios','Cortar fios','Afastar a pele','Segurar a agulha na sutura','A reta segura (repara) os fios durante a cirurgia.'],
['kellyc','Por que a Kelly curva é a mais usada para hemostasia?','A curvatura deixa a ponta visível durante o pinçamento','Porque corta o vaso','Porque não tem cremalheira','Porque é a menor pinça da caixa','Ver a ponta evita pinçar tecido a mais.'],
['kellyc','Qual a diferença entre a Kelly curva e a Crile curva?','A Kelly tem serrilha só na metade da ponta; a Crile, em toda a mandíbula','A Kelly é reta','A Crile tem dentes na ponta','Não há diferença','O tamanho e a curvatura são iguais.'],
['crile','Qual pinça hemostática tem serrilha em toda a extensão da mandíbula?','Crile','Kelly','Carmalt','Backhaus','Crile = Completa.'],
['crile','A pinça Crile pertence a qual tempo cirúrgico?','Hemostasia','Diérese','Síntese','Afastamento','É uma pinça hemostática.'],
['halstedr','O que diferencia a pinça Halsted (mosquito) das outras hemostáticas?','É menor e tem pontas finas e delicadas','Tem dentes na ponta','Não tem cremalheira','Tem ranhuras longitudinais','Tem cerca de 12,5 cm e serrilha total.'],
['halstedr','A pinça mosquito é indicada principalmente para:','Vasos de pequeno calibre e cirurgias delicadas','Pedículos grossos','Aponeurose','Fixar campos','Ponta fina para vaso fino.'],
['halstedc','Qual é a serrilha da pinça Halsted (mosquito)?','Em toda a mandíbula','Só na metade da ponta','Longitudinal','Não tem serrilha','A mosquito tem serrilha total.'],
['halstedc','Em quais cirurgias a mosquito curva é muito usada?','Plástica, pediátrica e procedimentos delicados','Ortopédicas de quadril','Apenas cesáreas','Apenas amputações','É usada onde há vasos pequenos.'],
['kocher','O que identifica a pinça Kocher?','Serrilha total e dentes na ponta','Serrilha só na metade','Ranhuras longitudinais','Mola no lugar dos anéis','Os dentes se encaixam 1 contra 2.'],
['kocher','Por que a Kocher não deve ser usada em alça intestinal?','Os dentes lesam o tecido','Ela é pequena demais','Ela não tem cremalheira','Ela só serve para fios','É uma pinça traumática.'],
['pean','Como reconhecer a pinça Rochester-Péan?','É grande, com mandíbula longa e larga e serrilha total, sem dentes','Tem ponta em ângulo reto','Tem dentes na ponta','É pequena e delicada','É usada em pedículos e planos profundos.'],
['pean','Qual pinça é indicada para pinçar pedículos volumosos em planos profundos?','Rochester-Péan','Halsted (mosquito)','Adson','Bulldog','É uma hemostática grande e forte.'],
['mixter','Qual a característica da pinça Mixter?','Ponta em ângulo reto','Ranhuras longitudinais','Mola no lugar dos anéis','Serrilha só na metade','A ponta dobra em cerca de 90 graus.'],
['mixter','Para que serve a pinça Mixter?','Dissecar por trás de vasos e ductos e passar o fio para ligadura','Fixar campos','Cortar tecido','Afastar a parede abdominal','Ex.: ducto cístico na colecistectomia.'],
['carmalt','Qual o tipo de ranhura da pinça Carmalt?','Longitudinal, com ranhuras cruzadas só na ponta','Transversal em toda a mandíbula','Não tem ranhura','Só dentes na ponta','As ranhuras longitudinais ajudam a soltar a pinça após a ligadura.'],
['carmalt','A pinça Carmalt é muito usada em:','Histerectomia e ooforectomia','Retirada de pontos','Punção venosa','Cirurgia de catarata','Pinça pedículos para ligadura.'],
['satinsky','Para que serve a pinça Satinsky?','Ocluir parcialmente grandes vasos sem interromper todo o fluxo','Fixar campos cirúrgicos','Segurar a agulha','Pinçar aponeurose','Usada em anastomoses em aorta e cava.'],
['satinsky','Como é a mandíbula da Satinsky?','Longa e curva, em gancho, com dentes finos atraumáticos','Reta, com dentes 1x2','Curta e reta, com serrilha parcial','Com mola e sem anéis','O padrão de dentes é o DeBakey.'],
['bulldog','O que é a pinça Bulldog?','Um clamp vascular pequeno, de mola e sem anéis','Uma pinça de campo','Um afastador','Uma tesoura vascular','Oclui vasos de forma temporária e atraumática.'],
['bulldog','A pinça Bulldog é:','Atraumática','Traumática, com dentes 1x2','Cortante','Usada para fixar campos','Tem dentes finos que não lesam o vaso.'],
['debakey','O que caracteriza o padrão DeBakey?','Fileiras de dentes finos que se encaixam, atraumáticos','Serrilha só na metade da ponta','Dentes grandes 1x2','Mandíbula lisa','Segura o vaso sem lesar a parede interna.'],
['debakey','O clamp vascular DeBakey é usado principalmente em:','Cirurgia vascular e cardíaca','Retirada de pontos','Curativos simples','Fixação de campos','Oclui vasos como a aorta.'],
['heaney','A pinça Heaney é típica de qual cirurgia?','Histerectomia','Colecistectomia','Catarata','Amigdalectomia','Pinça pedículos e ligamentos uterinos.'],
['heaney','Qual a característica da pinça Heaney?','Robusta e curva, com ranhuras e dente na ponta','Pequena e delicada','Ponta em ângulo reto','Sem cremalheira','O dente evita que o pedículo escorregue.'],
['clipador','Para que serve o aplicador de clipes?','Fechar vasos e ductos com clipes metálicos, sem amarrar fio','Fixar os campos','Cortar fios','Afastar tecidos','O clipe faz uma ligadura definitiva.'],
['clipador','O que conferir antes de entregar o aplicador de clipes?','Se o clipe e o aplicador são do mesmo tamanho','Se a lâmina está montada','Se o fio é absorvível','Se a cremalheira está aberta','Clipe de tamanho errado não fecha ou cai.']
];

/* ---------- tela ---------- */
const CIR_IC={
 serve:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
 cls:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
 rec:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
 onde:'<path d="M12 21s-7-7-7-12a7 7 0 0 1 14 0c0 5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
 tipos:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
 nc:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>',
 dica:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>'
};
const cirIco=k=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CIR_IC[k]}</svg>`;
function cirCard(it){
  const box=(k,t,v)=>`<div class="cf-box"><h4>${cirIco(k)}${t}</h4><p>${esc(v)}</p></div>`;
  const vari=it.vari?`<div class="cf-var"><p class="cf-pill">Variações</p><div>${it.vari.map(([t,o])=>`<figure>${cirMini(o)}<figcaption>${t}</figcaption></figure>`).join('')}</div></div>`:'';
  const nc=it.nc;
  return `<article class="cf" id="cf-${it.id}">
<header class="cf-h"><span class="cf-cat">${CIR_G[it.g]}</span><h3>${esc(it.n)}</h3></header>
<div class="cf-g"><div class="cf-fig">${cirFig(it)}${vari}</div>
<div class="cf-info">${box('serve','Para que serve',it.serve)}${box('cls','Classificação',it.cls)}${box('rec','Como reconhecer',it.rec)}${box('onde','Onde é utilizado',it.onde)}${box('tipos','Tipos e variações',it.tipos)}</div></div>
<div class="cf-b"><div class="cf-nc"><h4>${cirIco('nc')}Não confunda</h4><p class="cf-vs"><b>${esc(nc.a[0])}</b> × <b>${esc(nc.b[0])}</b></p><div class="cf-pair"><figure>${cirZoomSvg(nc.a[1])}<figcaption><b>${esc(nc.a[0])}:</b> ${ZT(nc.a[1]).toLowerCase()}</figcaption></figure><figure>${cirZoomSvg(nc.b[1])}<figcaption><b>${esc(nc.b[0])}:</b> ${ZT(nc.b[1]).toLowerCase()}</figcaption></figure></div><p>${esc(nc.t)}</p></div>
<div class="cf-dica"><h4>${cirIco('dica')}Dica de memorização</h4><p>${esc(it.dica)}</p></div></div>
<p class="cf-foot">Desenho ilustrativo, fora de escala. Modelos e tamanhos variam conforme o fabricante. Material de estudo para prática supervisionada.</p>
<div class="cf-act"><button class="btn ghost" data-cirq="${it.id}">Treinar no quiz</button></div>
</article>`;
}
const CIRS={g:''};
function renderCir(){
  const box=$('#cir-list');if(!box)return;
  const gs=[...new Set(CIR.map(x=>x.g))];
  $('#cir-cats').innerHTML=`<button class="chip" data-c="" aria-pressed="${!CIRS.g}">Todos</button>`+gs.map(k=>`<button class="chip" data-c="${k}" aria-pressed="${CIRS.g===k}">${CIR_G[k]}</button>`).join('');
  const q=norm($('#cir-q').value.trim());
  const items=CIR.filter(it=>(!CIRS.g||it.g===CIRS.g)&&(!q||norm([it.n,it.serve,it.rec,it.onde,it.tipos].join(' ')).includes(q)));
  $('#cir-count').textContent=`${items.length} ${items.length===1?'ficha':'fichas'}`;
  $('#cir-idx').innerHTML=items.map(it=>`<button class="cf-ix" data-cir="${it.id}">${esc(it.n)}</button>`).join('');
  box.innerHTML=items.length?items.map(cirCard).join(''):`<div class="gl-empty">Nenhum instrumento encontrado.</div>`;
}
function openCir(id){CIRS.g='';if($('#cir-q'))$('#cir-q').value='';go('cir');setTimeout(()=>{const el=document.getElementById('cf-'+id);if(el)el.scrollIntoView({block:'start'})},60)}
document.addEventListener('DOMContentLoaded',()=>{
  const q=$('#cir-q');if(!q)return;
  q.addEventListener('input',renderCir);
  $('#cir-cats').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;CIRS.g=b.dataset.c;renderCir()});
  $('#cir-idx').addEventListener('click',e=>{const b=e.target.closest('[data-cir]');if(!b)return;const el=document.getElementById('cf-'+b.dataset.cir);if(el)el.scrollIntoView({block:'start',behavior:'smooth'})});
});
document.addEventListener('click',e=>{const b=e.target.closest('[data-cirq]');if(!b||$('#app').hidden)return;
  QZ.tab='play';QZ.cat='ins';startQuiz({cat:'ins',n:10});show('quiz');window.scrollTo(0,0)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-cir-open]');if(b&&!$('#app').hidden)openCir(b.dataset.cirOpen)});
