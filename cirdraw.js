/* Desenhos do instrumental cirúrgico (SVG feito para o EnfBase; ilustrativo, fora de escala).
   Cada desenho devolve {svg, H, parts:[[nome,x,y]], ref:[x,y] (de onde sai a seta da lupa), zy/zx (posição da lupa)}. */
const cP=(d,ex)=>`<path d="${d}" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.3" stroke-linejoin="round" ${ex||''}/>`;
const cL=(d,w,c,ex)=>`<path d="${d}" stroke="${c||CS.s}" stroke-width="${w||1}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${ex||''}/>`;
const cR=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r||0}" fill="${f||CS.f}" stroke="${CS.s}" stroke-width="1.3"/>`;
const cC=(x,y,r,f,sw)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f||CS.f}" stroke="${CS.s}" stroke-width="${sw||1.3}"/>`;
const cGrip=(x,y1,y2,w,step)=>{let s='';for(let y=y1;y<=y2;y+=step||6)s+=cL(`M${x-w/2+2} ${y}h${w-4}`,.8,CS.d);return s};
const cHole=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" stroke="${CS.s}" stroke-width="1.2"/>`;
/* cabo de instrumento (afastadores, curetas…) com furo opcional */
const cHandle=(cx,y1,y2,w,hole)=>cR(cx-w/2,y1,w,y2-y1,w/2)+cGrip(cx,y1+16,y2-(hole?40:14),w)+(hole?cHole(cx,y2-20,w*.22,10):'');

const CIR_FIG={
/* tesouras: usa o mesmo corpo das pinças, sem cremalheira; lâminas no lugar da mandíbula */
tes:o=>{const q={serr:'none',...o,noRat:true};const c=cirClamp(q,165,150,1.25);let s=c.svg;const [x,y]=c.jaw.tip;
  if(o.hook)s+=cL(`M${x-1} ${y+18}q-7-5-1-13`,2.4)+cL(`M${x-5} ${y+17}l6 0`,1.6);
  if(o.knob)s+=`<ellipse cx="${R(x)}" cy="${R(y)}" rx="7" ry="4" transform="rotate(${R(c.jaw.tip[2]*180/Math.PI)} ${R(x)} ${R(y)})" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.3"/>`;
  const H=Math.round(150+(o.H||230)*1.25+40);
  return {svg:s,H,parts:[['Ponta',x,y],['Lâminas',c.jaw.mid[0],c.jaw.mid[1]],['Parafuso',c.lock[0]-8,c.lock[1]],['Hastes',c.shank[0],c.shank[1]],['Anéis',c.ring[0]-c.rr+2,c.ring[1]]],ref:[c.jaw.mid[0]+8,c.jaw.mid[1]],zy:Math.min(250,Math.round(150+(o.H||230)*1.25-130)),mini:`95 0 140 ${H}`}},
/* porta-agulha de Mathieu: cabo com mola e cremalheira na ponta do cabo */
mathieu:o=>{const cx=165;let s=cP(`M${cx-8} 70L${cx-5} 150L${cx+5} 150L${cx+8} 70Q${cx} 58 ${cx-8} 70Z`)+cL(`M${cx} 64V150`,.8)+cL(`M${cx-6} 80h12M${cx-6} 90h12M${cx-6} 100h12M${cx-6} 110h12`,.7,CS.d);
  s+=cR(cx-10,148,20,20,4)+cC(cx,158,4,CS.h);
  s+=cP(`M${cx-8} 166Q${cx-58} 270 ${cx-34} 410L${cx-22} 412Q${cx-40} 280 ${cx+2} 168Z`)+cP(`M${cx+8} 166Q${cx+58} 270 ${cx+34} 410L${cx+22} 412Q${cx+40} 280 ${cx-2} 168Z`);
  s+=cL(`M${cx-28} 396Q${cx} 380 ${cx+28} 396`,5)+cL(`M${cx-28} 396Q${cx} 380 ${cx+28} 396`,3,CS.f);for(let i=-3;i<=3;i++)s+=cL(`M${cx+i*6} ${388+Math.abs(i)}v6`,.8);
  s+=cL(`M${cx-30} 330Q${cx} 300 ${cx+30} 330`,2.2);
  return {svg:s,H:450,parts:[['Ponta',cx,66],['Mandíbula',cx,110],['Articulação',cx-6,158],['Cabo curvo',cx-46,300],['Mola',cx-14,318],['Cremalheira',cx-24,394]],ref:[cx+8,100],zy:210}},
/* porta-agulha de Castroviejo: cabo reto com mola, pontas finas */
castro:o=>{const cx=165;let s=cP(`M${cx-3} 60Q${cx+6} 50 ${cx+4} 64L${cx+6} 150L${cx-6} 150Z`)+cL(`M${cx} 58V150`,.7);
  s+=cR(cx-8,148,16,14,3)+cC(cx,155,3,CS.h);
  s+=cP(`M${cx-7} 162L${cx-24} 300L${cx-16} 420L${cx-4} 420L${cx-10} 300L${cx-1} 164Z`)+cP(`M${cx+7} 162L${cx+24} 300L${cx+16} 420L${cx+4} 420L${cx+10} 300L${cx+1} 164Z`);
  s+=cGrip(cx-18,230,290,12,7)+cGrip(cx+18,230,290,12,7)+cL(`M${cx-12} 330h24`,2.2)+cR(cx-6,322,12,6,2);
  return {svg:s,H:450,parts:[['Ponta fina',cx+3,58],['Mandíbula',cx,110],['Articulação',cx-6,155],['Área de apoio',cx-22,260],['Trava',cx-8,325],['Mola (cabo)',cx-16,400]],ref:[cx+6,100],zy:210}},
/* pinças de dissecção (sem anéis) */
pinca:o=>{const cx=165,top=50,base=o.L||420,mid=top+(base-top)*(o.adson?.5:.0),w=o.w||9;let s='';
  const arm=sx=>{const x0=cx+sx*1.5,xb=cx+sx*(w+1);
    if(o.adson)return cP(`M${x0} ${top}L${cx+sx*3.2} ${top}L${cx+sx*4} ${mid}L${cx+sx*(w+5)} ${mid+28}L${cx+sx*(w+6)} ${base-30}Q${cx+sx*(w+4)} ${base} ${cx+sx*1} ${base+4}L${cx+sx*.5} ${base-10}L${cx+sx*1.4} ${mid+30}L${x0} ${top+6}Z`);
    if(o.bay)return cP(`M${x0} ${top}L${cx+sx*3} ${top}L${cx+sx*3.5} 190L${cx-26+sx*3.5} 230L${cx-26+sx*(w+2)} ${base-30}Q${cx-26+sx*w} ${base} ${cx-26+sx*1} ${base+4}L${cx-26+sx*.5} ${base-10}L${cx-26+sx*1.2} 236L${cx+sx*1.2} 196L${x0} ${top+6}Z`);
    return cP(`M${x0} ${top}L${cx+sx*(o.fine?2.2:3.6)} ${top}L${xb} ${base-60}Q${xb} ${base} ${cx+sx*1} ${base+4}L${cx+sx*.5} ${base-10}L${cx+sx*(w*.5)} ${base-80}L${x0} ${top+6}Z`)};
  s=arm(-1)+arm(1);
  const gx=o.bay?cx-26:cx;
  for(let y=(o.adson?mid+50:base-200);y<=(o.adson?base-60:base-110);y+=7)s+=cL(`M${gx-w-2} ${y}h${w-1}M${gx+3} ${y}h${w-1}`,.8,CS.d);
  if(o.russa)s+=`<ellipse cx="${cx}" cy="${top+4}" rx="7" ry="9" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.3"/>`+cL(`M${cx-4} ${top}h8M${cx-4} ${top+4}h8M${cx-4} ${top+8}h8`,.7,CS.d);
  if(o.teeth)s+=cL(`M${cx-2} ${top}l-2-5M${cx+2} ${top}l2-5M${cx} ${top}v-5`,1.4);
  return {svg:s,H:(o.L||420)+30,parts:[['Ponta',cx,top+2],['Ramos',cx-(o.adson?4:5),o.adson?top+60:top+90],['Área de apoio',gx-w,o.adson?mid+90:base-160],['Junção',gx,base]],ref:[cx+6,top+40],zy:200}},
/* cabo de bisturi */
cabo:o=>{const cx=165,L=o.L||330,y0=60,w=o.w||18;let s=cP(`M${cx-3} ${y0}L${cx+3} ${y0}L${cx+4} ${y0+44}L${cx+w/2} ${y0+70}L${cx+w/2} ${y0+L}Q${cx} ${y0+L+10} ${cx-w/2} ${y0+L}L${cx-w/2} ${y0+70}L${cx-4} ${y0+44}Z`);
  s+=cL(`M${cx} ${y0+6}V${y0+40}`,1.6,CS.d)+cL(`M${cx-2.5} ${y0+12}h5`,1);
  for(let y=y0+110;y<y0+L-30;y+=8)s+=cL(`M${cx-w/2+3} ${y}h${w-6}`,.8,CS.d);
  if(o.ruler)for(let y=y0+80;y<y0+L-10;y+=10)s+=cL(`M${cx+w/2-5} ${y}h4`,.7);
  return {svg:s,H:y0+L+40,parts:[['Encaixe da lâmina',cx,y0+20],['Pescoço',cx,y0+56],['Cabo (apoio)',cx-w/2,y0+150],['Extremidade',cx-w/2+3,y0+L-8]],ref:[cx+6,y0+22],zy:180}},
/* lâminas de bisturi (desenhadas em pé, ponta para cima) */
lamina:o=>{const cx=165,t=o.n;let blade;
  if(t===11)blade=`M${cx-22} 330L${cx-22} 150L${cx+26} 60L${cx+26} 330Z`;
  else if(t===15)blade=`M${cx-18} 330L${cx-18} 200Q${cx-18} 150 ${cx+4} 120L${cx+22} 110Q${cx+30} 160 ${cx+22} 200L${cx+22} 330Z`;
  else if(t===23)blade=`M${cx-30} 330L${cx-30} 160Q${cx-30} 70 ${cx+30} 50Q${cx+44} 140 ${cx+30} 210L${cx+30} 330Z`;
  else blade=`M${cx-26} 330L${cx-26} 170Q${cx-26} 90 ${cx+20} 70L${cx+28} 70Q${cx+36} 150 ${cx+28} 220L${cx+28} 330Z`;
  let s=cP(blade)+`<rect x="${cx-5}" y="230" width="10" height="90" rx="5" fill="#fff" stroke="${CS.s}" stroke-width="1.2"/><rect x="${cx-8}" y="300" width="16" height="22" rx="4" fill="#fff" stroke="${CS.s}" stroke-width="1.2"/>`;
  s+=`<text x="${cx}" y="215" text-anchor="middle" font-size="16" font-weight="800" fill="${CS.s}">${t}</text>`;
  const edge=t===11?[cx+2,140]:[cx+24,180];
  return {svg:s,H:370,parts:[['Ponta',t===11?cx+24:t===23?cx+30:cx+22,t===11?64:t===23?56:t===15?114:74],['Fio de corte',edge[0]-26,edge[1]],['Dorso',cx-24,250],['Encaixe (fenda)',cx-5,280]],ref:[cx+6,290],zy:300,zx:272}},
/* caneta de bisturi elétrico */
eletro:o=>{const cx=165;let s=cP(`M${cx-2} 50L${cx+2} 50L${cx+3} 110L${cx-3} 110Z`)+cR(cx-6,108,12,22,3)+cR(cx-14,128,28,250,14)+cR(cx-8,170,16,22,5,'#f3c623')+cR(cx-8,200,16,22,5,'#3b82f6');
  s+=cL(`M${cx} 378C${cx} 420 ${cx+40} 410 ${cx+30} 450`,6,'#6b7d8c');
  return {svg:s,H:470,parts:[['Eletrodo (ponta)',cx,60],['Botão de corte',cx-8,181],['Botão de coagulação',cx-8,211],['Corpo',cx-14,300],['Cabo para o gerador',cx+2,420]],ref:[cx+14,200],zy:200,zx:272}},
/* afastadores manuais */
farabeuf:o=>{const cx=150,w=o.w||16;let s=cP(`M${cx-w/2} 70L${cx-w/2} 430L${cx-60} 430L${cx-60} 430L${cx-60} 446L${cx+w/2} 446L${cx+w/2} 86L${cx+56} 86L${cx+56} 70Z`);
  s+=cL(`M${cx+56} 70l0 16M${cx-60} 430l0 16`,2.4);if(o.slot)s+=`<rect x="${cx-3}" y="160" width="6" height="200" rx="3" fill="#fff" stroke="${CS.s}"/>`;
  return {svg:s,H:470,parts:[['Lâmina maior',cx+40,78],['Corpo (cabo)',cx-w/2,250],['Lâmina menor',cx-50,438]],ref:[cx+44,92],zy:250,zx:272,mini:'80 40 160 430'}},
richardson:o=>{const cx=150,bw=o.bw||34,bl=o.bl||70;let s=cHandle(cx,250,440,24,true)+cR(cx-5,100,10,154,4);
  s+=cP(`M${cx-6} 100L${cx-6} 70Q${cx-6} 62 ${cx+4} 62L${cx+bl} 62Q${cx+bl+8} 62 ${cx+bl+8} ${70+(o.lip?14:0)}L${cx+bl+8} ${62+bw}L${cx+6} ${62+bw}L${cx+6} 100Z`);
  if(o.lip)s+=cL(`M${cx+bl+8} 66v${bw}`,2);
  return {svg:s,H:470,parts:[['Lâmina (pá)',cx+bl-10,62+bw/2],['Haste',cx-5,170],['Cabo',cx-12,330],['Furo para pendurar',cx-4,420]],ref:[cx+bl-4,62+bw],zy:270,zx:272}},
langenbeck:o=>{const cx=150;let s=cHandle(cx,250,440,26,false)+cR(cx-4,90,8,164,3)+cP(`M${cx-4} 90L${cx-4} 76Q${cx-4} 70 ${cx+4} 70L${cx+62} 70L${cx+62} 90Z`);
  return {svg:s,H:470,parts:[['Lâmina estreita',cx+50,80],['Haste',cx-4,170],['Cabo',cx-13,340]],ref:[cx+56,90],zy:260,zx:272}},
deaver:o=>{const cx=140,w=o.w||34;let s=`<path d="M${cx} 440L${cx} 200C${cx} 60 ${cx+150} 40 ${cx+150} 160L${cx+150} 190" stroke="${CS.s}" stroke-width="${w+3}" fill="none" stroke-linecap="round"/><path d="M${cx} 440L${cx} 200C${cx} 60 ${cx+150} 40 ${cx+150} 160L${cx+150} 190" stroke="${CS.f}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  s+=cL(`M${cx-w/2+4} 410h${w-8}M${cx-w/2+4} 420h${w-8}M${cx-w/2+4} 430h${w-8}`,1,CS.d);
  return {svg:s,H:480,parts:[['Lâmina curva',cx+150,180],['Curva em "?"',cx+20,100],['Corpo largo',cx-w/2,300],['Cabo enrolado',cx-w/2,430]],ref:[cx+150,170],zy:360,zx:272}},
doyen:o=>{const cx=150;let s=cHandle(cx,280,440,26,false)+cR(cx-5,120,10,164,4)+cP(`M${cx-8} 124L${cx-8} 70Q${cx-8} 58 ${cx+6} 58L${cx+110} 58Q${cx+118} 58 ${cx+118} 70L${cx+118} 124Z`)+cL(`M${cx+10} 70Q${cx+60} 96 ${cx+108} 70`,1,CS.d);
  return {svg:s,H:470,parts:[['Valva (lâmina larga)',cx+60,80],['Haste',cx-5,200],['Cabo',cx-13,360]],ref:[cx+100,124],zy:300,zx:272}},
maleavel:o=>{let s=`<path d="M165 40C140 140 190 300 160 440" stroke="${CS.s}" stroke-width="${(o.w||26)+3}" fill="none" stroke-linecap="round"/><path d="M165 40C140 140 190 300 160 440" stroke="${CS.f}" stroke-width="${o.w||26}" fill="none" stroke-linecap="round"/>`;
  return {svg:s,H:470,parts:[['Extremidade arredondada',163,46],['Fita metálica moldável',158,240],['Outra extremidade',160,432]],ref:[176,140],zy:220,zx:272}},
rake:o=>{const cx=150,n=o.n||4,sharp=o.sharp;let s=cHandle(cx,250,440,24,true)+cR(cx-4,120,8,134,3)+cP(`M${cx-6} 124L${cx-6} 90Q${cx-6} 80 ${cx+6} 80L${cx+12} 80L${cx+12} 124Z`);
  for(let i=0;i<n;i++){const y=86+i*(36/(n-1||1))*1;s+=cL(`M${cx+10} ${y}C${cx+40} ${y-8} ${cx+56} ${y+4} ${cx+52} ${y+22}`,5)+cL(`M${cx+10} ${y}C${cx+40} ${y-8} ${cx+56} ${y+4} ${cx+52} ${y+22}`,3,CS.f)+(sharp?'':cC(cx+52,y+22,3))}
  return {svg:s,H:470,parts:[['Garras (dentes)',cx+46,96],['Haste',cx-4,180],['Cabo',cx-12,320],['Furo',cx-4,420]],ref:[cx+50,110],zy:280,zx:272}},
senn:o=>{const cx=160;let s=cR(cx-8,160,16,170,8)+cGrip(cx,180,310,16,7);
  for(let i=0;i<3;i++)s+=cL(`M${cx-4+i*4} 160C${cx-6+i*4} 120 ${cx+14+i*4} 110 ${cx+16+i*4} 130`,3);
  s+=cP(`M${cx-6} 330L${cx-6} 380Q${cx-6} 390 ${cx-16} 390L${cx-48} 390L${cx-48} 376L${cx+6} 376L${cx+6} 330Z`);
  return {svg:s,H:420,parts:[['Garras (3 dentes)',cx+12,118],['Cabo',cx-8,240],['Lâmina',cx-40,384]],ref:[cx+20,124],zy:150,zx:272,mini:'95 90 140 320'}},
hohmann:o=>{const cx=150;let s=cHandle(cx,250,440,24,true)+cP(`M${cx-5} 250L${cx-5} 150Q${cx-24} 100 ${cx-14} 70L${cx+2} 40Q${cx+10} 34 ${cx+10} 46L${cx+16} 100Q${cx+24} 140 ${cx+5} 160L${cx+5} 250Z`)+cL(`M${cx+2} 40q10 4 6 18`,2.2);
  return {svg:s,H:470,parts:[['Ponta (bico)',cx+4,42],['Lâmina curva',cx-14,100],['Cabo',cx-12,320]],ref:[cx+10,70],zy:250,zx:272}},
autoest:o=>{const cx=165;let s='';const tipX=o.wide||50;
  const arm=sx=>cP(`M${cx-3*sx} 300L${cx+sx*tipX} 110L${cx+sx*(tipX+9)} 116L${cx+5*sx} 306Z`);
  s+=arm(-1)+arm(1);
  if(o.hinge)s+=cC(cx-tipX*.55,190,4,CS.h)+cC(cx+tipX*.55,190,4,CS.h);
  const tip=sx=>{const x=cx+sx*(tipX+4);if(o.gelpi)return cL(`M${x} 112L${x+sx*2} 90Q${x+sx*4} 78 ${x+sx*14} 76`,4)+cL(`M${x} 112L${x+sx*2} 90Q${x+sx*4} 78 ${x+sx*14} 76`,2,CS.f);
    let t='';for(let i=0;i<3;i++)t+=cL(`M${x-sx*4+sx*i*5} 112C${x+sx*(i*5)} 92 ${x+sx*(10+i*4)} 88 ${x+sx*(14+i*3)} 98`,3.2);return t};
  s+=tip(-1)+tip(1)+cR(cx-9,292,18,20,4)+cC(cx,302,4,CS.h);
  s+=cP(`M${cx-6} 312L${cx-30} 398L${cx-22} 402L${cx} 316Z`)+cP(`M${cx+6} 312L${cx+30} 398L${cx+22} 402L${cx} 316Z`);
  s+=`<circle cx="${cx-34}" cy="${424}" r="22" fill="none" stroke="${CS.s}" stroke-width="7"/><circle cx="${cx-34}" cy="424" r="22" fill="none" stroke="${CS.f}" stroke-width="4.4"/><circle cx="${cx+34}" cy="424" r="22" fill="none" stroke="${CS.s}" stroke-width="7"/><circle cx="${cx+34}" cy="424" r="22" fill="none" stroke="${CS.f}" stroke-width="4.4"/>`;
  s+=cL(`M${cx-26} 368Q${cx} 352 ${cx+26} 368`,5)+cL(`M${cx-26} 368Q${cx} 352 ${cx+26} 368`,3,CS.f);for(let i=-2;i<=2;i++)s+=cL(`M${cx+i*7} ${361+Math.abs(i)*1.5}v6`,.8);
  return {svg:s,H:470,parts:[['Pontas',cx-tipX-4,104],['Braços',cx-tipX*.6,200],['Articulação',cx-8,302],['Cremalheira',cx-24,364],['Anéis',cx-56,424]],ref:[cx+tipX*.6,200],zy:300,zx:282}},
quadro:o=>{const x1=100,x2=200;let s=cR(x1-6,96,x2-x1+12,18,4);for(let x=x1+6;x<x2-4;x+=7)s+=cL(`M${x} 99v12`,.8);
  const valve=(x,w)=>`<path d="M${x-w/2} 114L${x-w/2} 300Q${x} 340 ${x+w/2} 300L${x+w/2} 114" stroke="${CS.s}" stroke-width="7" fill="none"/><path d="M${x-w/2} 114L${x-w/2} 300Q${x} 340 ${x+w/2} 300L${x+w/2} 114" stroke="${CS.f}" stroke-width="4.4" fill="none"/>`;
  s+=valve(x1+14,28)+valve(x2-14,28)+cR(x2-30,88,32,32,5)+cC(x2-14,80,9,CS.h);
  if(o.central)s+=cR(128,104,44,12,3)+cP(`M136 116L136 330Q150 350 164 330L164 116Z`);
  return {svg:s,H:470,parts:[['Barra (cremalheira)',x1,104],['Valva fixa',x1,250],['Valva móvel',x2-28,250],['Parafuso de trava',x2-14,80]].concat(o.central?[['Valva central',136,300]]:[]),ref:[x2,200],zy:300,zx:280}},
finochietto:o=>{const y=380;let s=cR(96,y,116,16,4);for(let x=102;x<208;x+=7)s+=cL(`M${x} ${y+3}v10`,.8);
  s+=cR(108,y-200,14,200,4)+cR(176,y-200,14,200,4)+cP(`M96 ${y-200}L96 ${y-250}L122 ${y-250}L122 ${y-200}Z`)+cP(`M176 ${y-200}L176 ${y-250}L206 ${y-250}L206 ${y-200}Z`);
  s+=cR(166,y+16,40,22,6)+cL(`M186 ${y+38}V${y+64}h-40`,5);
  return {svg:s,H:470,parts:[['Lâminas',98,y-230],['Braço fixo',108,y-120],['Cremalheira',100,y+8],['Manivela',150,y+64]],ref:[206,y-230],zy:160,zx:282}},
especvag:o=>{const cx=165;let s=cP(`M${cx-6} 250L${cx-30} 80Q${cx-28} 54 ${cx-6} 56L${cx+4} 250Z`)+cP(`M${cx+6} 250L${cx+36} 90Q${cx+36} 64 ${cx+16} 62L${cx+4} 250Z`);
  s+=cR(cx-18,246,36,26,5)+cC(cx+24,262,7,CS.h)+cL(`M${cx+30} 262h18`,4);
  s+=cP(`M${cx-8} 272L${cx-10} 440L${cx+8} 440L${cx+6} 272Z`)+cP(`M${cx+18} 272L${cx+34} 420L${cx+46} 418L${cx+26} 270Z`);
  return {svg:s,H:470,parts:[['Valvas (bico de pato)',cx-28,120],['Dobradiça',cx-18,258],['Parafuso de abertura',cx+20,262],['Cabo',cx-8,380]],ref:[cx+30,130],zy:140,zx:272}},
especnasal:o=>{const cx=165;let s=cP(`M${cx-3} 200L${cx-16} 90Q${cx-14} 76 ${cx-4} 80L${cx+2} 200Z`)+cP(`M${cx+3} 200L${cx+16} 90Q${cx+14} 76 ${cx+4} 80L${cx-2} 200Z`)+cR(cx-8,196,16,16,4)+cC(cx,204,3,CS.h);
  s+=cP(`M${cx-6} 212Q${cx-46} 300 ${cx-26} 400L${cx-16} 400Q${cx-30} 300 ${cx+2} 214Z`)+cP(`M${cx+6} 212Q${cx+46} 300 ${cx+26} 400L${cx+16} 400Q${cx+30} 300 ${cx-2} 214Z`)+cL(`M${cx-24} 330Q${cx} 300 ${cx+24} 330`,2);
  return {svg:s,H:430,parts:[['Valvas',cx-12,110],['Articulação',cx-8,204],['Cabos com mola',cx-30,320]],ref:[cx+12,120],zy:160,zx:272}},
abaixador:o=>{const cx=165;let s=cHandle(cx,220,440,22,true)+cP(`M${cx-6} 224L${cx-8} 100Q${cx-8} 70 ${cx+20} 60L${cx+70} 56Q${cx+80} 60 ${cx+76} 74L${cx+30} 86Q${cx+8} 92 ${cx+6} 120L${cx+6} 224Z`);
  return {svg:s,H:470,parts:[['Lâmina (pá)',cx+50,64],['Haste angulada',cx-8,150],['Cabo',cx-11,330]],ref:[cx+60,74],zy:250,zx:272}},
/* ossos */
gigli:o=>{const cx=165;let s='';for(let y=70;y<=400;y+=8)s+=cL(`M${cx-3} ${y}L${cx+3} ${y+4}L${cx-3} ${y+8}`,2.2);
  s+=cR(cx-40,50,80,14,7)+cL(`M${cx} 64V72`,3)+cR(cx-40,406,80,14,7)+cL(`M${cx} 398V406`,3);
  return {svg:s,H:450,parts:[['Cabo (empunhadura)',cx-40,57],['Fio serrilhado (torcido)',cx-3,240],['Outro cabo',cx-40,413]],ref:[cx+4,200],zy:250,zx:272}},
osteo:o=>{const cx=165;let s=cR(cx-16,260,32,170,8)+cGrip(cx,280,410,32,8)+cR(cx-20,422,40,14,5)+cP(`M${cx-10} 260L${cx-10} 90L${cx-12} 70L${cx+12} 70L${cx+10} 90L${cx+10} 260Z`);
  s+=o.bisel==='duplo'?cL(`M${cx-12} 70L${cx} 56L${cx+12} 70`,1.5)+cP(`M${cx-12} 70L${cx} 56L${cx+12} 70Z`):cP(`M${cx-12} 70L${cx-12} 56L${cx+12} 70Z`);
  return {svg:s,H:460,parts:[['Bisel (corte)',cx,62],['Lâmina',cx-10,160],['Cabo',cx-16,330],['Base para o martelo',cx-20,428]],ref:[cx+12,66],zy:190,zx:272}},
goiva:o=>{const cx=165;let s=cP(`M${cx-10} 150L${cx-14} 80Q${cx-14} 60 ${cx} 58Q${cx+14} 60 ${cx+14} 80L${cx+10} 150Z`)+cL(`M${cx-14} 84Q${cx} 92 ${cx+14} 84`,1.2);
  s+=cR(cx-12,148,24,24,5)+cC(cx,160,4,CS.h);
  s+=cP(`M${cx-8} 172Q${cx-60} 280 ${cx-40} 420L${cx-26} 420Q${cx-44} 280 ${cx+2} 176Z`)+cP(`M${cx+8} 172Q${cx+60} 280 ${cx+40} 420L${cx+26} 420Q${cx+44} 280 ${cx-2} 176Z`);
  s+=cL(`M${cx-30} 300Q${cx-10} 280 ${cx} 300Q${cx+10} 280 ${cx+30} 300`,2.4);
  return {svg:s,H:450,parts:[['Mandíbulas em concha',cx-12,78],['Articulação dupla',cx-12,160],['Cabos',cx-46,360],['Molas',cx-26,296]],ref:[cx+12,80],zy:200,zx:272}},
kerrison:o=>{const cx=150;let s=cR(cx-4,60,8,220,3)+cP(`M${cx-4} 60L${cx-4} 50Q${cx-4} 42 ${cx+6} 42L${cx+14} 42L${cx+14} 52L${cx+4} 52L${cx+4} 60Z`);
  s+=cR(cx-10,270,20,30,6)+cP(`M${cx-8} 300L${cx-20} 440L${cx-4} 444L${cx+8} 300Z`)+cP(`M${cx+10} 286Q${cx+56} 320 ${cx+60} 420L${cx+46} 424Q${cx+40} 330 ${cx+6} 300Z`)+cL(`M${cx-12} 380Q${cx+16} 370 ${cx+44} 380`,2);
  return {svg:s,H:470,parts:[['Ponta (pé de corte)',cx+10,46],['Haste',cx-4,160],['Gatilho (cabo móvel)',cx+50,380],['Cabo fixo',cx-16,420]],ref:[cx+14,50],zy:180,zx:272}},
cureta:o=>{const cx=165;let s=cHandle(cx,140,330,20,false)+cR(cx-3,80,6,62,2)+cR(cx-3,330,6,62,2);
  s+=`<ellipse cx="${cx+6}" cy="72" rx="10" ry="13" fill="#fff" stroke="${CS.s}" stroke-width="3"/>`+(o.duas?`<ellipse cx="${cx-6}" cy="400" rx="8" ry="10" fill="#fff" stroke="${CS.s}" stroke-width="3"/>`:'');
  return {svg:s,H:440,parts:[['Concha (colher)',cx-4,72],['Haste',cx-3,110],['Cabo',cx-10,240]].concat(o.duas?[['Outra concha',cx-14,400]]:[]),ref:[cx+16,72],zy:180,zx:272}},
rugina:o=>{const cx=165;let s=cHandle(cx,220,430,26,false)+cP(`M${cx-5} 224L${cx-8} 90Q${cx-22} 70 ${cx-18} 54L${cx+18} 54Q${cx+22} 70 ${cx+8} 90L${cx+5} 224Z`)+cL(`M${cx-18} 54h36`,2.4);
  return {svg:s,H:460,parts:[['Borda cortante',cx-16,54],['Lâmina',cx-8,130],['Cabo',cx-13,330]],ref:[cx+18,60],zy:220,zx:272}},
martelo:o=>{const cx=165;let s=cHandle(cx,140,440,20,false)+cR(cx-60,70,120,60,14)+cR(cx-66,74,14,52,5,'#9fb0bd')+cR(cx+52,74,14,52,5,'#9fb0bd');
  return {svg:s,H:470,parts:[['Face de impacto',cx-60,100],['Cabeça',cx-20,74],['Cabo',cx-10,300]],ref:[cx+66,100],zy:260,zx:272}},
/* síntese */
agulha:o=>{const cx=186;let s=`<path d="M${cx-90} 300A110 110 0 0 1 ${cx+90} 300" stroke="${CS.s}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${cx-90} 300A110 110 0 0 1 ${cx+90} 300" stroke="${CS.f}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  s+=cR(cx+82,296,16,24,3,'#c7d0d8')+cL(`M${cx+90} 320C${cx+96} 370 ${cx+40} 380 ${cx+60} 430`,2.2,'#5a43b8');
  s+=o.tri?cP(`M${cx-96} 296L${cx-90} 280L${cx-82} 298Z`):cL(`M${cx-94} 296l-2-10`,2);
  return {svg:s,H:460,parts:[['Ponta',cx-92,292],['Corpo curvo',cx-60,271],['Fundo (encaixe)',cx+84,306],['Fio',cx+60,410]],ref:[cx-86,280],zy:110,zx:272,mini:'66 150 260 300'}},
reverdin:o=>{const cx=165;let s=cHandle(cx,240,440,24,false)+cR(cx-4,120,8,124,3)+cL(`M${cx} 122C${cx} 70 ${cx+50} 60 ${cx+60} 90`,6)+cL(`M${cx} 122C${cx} 70 ${cx+50} 60 ${cx+60} 90`,3.6,CS.f)+cC(cx+50,74,4,'#fff')+cR(cx+10,280,8,60,3,'#9fb0bd');
  return {svg:s,H:470,parts:[['Agulha curva',cx+20,80],['Olho que abre',cx+48,74],['Alavanca',cx+10,310],['Cabo',cx-12,380]],ref:[cx+52,80],zy:240,zx:272}},
grampeador:o=>{const cx=165;let s=cP(`M${cx-34} 80L${cx+34} 80L${cx+30} 200L${cx-30} 200Z`)+cR(cx-14,60,28,22,4)+cL(`M${cx-8} 62h16`,2)+cP(`M${cx-24} 200L${cx-28} 430Q${cx-20} 444 ${cx-8} 430L${cx-6} 200Z`)+cP(`M${cx+6} 200L${cx+28} 400Q${cx+30} 414 ${cx+18} 414L${cx-2} 210Z`);
  return {svg:s,H:460,parts:[['Saída do grampo',cx-14,70],['Corpo (carga)',cx-34,140],['Gatilho',cx+20,380],['Cabo',cx-26,380]],ref:[cx+14,66],zy:250,zx:272}},
removedor:o=>{const cx=165;let s=cP(`M${cx-2} 70L${cx+2} 70L${cx+4} 150L${cx-4} 150Z`)+cP(`M${cx-12} 70L${cx-8} 70L${cx-6} 150L${cx-10} 150Z`)+cP(`M${cx+12} 70L${cx+8} 70L${cx+6} 150L${cx+10} 150Z`)+cR(cx-14,148,28,20,4)+cC(cx,158,4,CS.h);
  s+=cP(`M${cx-8} 168L${cx-34} 380L${cx-20} 382L${cx+2} 172Z`)+cP(`M${cx+8} 168L${cx+34} 380L${cx+20} 382L${cx-2} 172Z`)+cL(`M${cx-18} 260Q${cx} 240 ${cx+18} 260`,2);
  return {svg:s,H:420,parts:[['Lâmina central',cx,76],['Garras laterais',cx-12,80],['Articulação',cx-12,158],['Cabos',cx-30,330]],ref:[cx+12,90],zy:220,zx:272}},
linear:o=>{const cx=160;let s=cP(`M${cx-12} 60L${cx-2} 60L${cx-2} 270L${cx-12} 270Z`)+cP(`M${cx+2} 60L${cx+14} 60L${cx+14} 270L${cx+2} 270Z`)+cL(`M${cx+8} 70V260`,1,CS.d,'stroke-dasharray="2 2"');
  s+=cR(cx-18,268,36,40,6)+cR(cx-6,250,12,18,3,'#3b82f6')+cP(`M${cx-16} 308L${cx-18} 440L${cx+2} 440L${cx+4} 308Z`)+cP(`M${cx+8} 308L${cx+30} 420L${cx+40} 414L${cx+16} 304Z`);
  return {svg:s,H:470,parts:[['Bigorna',cx-12,100],['Carga de grampos',cx+2,200],['Botão de disparo',cx-6,258],['Cabo e gatilho',cx-16,380]],ref:[cx+14,160],zy:180,zx:272}},
circular:o=>{const cx=165;let s=cR(cx-26,70,52,26,8)+cR(cx-3,96,6,20,2)+cR(cx-30,114,60,34,10)+cP(`M${cx-10} 148Q${cx-16} 220 ${cx-6} 300L${cx+8} 300Q${cx-2} 220 ${cx+10} 148Z`);
  s+=cR(cx-14,298,28,70,8)+cP(`M${cx-10} 368L${cx-12} 440L${cx+4} 440L${cx+4} 368Z`)+cP(`M${cx+8} 330L${cx+36} 420L${cx+46} 414L${cx+16} 326Z`)+cR(cx-10,440,20,12,4);
  return {svg:s,H:470,parts:[['Bigorna (ogiva)',cx-26,82],['Cabeça com grampos',cx-30,130],['Haste curva',cx-12,220],['Gatilho',cx+30,400],['Botão de ajuste',cx-10,446]],ref:[cx+30,130],zy:250,zx:272}},
/* especiais */
tenta:o=>{const cx=165;let s=cP(`M${cx-6} 380L${cx-6} 60Q${cx} 48 ${cx+6} 60L${cx+6} 380Z`)+cL(`M${cx} 64V376`,2,CS.d)+cP(`M${cx-20} 380L${cx+20} 380L${cx+20} 440L${cx-20} 440Z`)+`<path d="M${cx} 388L${cx-6} 432L${cx+6} 432Z" fill="#fff" stroke="${CS.s}"/>`;
  return {svg:s,H:460,parts:[['Ponta romba',cx,58],['Canaleta (sulco)',cx-6,220],['Cabo com fenda',cx-20,410]],ref:[cx+6,200],zy:220,zx:272}},
estilete:o=>{const cx=165;let s=cR(cx-2.5,70,5,350,2)+cC(cx,64,6)+`<ellipse cx="${cx}" cy="420" rx="5" ry="9" fill="#fff" stroke="${CS.s}" stroke-width="1.6"/>`;
  return {svg:s,H:450,parts:[['Ponta em oliva (romba)',cx,64],['Haste fina e flexível',cx-2,240],['Olho (fundo)',cx-4,420]],ref:[cx+6,64],zy:200,zx:272}},
yankauer:o=>{const cx=165;let s=cL(`M${cx+40} 70C${cx+40} 140 ${cx} 160 ${cx} 230`,10,'#8fa3b2')+cL(`M${cx+40} 70C${cx+40} 140 ${cx} 160 ${cx} 230`,7,'#e9f0f5')+cC(cx+40,64,9,'#e9f0f5');
  for(let i=-1;i<=1;i++)s+=cC(cx+40+i*4,60,1.4,'#8fa3b2',.8);
  s+=cR(cx-12,228,24,150,10,'#e9f0f5')+cGrip(cx,250,360,24,8)+cP(`M${cx-6} 378L${cx-8} 440L${cx+8} 440L${cx+6} 378Z`);
  return {svg:s,H:460,parts:[['Bulbo com furos',cx+32,60],['Tubo curvo',cx+30,140],['Empunhadura',cx-12,300],['Conector (extensão)',cx-8,420]],ref:[cx+48,66],zy:240,zx:272}},
frazier:o=>{const cx=165;let s=cL(`M${cx+30} 60L${cx+10} 200`,4)+cR(cx-14,196,28,110,10)+cHole(cx,226,4,7)+cP(`M${cx-6} 306L${cx-8} 430L${cx+8} 430L${cx+6} 306Z`)+cR(cx-3,198,6,14,2,'#c7d0d8');
  return {svg:s,H:450,parts:[['Cânula fina',cx+26,90],['Furo (polegar)',cx-4,226],['Cabo',cx-14,280],['Conector',cx-8,400]],ref:[cx+4,226],zy:250,zx:272}},
poole:o=>{const cx=165;let s=cR(cx-9,60,18,230,9)+cR(cx-5,290,10,40,3);for(let y=74;y<=270;y+=16)s+=cC(cx-3,y,2.2,'#fff',1)+cC(cx+3,y+8,2.2,'#fff',1);
  s+=cR(cx-12,328,24,60,8)+cP(`M${cx-6} 388L${cx-8} 440L${cx+8} 440L${cx+6} 388Z`);
  return {svg:s,H:460,parts:[['Bainha com vários furos',cx-9,140],['Cânula interna',cx-5,306],['Empunhadura',cx-12,356],['Conector',cx-8,420]],ref:[cx+9,160],zy:250,zx:272}},
hegar:o=>{let s='';[[130,4],[160,6],[194,9]].forEach(([x,w])=>{s+=cP(`M${x-w/2} 440L${x-w/2} 120Q${x-w/2} 70 ${x+10} 60Q${x+w/2+8} 66 ${x+w/2} 120L${x+w/2} 440Z`)});
  s+=`<text x="130" y="300" font-size="9" text-anchor="middle" fill="${CS.s}" transform="rotate(-90 130 300)">3</text><text x="194" y="300" font-size="11" text-anchor="middle" fill="${CS.s}" transform="rotate(-90 194 300)">9</text>`;
  return {svg:s,H:460,parts:[['Ponta romba curva',134,64],['Velas (calibres)',128,200],['Calibre (mm)',130,300]],ref:[200,90],zy:250,zx:272}},
histero:o=>{const cx=165;let s=cR(cx-2,80,4,260,2)+cC(cx+4,70,5);for(let y=100;y<=330;y+=10)s+=cL(`M${cx+2} ${y}h${(y-100)%50===0?8:4}`,.8);
  s+=cR(cx-12,340,24,100,6);
  return {svg:s,H:460,parts:[['Ponta romba (oliva)',cx+4,70],['Haste graduada (cm)',cx-2,200],['Cabo',cx-12,390]],ref:[cx+10,160],zy:240,zx:272}},
sims:o=>{const cx=165;let s=cR(cx-3,90,6,240,2)+`<ellipse cx="${cx}" cy="70" rx="12" ry="20" fill="#fff" stroke="${CS.s}" stroke-width="3"/>`+cR(cx-12,330,24,110,6)+cGrip(cx,350,420,24,8);
  return {svg:s,H:460,parts:[['Alça (borda cortante)',cx-10,70],['Haste longa',cx-3,200],['Cabo',cx-12,380]],ref:[cx+12,70],zy:240,zx:272}},
cuba:o=>{let s;
  if(o.rim)s=`<path d="M96 150C96 104 146 96 152 128C158 96 208 104 208 150C208 204 166 218 152 214C138 218 96 204 96 150Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="2"/><path d="M108 152C108 116 146 112 152 140C158 112 196 116 196 152C196 196 162 206 152 202C142 206 108 196 108 152Z" fill="#f2f5f8" stroke="${CS.d}" stroke-width="1.2"/>`;
  else s=`<ellipse cx="152" cy="130" rx="56" ry="22" fill="${CS.f}" stroke="${CS.s}" stroke-width="2"/><ellipse cx="152" cy="130" rx="47" ry="17" fill="#f2f5f8" stroke="${CS.d}"/><path d="M96 130Q104 206 152 208Q200 206 208 130" fill="${CS.f}" stroke="${CS.s}" stroke-width="2"/>`;
  return {svg:s,H:280,parts:o.rim?[['Curva (encosta no corpo)',152,128],['Borda',98,160],['Fundo',120,180]]:[['Borda',98,130],['Fundo',110,180]],ref:[200,150],zy:120,zx:276,mini:'80 80 145 150'}},
dermatomo:o=>{const cx=165;let s=cR(cx-12,240,24,200,8)+cGrip(cx,260,420,24,8)+cR(cx-18,60,36,182,4)+cR(cx-14,60,10,182,3,'#c7d0d8')+cC(cx+12,72,6)+cC(cx+12,230,6);for(let y=90;y<220;y+=14)s+=cL(`M${cx+14} ${y}h4`,1);
  return {svg:s,H:460,parts:[['Rolo-guia',cx+6,72],['Lâmina',cx-14,150],['Escala de espessura',cx+14,180],['Cabo',cx-12,340]],ref:[cx+18,150],zy:300,zx:272}},
/* videolaparoscopia */
veress:o=>{const cx=165;let s=cR(cx-1.6,60,3.2,250,1.5)+cP(`M${cx-2} 60L${cx+2} 60L${cx+2} 52Q${cx} 46 ${cx-2} 52Z`,'fill="#e6edf2"')+cR(cx-16,300,32,60,8)+cR(cx+16,316,22,10,3)+cR(cx+36,308,10,26,3,'#3b82f6')+cR(cx-6,360,12,60,3);
  return {svg:s,H:450,parts:[['Ponta romba',cx,50],['Agulha',cx-1,180],['Torneira (gás)',cx+16,321],['Corpo com mola',cx-16,330]],ref:[cx+4,60],zy:190,zx:272}},
trocarte:o=>{const cx=165;let s=cP(`M${cx-6} 300L${cx-6} 80L${cx} 54L${cx+6} 80L${cx+6} 300Z`)+cR(cx-11,90,22,230,6,'rgba(220,228,235,.8)')+cR(cx-28,300,56,60,12)+cR(cx+28,316,24,10,3)+cR(cx+50,308,10,26,3,'#3b82f6')+cR(cx-20,360,40,40,14,'#9fb0bd');
  return {svg:s,H:430,parts:[['Ponta do obturador',cx,58],['Cânula (camisa)',cx-11,200],['Válvula (gás)',cx+28,322],['Cabeça do obturador',cx-20,380]],ref:[cx+6,70],zy:180,zx:272}},
lap:o=>{const cx=165,top=60;let s=cR(cx-3,top+20,6,270,2)+cC(cx,top+300,10,'#9fb0bd');
  const tip=o.tip;
  if(tip==='maryland')s+=cL(`M${cx-2} ${top+22}C${cx-4} ${top+8} ${cx+2} ${top-2} ${cx+12} ${top-6}`,4)+cL(`M${cx+2} ${top+22}C${cx+2} ${top+10} ${cx+8} ${top+2} ${cx+14} ${top}`,4);
  else if(tip==='tesoura')s+=cL(`M${cx-1} ${top+22}C${cx-2} ${top+8} ${cx+4} ${top} ${cx+10} ${top-4}`,3)+cL(`M${cx+1} ${top+22}C${cx+4} ${top+10} ${cx+10} ${top+4} ${cx+16} ${top+4}`,3);
  else if(tip==='clip')s+=cR(cx-4,top-8,8,30,3)+cL(`M${cx-3} ${top-6}L${cx} ${top-20}L${cx+3} ${top-6}`,2,'#b88a3d');
  else s+=`<path d="M${cx-1} ${top+22}L${cx-8} ${top-8}Q${cx-6} ${top-14} ${cx-2} ${top-10}L${cx} ${top+20}" fill="${CS.f}" stroke="${CS.s}"/><path d="M${cx+1} ${top+22}L${cx+8} ${top-8}Q${cx+6} ${top-14} ${cx+2} ${top-10}L${cx} ${top+20}" fill="${CS.f}" stroke="${CS.s}"/>`;
  s+=cR(cx-8,top+310,16,16,4)+cP(`M${cx-6} ${top+326}L${cx-24} ${top+380}L${cx-10} ${top+384}L${cx+4} ${top+330}Z`)+`<circle cx="${cx-24}" cy="${top+394}" r="12" fill="none" stroke="${CS.s}" stroke-width="5"/>`+cP(`M${cx+6} ${top+326}L${cx+26} ${top+372}L${cx+16} ${top+378}L${cx} ${top+330}Z`)+`<circle cx="${cx+24}" cy="${top+388}" r="12" fill="none" stroke="${CS.s}" stroke-width="5"/>`;
  if(o.cauterio)s+=cR(cx+8,top+300,14,8,2,'#3b82f6');
  return {svg:s,H:top+420,parts:[['Ponta de trabalho',cx,top-4],['Haste longa',cx-3,top+160],['Botão de rotação',cx-10,top+300],['Empunhadura',cx-24,top+394]],ref:[cx+12,top],zy:170,zx:272}},
aspirlap:o=>{const cx=165;let s=cR(cx-3,60,6,250,2);for(let y=66;y<90;y+=8)s+=cC(cx,y,1.3,'#fff',.8);
  s+=cR(cx-20,300,40,70,8)+cR(cx-30,310,14,14,4,'#3b82f6')+cR(cx+16,310,14,14,4,'#e0525a')+cR(cx-14,370,8,50,3)+cR(cx+6,370,8,50,3);
  return {svg:s,H:450,parts:[['Ponta com furos',cx,74],['Cânula',cx-3,200],['Botões',cx-30,317],['Conexões das mangueiras',cx-14,400]],ref:[cx+4,76],zy:170,zx:272}},
otica:o=>{const cx=165;let s=cR(cx-5,60,10,280,4)+cP(`M${cx-5} 60L${cx+5} 70L${cx+5} 60Z`,'fill="#3b82f6"')+cR(cx-14,330,28,40,6)+cR(cx+14,340,30,10,3)+cR(cx-20,370,40,40,16,'#9fb0bd')+cC(cx,390,9,'#1b2a33');
  return {svg:s,H:430,parts:[['Lente (ângulo 0° ou 30°)',cx,64],['Haste óptica',cx-5,200],['Conexão do cabo de luz',cx+14,345],['Ocular (câmera)',cx-20,390]],ref:[cx+6,66],zy:170,zx:272}}
};

/* lupas (detalhes) extras: [texto, desenho dentro do círculo 120x130, centro 60,62] */
const zBar=(x1,y1,x2,y2,w,f)=>{const a=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(a)*w/2,ny=Math.cos(a)*w/2;return `<path d="M${R(x1+nx)} ${R(y1+ny)}L${R(x2+nx)} ${R(y2+ny)}L${R(x2-nx)} ${R(y2-ny)}L${R(x1-nx)} ${R(y1-ny)}Z" fill="${f||CS.f}" stroke="${CS.s}" stroke-width="1.4"/>`};
const zLines=(arr,w,c)=>arr.map(d=>cL(d,w||1.4,c||CS.d)).join('');
const CZ={
 tesr:['Pontas rombas (arredondadas)',()=>`<path d="M20 120L74 34Q84 22 94 32L44 124Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><path d="M40 124L80 40Q90 30 98 40L60 124Z" fill="${CS.h}" stroke="${CS.s}" stroke-width="1.5"/>`],
 tesf:['Pontas finas e afiadas',()=>`<path d="M20 120L96 18L44 124Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><path d="M42 124L100 22L62 124Z" fill="${CS.h}" stroke="${CS.s}" stroke-width="1.5"/>`],
 tesm:['Uma ponta fina e uma romba',()=>`<path d="M20 120L96 18L44 124Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><path d="M42 124L80 40Q90 30 98 40L62 124Z" fill="${CS.h}" stroke="${CS.s}" stroke-width="1.5"/>`],
 potts:['Lâminas finas anguladas',()=>`<path d="M20 124L60 70L100 54L62 78L40 126Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><path d="M44 126L64 82L102 64L70 88L60 128Z" fill="${CS.h}" stroke="${CS.s}" stroke-width="1.5"/>`],
 gancho:['Gancho na ponta para pegar o ponto',()=>`<path d="M24 120L80 30Q90 22 96 32L48 124Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`+cL('M82 34q-16 6-12 24',5)+cL('M82 34q-16 6-12 24',3,CS.f)],
 lister:['Ponta romba achatada (protege a pele)',()=>`<path d="M14 110L70 60L108 54Q114 62 104 68L70 80L30 124Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><ellipse cx="104" cy="60" rx="10" ry="7" fill="${CS.h}" stroke="${CS.s}" stroke-width="1.5"/>`],
 porta:['Mandíbula curta com serrilha cruzada',()=>{let s=zBar(18,120,92,30,30)+zBar(44,126,104,46,30);for(let i=0;i<9;i++){const t=.15+i*.09;s+=cL(`M${R(18+74*t-12)} ${R(120-90*t-8)}l24 14M${R(18+74*t-12)} ${R(120-90*t+10)}l24-14`,1,CS.d)}return s+cL('M56 84l26-30',2.4,'#b9a24a')}],
 portafino:['Pontas finas e delicadas',()=>zBar(24,124,98,18,12)+zBar(40,126,104,24,12)+zLines(['M70 60l6 4','M76 52l6 4','M82 44l6 4','M88 36l6 4'],1)],
 anat:['Serrilha transversal, sem dentes',()=>zBar(24,124,92,22,20)+zBar(44,126,104,30,20)+zLines([...Array(8)].map((_,i)=>`M${62+i*4} ${78-i*7}l10 6`),1.6)],
 rato:['Dentes na ponta (1 × 2)',()=>zBar(24,124,92,26,20)+zBar(44,126,104,34,20)+cL('M86 26l6-12M100 34l4-12M106 38l4-12',3.4)],
 adson:['Ponta fina com área de apoio larga',()=>zBar(10,128,56,74,34)+zBar(56,74,100,20,10)+zLines(['M24 100l14 12','M30 92l14 12','M36 84l14 12'],1.6)],
 russa:['Ponta arredondada e serrilhada',()=>zBar(24,124,74,50,16)+`<circle cx="86" cy="36" r="22" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`+zLines(['M72 30h28','M70 38h32','M72 46h28'],1.4)],
 gerald:['Pontas muito finas e delicadas',()=>zBar(30,126,100,14,8)+zBar(44,128,106,20,8)+zLines(['M90 26l4 3','M94 20l4 3'],1)],
 allis:['Dentes finos em fileira na ponta',()=>`<path d="M14 124L60 70L96 40L104 50L68 82L30 128Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`+[0,1,2,3,4].map(i=>cL(`M${78+i*5} ${52-i*3}l-4-6`,2)).join('')],
 babcock:['Ponta larga, curva e fenestrada (sem dentes)',()=>`<path d="M30 126L54 60Q60 28 86 22Q110 24 100 54L66 128Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><path d="M64 56Q70 38 84 36Q94 38 90 54L74 80Z" fill="#fff" stroke="${CS.s}" stroke-width="1.2"/>`],
 duval:['Ponta triangular fenestrada',()=>`<path d="M40 126L58 70L30 40L100 30L76 72L70 128Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><path d="M48 46L88 40L72 64Z" fill="#fff" stroke="${CS.s}"/>`],
 foerster:['Ponta em anel oval serrilhada',()=>`<ellipse cx="70" cy="48" rx="26" ry="34" fill="none" stroke="${CS.s}" stroke-width="12"/><ellipse cx="70" cy="48" rx="26" ry="34" fill="none" stroke="${CS.f}" stroke-width="9"/>`+zBar(60,80,40,128,12)+zLines(['M46 30l-8-2','M44 46h-9','M48 62l-8 4'],1.4)],
 collin:['Ponta em forma de coração vazada',()=>`<path d="M60 124L60 92C30 70 26 30 50 26C60 24 64 34 66 40C70 30 78 24 88 28C108 36 98 74 70 92L70 124Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><path d="M66 80C46 64 44 40 54 38C62 37 64 46 66 52C70 44 76 38 84 42C92 48 84 66 66 80Z" fill="#fff" stroke="${CS.s}"/>`],
 pozzi:['Dois ganchos finos de cada lado',()=>zBar(20,126,70,40,12)+zBar(54,128,90,40,12)+cL('M70 40q-2-16 10-20',3)+cL('M66 44q-10-14-2-24',3)+cL('M90 40q2-16-10-20',3)+cL('M94 44q10-14 2-24',3)],
 museux:['Garras múltiplas (2 × 2) curvas',()=>zBar(24,126,64,44,14)+zBar(60,128,96,44,14)+[[64,44],[96,44]].map(([x,y])=>cL(`M${x-5} ${y}q0-18 12-22M${x+5} ${y}q0-18-12-22`,3)).join('')],
 randall:['Mandíbula curva em concha (cálculo)',()=>`<path d="M20 128C30 90 40 50 80 30Q98 26 98 40C90 70 70 90 46 128Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><path d="M52 92C60 70 70 54 86 44" stroke="${CS.d}" stroke-width="5" fill="none"/>`],
 magill:['Pontas ovais angulares (sem fechar o tubo)',()=>zBar(10,96,70,70,12)+`<ellipse cx="88" cy="58" rx="22" ry="12" transform="rotate(-25 88 58)" fill="#fff" stroke="${CS.s}" stroke-width="5"/>`],
 backhaus:['Pontas curvas e pontiagudas que se cruzam',()=>cL('M20 120C30 60 70 30 96 44',8)+cL('M20 120C30 60 70 30 96 44',5,CS.f)+cL('M100 120C90 60 50 30 24 44',8)+cL('M100 120C90 60 50 30 24 44',5,CS.f)+cL('M96 44l-14 10M24 44l14 10',3)],
 cheron:['Ponta longa curva e serrilhada (segura a gaze)',()=>`<path d="M30 128C40 80 60 40 96 22L104 34C72 52 58 90 54 128Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`+zLines(['M70 50l12 8','M78 40l12 8','M88 32l10 8'],1.4)],
 enc3:['Encaixe pequeno: lâminas 10 a 15',()=>zBar(56,128,56,20,22)+`<rect x="52" y="22" width="8" height="66" rx="4" fill="#fff" stroke="${CS.s}"/>`+`<text x="86" y="70" font-size="20" font-weight="800" fill="${CS.s}">3</text>`],
 enc4:['Encaixe grande: lâminas 20 a 25',()=>zBar(56,128,56,14,30)+`<rect x="51" y="16" width="10" height="80" rx="5" fill="#fff" stroke="${CS.s}"/>`+`<text x="86" y="70" font-size="20" font-weight="800" fill="${CS.s}">4</text>`],
 enc7:['Cabo longo e fino (tipo caneta)',()=>zBar(60,128,60,20,14)+`<rect x="57" y="22" width="6" height="56" rx="3" fill="#fff" stroke="${CS.s}"/>`+`<text x="84" y="70" font-size="20" font-weight="800" fill="${CS.s}">7</text>`],
 fenda:['Fenda que encaixa no cabo',()=>`<path d="M20 20L100 20L100 128L20 128Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><rect x="48" y="30" width="24" height="78" rx="12" fill="#fff" stroke="${CS.s}" stroke-width="1.5"/><rect x="42" y="92" width="36" height="26" rx="6" fill="#fff" stroke="${CS.s}" stroke-width="1.5"/>`],
 botoes:['Botão amarelo corta; azul coagula',()=>`<rect x="30" y="10" width="60" height="118" rx="26" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><rect x="44" y="30" width="32" height="30" rx="10" fill="#f3c623" stroke="${CS.s}"/><rect x="44" y="72" width="32" height="30" rx="10" fill="#3b82f6" stroke="${CS.s}"/>`],
 lamCurv:['Lâmina dobrada em ângulo reto',()=>`<path d="M30 128L30 40Q30 24 46 24L110 24L110 50L56 50L56 128Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`],
 lamLarga:['Lâmina larga e lisa',()=>`<path d="M44 128L44 50Q44 26 70 26L120 26L120 96L70 96L70 128Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`+cL('M76 40Q96 60 116 40',1.2,CS.d)],
 deaver:['Lâmina larga em curva de "?"',()=>cL('M30 130L30 70C30 20 100 10 100 60L100 80',30)+cL('M30 130L30 70C30 20 100 10 100 60L100 80',27,CS.f)],
 fita:['Fita metálica que se molda com a mão',()=>cL('M10 100C40 40 80 120 112 40',26)+cL('M10 100C40 40 80 120 112 40',23,CS.f)],
 garraR:['Garras rombas (protegem vasos)',()=>[0,1,2,3].map(i=>cL(`M14 ${30+i*24}C60 ${20+i*24} 90 ${34+i*24} 86 ${54+i*24}`,7)+cL(`M14 ${30+i*24}C60 ${20+i*24} 90 ${34+i*24} 86 ${54+i*24}`,4.5,CS.f)+cC(86,54+i*24,4)).join('')],
 garraA:['Garras afiadas (seguram firme)',()=>[0,1,2,3].map(i=>cL(`M14 ${30+i*24}C60 ${20+i*24} 90 ${34+i*24} 90 ${58+i*24}`,7)+cL(`M14 ${30+i*24}C60 ${20+i*24} 90 ${34+i*24} 90 ${58+i*24}`,4.5,CS.f)).join('')],
 senn:['Duas pontas: garras e lâmina',()=>cL('M30 50C60 30 80 40 82 60',6)+cL('M44 60C70 44 88 54 88 72',6)+`<path d="M20 128L20 96L90 96L90 108L34 108L34 128Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`],
 hohmann:['Bico estreito que apoia no osso',()=>`<path d="M40 128L40 80Q30 50 56 24L66 14Q78 10 76 26L74 60Q80 90 64 128Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`],
 gelpi:['Ponta única afiada virada para fora',()=>cL('M20 128L60 40Q66 20 90 14',9)+cL('M20 128L60 40Q66 20 90 14',6,CS.f)+cL('M100 128L76 70',9)+cL('M100 128L76 70',6,CS.f)],
 garras3:['Garras em ancinho viradas para fora',()=>[0,1,2].map(i=>cL(`M${40+i*14} 128C${40+i*14} 70 ${60+i*14} 40 ${88+i*8} 34`,6)+cL(`M${40+i*14} 128C${40+i*14} 70 ${60+i*14} 40 ${88+i*8} 34`,3.6,CS.f)).join('')],
 quadro:['Valvas presas a uma barra com trava',()=>{let s=`<rect x="6" y="20" width="108" height="20" rx="4" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`;for(let x=12;x<110;x+=8)s+=cL(`M${x} 24v12`,1,CS.d);return s+cL('M30 40V110Q50 130 70 110V40',7)+cL('M30 40V110Q50 130 70 110V40',4.4,CS.f)}],
 fino:['Cremalheira com manivela abre as costelas',()=>{let s=`<rect x="6" y="70" width="108" height="22" rx="4" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`;for(let x=12;x<110;x+=8)s+=cL(`M${x} 74v14`,1,CS.d);return s+`<rect x="70" y="92" width="30" height="16" rx="5" fill="${CS.f}" stroke="${CS.s}"/>`+cL('M85 108V128',5)}],
 bico:['Valvas em bico de pato que se abrem',()=>`<path d="M60 128L24 40Q24 16 50 20L60 128Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><path d="M60 128L100 50Q104 26 80 26L60 128Z" fill="${CS.h}" stroke="${CS.s}" stroke-width="1.5"/>`],
 nasal:['Valvas curtas que afastam a narina',()=>`<path d="M60 128L36 30Q40 18 52 24L62 128Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><path d="M60 128L84 30Q80 18 68 24L58 128Z" fill="${CS.h}" stroke="${CS.s}" stroke-width="1.5"/>`],
 lingua:['Pá larga que abaixa a língua',()=>`<path d="M10 120L40 60Q50 36 80 32L116 30L116 58L84 60Q66 64 60 84L40 128Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`],
 gigli:['Fio torcido com dentes (corta o osso)',()=>{let s='';for(let x=-4;x<124;x+=10)s+=cL(`M${x} 70L${x+5} 54L${x+10} 70L${x+5} 86Z`,2.6);return s}],
 osteo:['Bisel nos dois lados (corte no meio)',()=>`<path d="M30 128L30 60L60 16L90 60L90 128Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`],
 cinzel:['Bisel de um lado só',()=>`<path d="M30 128L30 16L90 60L90 128Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`],
 concha:['Mandíbulas em concha que "mordem" o osso',()=>`<path d="M20 110Q20 40 60 30Q100 40 100 110" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><path d="M34 100Q36 54 60 48Q84 54 86 100" fill="#fff" stroke="${CS.s}" stroke-width="1.2"/>`],
 kerr:['Pé de corte que entra sob o osso',()=>`<path d="M40 128L40 30Q40 14 56 14L92 14L92 34L60 34L60 128Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`+cL('M66 50V128',3,CS.d)],
 colher:['Concha (colher) de borda cortante',()=>`<ellipse cx="60" cy="54" rx="32" ry="40" fill="#fff" stroke="${CS.s}" stroke-width="7"/>`+zBar(60,94,60,140,14)],
 rugina:['Borda larga e afiada (descola o periósteo)',()=>`<path d="M30 128L40 60Q14 40 20 16L100 16Q106 40 80 60L90 128Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`+cL('M20 16H100',3.4)],
 martelo:['Cabeça com faces de impacto',()=>`<rect x="8" y="34" width="104" height="54" rx="12" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><rect x="2" y="38" width="16" height="46" rx="5" fill="#9fb0bd" stroke="${CS.s}"/><rect x="102" y="38" width="16" height="46" rx="5" fill="#9fb0bd" stroke="${CS.s}"/>`+zBar(60,88,60,140,16)],
 seccil:['Corte redondo: atravessa sem cortar',()=>`<circle cx="60" cy="62" r="36" fill="${CS.f}" stroke="${CS.s}" stroke-width="2"/>`],
 sectri:['Corte triangular: corta o tecido',()=>`<path d="M60 22L98 92L22 92Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="2"/>`],
 olho:['Olho que abre para passar o fio',()=>cL('M10 110C30 40 80 30 110 50',12)+cL('M10 110C30 40 80 30 110 50',8,CS.f)+`<ellipse cx="88" cy="40" rx="9" ry="5" fill="#fff" stroke="${CS.s}"/>`+cL('M70 60l30-10',2,'#5a43b8')],
 grampo:['Grampo metálico em forma de "U"',()=>cL('M24 40V90H96V40',7)+cL('M24 40V90H96V40',4,'#d8dee4')+cL('M24 40l10 10M96 40l-10 10',4)],
 remgrampo:['Lâmina central dobra o grampo para abrir',()=>cL('M30 40V90H90V40',7)+cL('M30 40V90H90V40',4,'#d8dee4')+`<path d="M52 128L56 96L64 96L68 128Z" fill="${CS.f}" stroke="${CS.s}"/>`],
 linear:['Fileiras de grampos e lâmina no meio',()=>{let s=`<rect x="22" y="8" width="76" height="124" rx="8" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`+cL('M60 14V126',2.4,CS.s,'stroke-dasharray="4 3"');for(let y=18;y<124;y+=10)s+=cL(`M32 ${y}h8M44 ${y+5}h8M68 ${y}h8M80 ${y+5}h8`,2,'#8a99a6');return s}],
 circular:['Grampos em anel (anastomose)',()=>{let s=`<circle cx="60" cy="62" r="46" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><circle cx="60" cy="62" r="18" fill="#fff" stroke="${CS.s}"/>`;for(let a=0;a<360;a+=20){const t=a*Math.PI/180;s+=cL(`M${R(60+30*Math.cos(t))} ${R(62+30*Math.sin(t))}l${R(5*Math.cos(t+1.6))} ${R(5*Math.sin(t+1.6))}`,2,'#8a99a6')}return s}],
 sulco:['Canaleta que guia o bisturi',()=>`<path d="M30 128L30 40Q60 6 90 40L90 128Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><path d="M50 128L50 46Q60 36 70 46L70 128Z" fill="#fff" stroke="${CS.s}"/>`],
 oliva:['Ponta em oliva: explora sem perfurar',()=>zBar(60,140,60,50,10)+`<ellipse cx="60" cy="38" rx="18" ry="22" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`],
 yank:['Bulbo com furos laterais (aspira sem grudar no tecido)',()=>`<ellipse cx="60" cy="56" rx="30" ry="40" fill="#e9f0f5" stroke="${CS.s}" stroke-width="1.5"/>`+[[50,40],[70,40],[60,60],[48,76],[72,76]].map(([x,y])=>cC(x,y,4,'#fff')).join('')],
 frazier:['Furo para o polegar controla a sucção',()=>`<rect x="26" y="10" width="68" height="120" rx="24" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><ellipse cx="60" cy="60" rx="12" ry="20" fill="#fff" stroke="${CS.s}" stroke-width="1.5"/>`],
 pooleZ:['Bainha cheia de furos (não entope)',()=>{let s=`<rect x="34" y="4" width="52" height="130" rx="26" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`;for(let y=20;y<130;y+=20)s+=cC(50,y,5,'#fff')+cC(70,y+10,5,'#fff');return s}],
 velas:['Calibres crescentes, um após o outro',()=>[[30,8],[56,12],[86,18]].map(([x,w])=>zBar(x,140,x,30,w)+`<path d="M${x-w/2} 34Q${x} 10 ${x+w/2} 34" fill="${CS.f}" stroke="${CS.s}"/>`).join('')],
 graduado:['Marcas em centímetros',()=>{let s=zBar(50,140,50,20,10);for(let y=30;y<130;y+=10)s+=cL(`M56 ${y}h${(y-30)%50===0?20:10}`,1.6);return s+`<text x="80" y="36" font-size="12" font-weight="700" fill="${CS.s}">cm</text>`}],
 alca:['Alça oval que raspa o endométrio',()=>`<ellipse cx="60" cy="54" rx="26" ry="42" fill="#fff" stroke="${CS.s}" stroke-width="8"/>`+zBar(60,96,60,140,10)],
 rim:['Formato de rim: encosta no corpo',()=>`<path d="M14 64C14 24 56 18 60 44C64 18 106 24 106 64C106 104 70 112 60 110C50 112 14 104 14 64Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.6"/>`],
 cupula:['Recipiente redondo para soluções',()=>`<ellipse cx="60" cy="50" rx="46" ry="18" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><ellipse cx="60" cy="50" rx="38" ry="13" fill="#bfe3f5" stroke="${CS.d}"/><path d="M14 50Q20 104 60 106Q100 104 106 50" fill="none" stroke="${CS.s}" stroke-width="1.5"/>`],
 derma:['Rolo e escala regulam a espessura do enxerto',()=>`<rect x="20" y="10" width="80" height="120" rx="6" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><rect x="26" y="10" width="20" height="120" fill="#c7d0d8" stroke="${CS.s}"/>`+[30,50,70,90,110].map(y=>cL(`M84 ${y}h12`,1.6)).join('')+cC(74,24,8)],
 veress:['Mandril rombo protege as vísceras',()=>`<path d="M40 140L40 60L60 20L80 60L80 140Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><rect x="52" y="10" width="16" height="130" rx="8" fill="#e6edf2" stroke="${CS.s}" stroke-width="1.5"/><circle cx="60" cy="40" r="4" fill="#fff" stroke="${CS.s}"/>`],
 trocarte:['Obturador (ponta) dentro da cânula',()=>`<rect x="30" y="50" width="60" height="90" rx="6" fill="rgba(220,228,235,.85)" stroke="${CS.s}" stroke-width="1.5"/><path d="M44 140L44 50L60 12L76 50L76 140Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`],
 mary:['Mandíbulas curvas para dissecar (Maryland)',()=>cL('M30 130C26 80 50 40 100 24',16)+cL('M30 130C26 80 50 40 100 24',13,CS.f)+cL('M50 130C46 86 66 54 104 40',16)+cL('M50 130C46 86 66 54 104 40',13,CS.f)],
 grasp:['Mandíbulas fenestradas para apreender',()=>`<path d="M30 130L40 30Q48 14 60 30L56 130Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><path d="M64 130L64 30Q72 14 84 30L90 130Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><rect x="42" y="40" width="10" height="40" rx="5" fill="#fff" stroke="${CS.s}"/><rect x="70" y="40" width="10" height="40" rx="5" fill="#fff" stroke="${CS.s}"/>`],
 laptes:['Lâminas curvas pequenas na ponta',()=>`<path d="M40 130C40 80 60 40 104 22L60 130Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><path d="M58 130C62 90 80 60 108 46L76 130Z" fill="${CS.h}" stroke="${CS.s}" stroke-width="1.5"/>`],
 lapclip:['Clipe preso entre as mandíbulas',()=>zBar(40,140,40,40,22)+zBar(80,140,80,40,22)+cL('M40 40L60 10L80 40',6,'#b88a3d')],
 aspl:['Furos na ponta da cânula',()=>{let s=`<rect x="40" y="6" width="40" height="134" rx="20" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/>`;for(let y=24;y<100;y+=18)s+=cC(60,y,5,'#fff');return s}],
 lente:['Lente angulada (30°) amplia a visão',()=>`<path d="M36 140L36 40L84 20L84 140Z" fill="${CS.f}" stroke="${CS.s}" stroke-width="1.5"/><path d="M36 40L84 20" stroke="#3b82f6" stroke-width="6"/><text x="60" y="80" text-anchor="middle" font-size="18" font-weight="800" fill="${CS.s}">30°</text>`]
};
