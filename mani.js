/* Quiz interativo: montar a monitorização cardíaca no corpo do paciente.
   Desenhos (tórax masculino e feminino, curativo, queimadura, dreno, marca-passo) e regras do EnfBase.
   Usa ELETRO (cores) e ecgSvg de pcr.js. */
const MANI={std:'aha',n:5,sex:'m',obs:{},placed:{},sel:null,checked:false,show:false};
/* papéis: 0 sup. direito, 1 sup. esquerdo, 2 peito, 3 inf. direito, 4 inf. esquerdo */
const MANI_NOME={aha:['RA','LA','V','RL','LL'],iec:['R','L','C','N','F']};
const MANI_COR={aha:['branco','preto','marrom','verde','vermelho'],iec:['vermelho','amarelo','branco','preto','verde']};
const maniRoles=()=>MANI.n===3?[0,1,4]:[0,1,2,3,4];
const maniEl=i=>ELETRO[MANI.std][i];
/* posição de referência de cada eletrodo no desenho (viewBox 300 x 420) */
const MANI_POS=[[100,100],[200,100],[136,152],[100,238],[200,238]];

/* ---------- anatomia do desenho ---------- */
const MANI_BODY={
 m:{torso:[[126,0],[126,38],[96,56],[62,66],[44,84],[40,108],[52,132],[70,150],[76,200],[82,245],[84,280],[78,330],[76,420],[224,420],[222,330],[216,280],[218,245],[224,200],[230,150],[248,132],[260,108],[256,84],[238,66],[204,56],[174,38],[174,0]],
    armR:[[42,96],[30,130],[24,175],[24,215],[28,262],[58,262],[62,220],[66,185],[70,152],[52,132]],
    clav:[[140,72,112,80,80,66],[160,72,188,80,220,66]],breast:null},
 f:{torso:[[130,0],[130,40],[104,56],[76,64],[58,80],[54,104],[62,128],[74,146],[80,190],[90,230],[94,262],[84,300],[72,340],[70,420],[230,420],[228,340],[216,300],[206,262],[210,230],[220,190],[226,146],[238,128],[246,104],[242,80],[224,64],[196,56],[170,40],[170,0]],
    armR:[[56,94],[44,126],[38,170],[38,212],[42,262],[70,262],[72,220],[74,184],[76,150],[62,128]],
    clav:[[141,72,114,79,88,66],[159,72,186,79,212,66]],breast:[[103,166,31,27],[197,166,31,27]]}
};
const mirror=pts=>pts.map(([x,y])=>[300-x,y]);
function inPoly(x,y,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if(((yi>y)!==(yj>y))&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c}
function qDist(x,y,[x1,y1,cx,cy,x2,y2]){let m=1e9;for(let t=0;t<=1;t+=.05){const a=(1-t)*(1-t),b=2*(1-t)*t,c=t*t;m=Math.min(m,Math.hypot(a*x1+b*cx+c*x2-x,a*y1+b*cy+c*y2-y))}return m}
function segDist(x,y,P){let m=1e9;for(let i=0;i<P.length-1;i++){const [x1,y1]=P[i],[x2,y2]=P[i+1],dx=x2-x1,dy=y2-y1,t=Math.max(0,Math.min(1,((x-x1)*dx+(y-y1)*dy)/(dx*dx+dy*dy)));m=Math.min(m,Math.hypot(x1+t*dx-x,y1+t*dy-y))}return m}

/* ---------- dispositivos e lesões (dificuldade) ---------- */
const OBS_NOME={cur:'curativo',qm:'queimadura',dr:'dreno de tórax',mp:'marca-passo'};
const OBS_VAR={
 cur:[{x:76,y:84,w:48,h:34},{x:176,y:84,w:48,h:34},{x:76,y:220,w:48,h:36},{x:176,y:220,w:48,h:36},{x:140,y:84,w:20,h:112,st:1}],
 qm:[{x:200,y:102,rx:32,ry:24},{x:100,y:102,rx:32,ry:24},{x:200,y:240,rx:32,ry:26},{x:100,y:240,rx:32,ry:26}],
 dr:[{x:74,y:196,s:-1},{x:226,y:196,s:1}],
 mp:[{x:196,y:96},{x:104,y:96}]
};
const drTube=o=>[[o.x,o.y],[o.x+o.s*30,o.y+40],[o.x+o.s*62,o.y+90],[o.x+o.s*70,o.y+150]];
function obsHit(k,o,x,y){
  const r=11;
  if(k==='cur')return x>o.x-r&&x<o.x+o.w+r&&y>o.y-r&&y<o.y+o.h+r;
  if(k==='qm')return ((x-o.x)/(o.rx+r))**2+((y-o.y)/(o.ry+r))**2<=1;
  if(k==='dr')return Math.hypot(x-o.x,y-o.y)<16+r||segDist(x,y,drTube(o))<6+r;
  if(k==='mp')return x>o.x-20-r&&x<o.x+20+r&&y>o.y-20-r&&y<o.y+16+r;
  return false;
}
function obsAt(x,y){for(const k in MANI.obs){if(obsHit(k,MANI.obs[k],x,y))return k}return ''}
function obsSvg(){
  let s='';const O=MANI.obs;
  if(O.qm){const o=O.qm;let d='';for(let a=0;a<360;a+=15){const rr=1+0.12*Math.sin(a*0.11)+0.07*Math.cos(a*0.23);const t=a*Math.PI/180;d+=(a?'L':'M')+(o.x+o.rx*rr*Math.cos(t)).toFixed(1)+' '+(o.y+o.ry*rr*Math.sin(t)).toFixed(1)}
    s+=`<g><path d="${d}Z" fill="#d0565a" fill-opacity=".55" stroke="#a83338" stroke-width="1.5"/><path d="${d}Z" fill="url(#qmTex)"/><ellipse cx="${o.x-7}" cy="${o.y-3}" rx="${o.rx*0.42}" ry="${o.ry*0.36}" fill="#f4d9cc" opacity=".85"/><ellipse cx="${o.x+10}" cy="${o.y+7}" rx="6" ry="4" fill="#fff4ee" stroke="#e0b8a8" opacity=".9"/></g>`}
  if(O.cur){const o=O.cur;s+=`<g><rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" rx="4" fill="#fbfbf8" stroke="#cfc8bc" stroke-width="1.5"/><rect x="${o.x+6}" y="${o.y+6}" width="${o.w-12}" height="${o.h-12}" rx="3" fill="#f1ece3" stroke="#e2dacd" stroke-dasharray="2 2"/>${o.st?`<path d="M${o.x+o.w/2} ${o.y+10}V${o.y+o.h-10}" stroke="#d9a0a0" stroke-width="2" stroke-dasharray="3 3"/>`:''}</g>`}
  if(O.mp){const o=O.mp;s+=`<g><rect x="${o.x-18}" y="${o.y-12}" width="36" height="26" rx="12" fill="#e9b796" stroke="#c88f6c" stroke-width="1.5"/><path d="M${o.x-20} ${o.y-15}Q${o.x} ${o.y-20} ${o.x+20} ${o.y-15}" stroke="#b5675a" stroke-width="2" fill="none"/>${[-14,-7,0,7,14].map(dx=>`<path d="M${o.x+dx} ${o.y-20}v6" stroke="#b5675a" stroke-width="1.2"/>`).join('')}</g>`}
  if(O.dr){const o=O.dr,d='M'+drTube(o).map(p=>p.join(' ')).join(' L');s+=`<g><path d="${d}" stroke="#7d93a4" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#d6e2ea" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${o.x}" cy="${o.y}" r="15" fill="#fbfbf8" stroke="#cfc8bc" stroke-width="1.5"/><circle cx="${o.x}" cy="${o.y}" r="5" fill="#7d93a4"/></g>`}
  return s;
}
function maniSortObs(keys){
  MANI.obs={};const used=[];
  const spot=v=>v.x==null||v.st?'':`${v.x>150?'e':'d'}${v.y>160?'b':'c'}`;
  keys.forEach(k=>{const vs=OBS_VAR[k].filter(v=>k==='dr'||!used.includes(spot(v)));const v=vs[Math.floor(Math.random()*vs.length)]||OBS_VAR[k][0];MANI.obs[k]=v;used.push(spot(v))});
}

/* ---------- regras de correção ---------- */
function maniOsso(x,y){
  const B=MANI_BODY[MANI.sex];
  if(x>142&&x<158&&y>74&&y<192)return 'esterno';
  if(B.clav.some(c=>qDist(x,y,c)<10))return 'clavícula';
  return '';
}
function maniOnBody(x,y){const B=MANI_BODY[MANI.sex];if(inPoly(x,y,B.torso))return 'tronco';if(inPoly(x,y,B.armR)||inPoly(x,y,mirror(B.armR)))return 'braço';return ''}
function maniMama(x,y){const B=MANI_BODY[MANI.sex];return !!B.breast&&B.breast.some(([cx,cy,rx,ry])=>((x-cx)/(rx-2))**2+((y-cy)/(ry-2))**2<=1)}
/* avalia um eletrodo: [ok|quase|erro, mensagem] */
function maniAval(i,x,y){
  const nm=MANI_NOME[MANI.std][i];
  const onde=maniOnBody(x,y);
  if(!onde)return ['erro',`O ${nm} ficou fora do corpo do paciente.`];
  const ob=obsAt(x,y);
  if(ob)return ['erro',`O ${nm} ficou em cima do ${OBS_NOME[ob]}. Nunca cole eletrodo sobre ${ob==='qm'?'lesão de pele':ob==='mp'?'o gerador do marca-passo':ob==='dr'?'o dreno ou o curativo dele':'curativo'}: mova para a pele íntegra ao lado, mantendo o coração enquadrado.`];
  const osso=maniOsso(x,y);
  const [rx,ry]=MANI_POS[i],adapt=obsAt(rx,ry);
  const bom=m=>['ok',adapt?`${nm}: boa adaptação! Desviou do ${OBS_NOME[adapt]} e manteve o coração enquadrado.`:m];
  if(i===2){
    if(osso)return ['erro',`O ${nm} ficou em cima do ${osso}. Para monitorizar, use em geral a posição de V1: 4º espaço intercostal, logo à direita do esterno.`];
    if(x>124&&x<=143&&y>136&&y<170)return bom(`${nm} na posição de V1 (4º espaço intercostal, à direita do esterno).`);
    if(x>=157&&x<232&&y>128&&y<212&&onde==='tronco')return ['quase',`${nm} em outra posição do peito (V2 a V6). Funciona, mas o mais usado para monitorizar é V1: 4º espaço intercostal, à direita do esterno.`];
    return ['erro',`O ${nm} (eletrodo do peito) não ficou no lugar certo. Para monitorizar, use em geral V1: 4º espaço intercostal, logo à direita do esterno.`];
  }
  if(osso)return ['erro',`O ${nm} ficou em cima do osso (${osso}). Evite ossos: o traçado fica com interferência.`];
  const querDir=i===0||i===3,querCima=i<2;
  const lado=querDir?'DIREITO':'ESQUERDO',tela=querDir?'à sua esquerda na tela':'à sua direita na tela';
  if(querDir?x>=142:x<=158)return ['erro',`Lado errado: o ${nm} vai no lado ${lado} do paciente (${tela}). Lembre: a direita do paciente fica do lado oposto ao seu.`];
  if(maniMama(x,y))return ['erro',`O ${nm} ficou em cima da mama. O tecido da mama atrapalha o sinal: coloque ${querCima?'acima dela, logo abaixo da clavícula':'abaixo dela'}.`];
  if(querCima&&y>=130)return ['erro',`O ${nm} ficou baixo demais: ele vai acima do coração, logo abaixo da clavícula.`];
  if(!querCima&&y<=206)return ['erro',`O ${nm} ficou alto demais: ele vai abaixo do coração, na parte de baixo do tórax (perto da última costela).`];
  if(onde==='braço')return ['quase',`O ${nm} ficou no braço. Funciona, mas na monitorização contínua preferimos o tronco, porque o movimento do braço gera interferência.`];
  return bom(`${nm} no lugar certo.`);
}
/* resposta: posição de referência ou a mais próxima livre (quando há dispositivo no lugar) */
function maniSpot(i){
  const [x0,y0]=MANI_POS[i];
  for(let r=0;r<=80;r+=6)for(let a=0;a<360;a+=20){const x=Math.round(x0+r*Math.cos(a*Math.PI/180)),y=Math.round(y0+r*Math.sin(a*Math.PI/180));if(maniAval(i,x,y)[0]==='ok')return [x,y];if(!r)break}
  return [x0,y0];
}

/* resposta completa: se um eletrodo do par precisou mudar de altura, o par acompanha (paralelos) */
function maniSpots(){
  const S=[0,1,2,3,4].map(maniSpot);
  [[0,1],[3,4]].forEach(([a,b])=>{if(S[a][1]===S[b][1])return;
    for(const y of [S[a][1],S[b][1]]){const A=[S[a][0],y],B=[S[b][0],y];
      if(maniAval(a,...A)[0]==='ok'&&maniAval(b,...B)[0]==='ok'){S[a]=A;S[b]=B;break}}});
  return S;
}
/* ---------- desenho ---------- */
function maniBodySvg(){
  const f=MANI.sex==='f',B=MANI_BODY[MANI.sex];
  const smooth=pts=>{let d=`M${pts[0][0]} ${pts[0][1]}`;for(let i=1;i<pts.length;i++){const [x0,y0]=pts[i-1],[x1,y1]=pts[i];d+=` Q${x0} ${y0} ${(x0+x1)/2} ${(y0+y1)/2}`}return d+` L${pts[pts.length-1].join(' ')} Z`};
  let s=`<defs>
<linearGradient id="mSk" x1="0" x2="1"><stop offset="0" stop-color="#e2a985"/><stop offset=".22" stop-color="#f1c7a6"/><stop offset=".5" stop-color="#f6d4b8"/><stop offset=".78" stop-color="#f1c7a6"/><stop offset="1" stop-color="#e2a985"/></linearGradient>
<linearGradient id="mArm" x1="0" x2="1"><stop offset="0" stop-color="#e0a682"/><stop offset=".6" stop-color="#f0c5a3"/><stop offset="1" stop-color="#e3ab87"/></linearGradient>
<radialGradient id="mBr" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#f9dcc4"/><stop offset=".7" stop-color="#f1c6a4"/><stop offset="1" stop-color="#e3ae8a"/></radialGradient>
<radialGradient id="mHi" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fbe3cf" stop-opacity=".9"/><stop offset="1" stop-color="#fbe3cf" stop-opacity="0"/></radialGradient>
<pattern id="qmTex" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#7e2125" opacity=".35"/><circle cx="6" cy="5" r="1" fill="#f6c9b8" opacity=".6"/></pattern>
</defs>
<path d="${smooth(B.armR)}" fill="url(#mArm)" stroke="#c98e6a" stroke-width="1.6"/><path d="${smooth(mirror(B.armR))}" fill="url(#mArm)" stroke="#c98e6a" stroke-width="1.6"/>
<path d="${smooth(B.torso)}" fill="url(#mSk)" stroke="#c98e6a" stroke-width="2"/>
<path d="M${f?132:128} 0 L${f?132:128} 30 Q150 44 ${f?168:172} 30 L${f?168:172} 0 Z" fill="#e5b08d" opacity=".75"/>`;
  /* clavículas e incisura do esterno */
  s+=B.clav.map(([x1,y1,cx,cy,x2,y2])=>`<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" stroke="#d1987a" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M${x1} ${y1-4} Q${cx} ${cy-5} ${x2} ${y2-5}" stroke="#fbe1cb" stroke-width="2" fill="none" stroke-linecap="round" opacity=".9"/>`).join('')
    +`<path d="M140 72 Q150 80 160 72" stroke="#d1987a" stroke-width="2" fill="none"/>`;
  /* ombros (brilho) */
  s+=`<ellipse cx="${f?78:66}" cy="96" rx="${f?22:26}" ry="22" fill="url(#mHi)"/><ellipse cx="${f?222:234}" cy="96" rx="${f?22:26}" ry="22" fill="url(#mHi)"/>`;
  if(!f){
    s+=`<path d="M80 150 C92 186 128 194 148 176" stroke="#cf9573" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M220 150 C208 186 172 194 152 176" stroke="#cf9573" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<ellipse cx="112" cy="146" rx="22" ry="16" fill="url(#mHi)"/><ellipse cx="188" cy="146" rx="22" ry="16" fill="url(#mHi)"/>
<circle cx="108" cy="166" r="4.2" fill="#c98a6a"/><circle cx="192" cy="166" r="4.2" fill="#c98a6a"/>
<path d="M150 180 L150 290" stroke="#dcaa88" stroke-width="1.6"/>
<path d="M124 216 Q137 224 148 218 M176 216 Q163 224 152 218 M126 248 Q138 254 148 250 M174 248 Q162 254 152 250" stroke="#dcaa88" stroke-width="1.5" fill="none" stroke-linecap="round"/>
<ellipse cx="125" cy="238" rx="16" ry="22" fill="url(#mHi)"/><ellipse cx="175" cy="238" rx="16" ry="22" fill="url(#mHi)"/>`;
  }else{
    s+=B.breast.map(([cx,cy,rx,ry])=>`<ellipse cx="${cx}" cy="${cy+5}" rx="${rx+1}" ry="${ry}" fill="#d39c79" opacity=".45"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#mBr)"/><path d="M${cx-rx+3} ${cy+8} Q${cx} ${cy+ry+6} ${cx+rx-3} ${cy+8}" stroke="#cf9573" stroke-width="2" fill="none" stroke-linecap="round"/>`).join('')
      +`<path d="M150 200 L150 290" stroke="#e1b293" stroke-width="1.3"/><ellipse cx="150" cy="250" rx="30" ry="40" fill="url(#mHi)"/>`;
  }
  s+=`<path d="M${f?98:96} 212 Q122 200 150 190 Q178 200 ${f?202:204} 212" stroke="#dcaa88" stroke-width="1.6" fill="none" opacity=".8"/>
<ellipse cx="150" cy="300" rx="4" ry="6" fill="#c98a6a"/><path d="M146 296 Q150 293 154 296" stroke="#b9775a" stroke-width="1.2" fill="none"/>
<path d="M${f?100:104} 345 Q128 382 146 404 M${f?200:196} 345 Q172 382 154 404" stroke="#d9a283" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  return s;
}
function maniSvg(){
  const roles=maniRoles();
  let ghost='';
  const SP=maniSpots();
  if(MANI.show)ghost=roles.map(i=>{const t=maniEl(i)[0],[x,y]=SP[i];return `<g opacity=".75"><circle cx="${x}" cy="${y}" r="15" fill="#fff" fill-opacity=".5" stroke="#2f7fd6" stroke-width="2.4" stroke-dasharray="4 3"/><text x="${x}" y="${y+4}" font-size="10" font-weight="700" text-anchor="middle" fill="#1f5fae">${t}</text></g>`}).join('');
  const el=roles.filter(i=>MANI.placed[i]).map(i=>{const [t,fc,c]=maniEl(i),[x,y]=MANI.placed[i];
    const st=MANI.checked?maniAval(i,x,y)[0]:'';const ring=st==='ok'?'#1f9d55':st==='quase'?'#d98b00':'#d62b2b';
    return `<g class="mani-pl" data-i="${i}" style="cursor:grab">${st?`<circle cx="${x}" cy="${y}" r="20" fill="#fff" fill-opacity=".6" stroke="${ring}" stroke-width="3.5"/>`:''}<circle cx="${x}" cy="${y}" r="15" fill="${fc}" stroke="#1d2b36" stroke-width="1.6"/><text x="${x}" y="${y+4}" font-size="${t.length>1?10:12}" font-weight="800" text-anchor="middle" fill="${c}" pointer-events="none">${t}</text></g>`}).join('');
  return `<svg id="mani-svg" class="mani-svg" viewBox="0 0 300 420" role="img" aria-label="Corpo do paciente para posicionar os eletrodos">
<rect width="300" height="420" fill="#eef3f7"/>
${maniBodySvg()}
<path d="M152 124 C172 108 206 122 196 160 C190 178 176 190 164 204 C146 192 130 174 132 152 C133 138 142 126 152 124 Z" fill="#e5606d" fill-opacity=".13" stroke="#d05a66" stroke-width="1.3" stroke-dasharray="4 3"/>
<text x="166" y="166" font-size="9" fill="#b84955" text-anchor="middle" opacity=".85">coração</text>
${obsSvg()}${ghost}${el}
<text x="8" y="414" font-size="10" fill="#5b6b78">◀ direita do paciente</text><text x="292" y="414" font-size="10" fill="#5b6b78" text-anchor="end">esquerda ▶</text>
</svg>`;
}

function maniMonitor(){
  const roles=maniRoles(),falta=roles.filter(i=>!MANI.placed[i]).map(i=>MANI_NOME[MANI.std][i]);
  let tr,msg,cls='';
  if(falta.length){tr=`<div class="mon-flat"></div>`;msg=`ELETRODO DESCONECTADO: ${falta.join(', ')}`;cls='alarm'}
  else if(!MANI.checked){tr=`<div class="mon-flat"></div>`;msg='Todos os eletrodos conectados. Toque em <b>Conferir</b>.'}
  else{const ok=roles.every(i=>maniAval(i,...MANI.placed[i])[0]!=='erro');
    tr=ecgSvg(ok?'sinus':'inv',true);msg=ok?'DII · Ritmo sinusal · FC 75 bpm':'Traçado não confiável: confira a posição dos eletrodos';cls=ok?'good':'alarm'}
  return `<div class="mon-scr"><div class="mon-top"><span>MONITOR</span><span>${MANI.std==='aha'?'Padrão AHA':'Padrão IEC'} · ${MANI.n} vias</span></div>${tr}<p class="mon-msg ${cls}">${msg}</p></div>`;
}
function maniTray(){
  return `<div class="mani-tray" id="mani-tray">${maniRoles().map(i=>{const [t,f,c]=maniEl(i);const used=!!MANI.placed[i];
    return `<button class="mani-el${MANI.sel===i?' sel':''}${used?' used':''}" data-i="${i}" aria-label="Eletrodo ${t}, ${MANI_COR[MANI.std][i]}"><span class="dot" style="background:${f};color:${c}">${t}</span><small>${MANI_COR[MANI.std][i]}</small></button>`}).join('')}</div>`;
}
function maniResult(){
  if(!MANI.checked)return '';
  const roles=maniRoles();let n=0;
  const rows=roles.map(i=>{const [st,m]=maniAval(i,...MANI.placed[i]);if(st!=='erro')n++;
    return `<li class="${st}"><span class="ico">${st==='ok'?'✓':st==='quase'?'!':'✗'}</span><span>${m}</span></li>`}).join('');
  const tips=[],P=MANI.placed;
  if(P[0]&&P[1]&&Math.abs(P[0][1]-P[1][1])>22)tips.push('Os dois eletrodos de cima ficaram em alturas diferentes. Tente deixá-los <b>paralelos</b>: fica mais organizado e o traçado melhor.');
  if(MANI.n===5&&P[3]&&P[4]&&Math.abs(P[3][1]-P[4][1])>22)tips.push('Os dois eletrodos de baixo ficaram em alturas diferentes. Tente deixá-los <b>paralelos</b>.');
  const all=n===roles.length,nob=Object.keys(MANI.obs).length;
  return `<div class="mani-res ${all?'ok':''}"><p class="mani-score">${all?'Muito bem! ':''}${n} de ${roles.length} eletrodos corretos</p><ul>${rows}</ul>${tips.map(t=>`<p class="mani-tip">💡 ${t}</p>`).join('')}
  ${all?`<p class="mani-tip">${nob?'Tente sortear outro paciente.':'Agora tente com dificuldade: escolha curativo, queimadura, dreno ou marca-passo, ou toque em <b>Sortear paciente</b>.'}</p>`:''}</div>`;
}

function renderMani(){
  const box=$('#mani');if(!box)return;
  const chip=(k,on,l)=>`<button class="chip" data-k="${k}" aria-pressed="${on}">${l}</button>`;
  const nob=Object.keys(MANI.obs).length;
  box.innerHTML=`<div class="panel mani-cfg">
<div class="mani-row"><div><p class="fld-label">Padrão dos cabos</p><div class="opt-group" id="mani-std">${chip('aha',MANI.std==='aha','Americano (AHA)')}${chip('iec',MANI.std==='iec','Europeu (IEC)')}</div></div>
<div><p class="fld-label">Número de vias</p><div class="opt-group" id="mani-n">${chip('3',MANI.n===3,'3 vias')}${chip('5',MANI.n===5,'5 vias')}</div></div>
<div><p class="fld-label">Paciente</p><div class="opt-group" id="mani-sex">${chip('m',MANI.sex==='m','Masculino')}${chip('f',MANI.sex==='f','Feminino')}</div></div></div>
<p class="fld-label">Dificuldade: o paciente tem…</p><div class="opt-group" id="mani-obs">${Object.keys(OBS_NOME).map(k=>chip(k,!!MANI.obs[k],OBS_NOME[k][0].toUpperCase()+OBS_NOME[k].slice(1))).join('')}<button class="chip mani-sort" id="mani-sort">🎲 Sortear paciente</button></div></div>
<p class="mani-how"><b>Como jogar:</b> arraste cada eletrodo até o corpo do paciente (ou toque no eletrodo e depois no local). Para mudar, arraste de novo. Quando terminar, toque em <b>Conferir</b>.${nob?' <b>Atenção:</b> não cole sobre curativo, lesão, dreno ou marca-passo.':''}</p>
<div class="mani-grid"><div class="mani-mon">${maniMonitor()}</div><div class="mani-left">${maniSvg()}</div>${maniTray()}
<div class="mani-btns"><button class="btn" id="mani-ok"${maniRoles().every(i=>MANI.placed[i])?'':' disabled'}>Conferir</button><button class="btn ghost" id="mani-ans">${MANI.show?'Esconder resposta':'Ver resposta'}</button><button class="btn ghost" id="mani-reset">Recomeçar</button></div>
<div class="mani-out">${maniResult()}</div></div>
<p class="note">Treino ilustrativo com desenhos do EnfBase: as cores seguem os padrões AHA e IEC, mas podem variar entre marcas. Na prática, confira sempre a letra escrita no cabo. Veja a explicação completa em <button class="link" data-go="pcr">PCR › Monitorização cardíaca</button>.</p>`;
  $('#mani-std').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;MANI.std=b.dataset.k;maniClear()};
  $('#mani-n').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;MANI.n=+b.dataset.k;maniClear()};
  $('#mani-sex').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;MANI.sex=b.dataset.k;maniClear()};
  $('#mani-obs').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;
    if(b.id==='mani-sort'){MANI.sex=Math.random()<.5?'m':'f';maniSortObs(Object.keys(OBS_NOME).sort(()=>Math.random()-.5).slice(0,1+Math.floor(Math.random()*3)))}
    else{const ks=Object.keys(MANI.obs),k=b.dataset.k;maniSortObs(ks.includes(k)?ks.filter(x=>x!==k):ks.concat(k))}
    maniClear()};
  $('#mani-ok').onclick=()=>{MANI.checked=true;MANI.sel=null;renderMani();const r=document.querySelector('.mani-res');if(r&&innerWidth<760)r.scrollIntoView({behavior:'smooth',block:'nearest'})};
  $('#mani-ans').onclick=()=>{MANI.show=!MANI.show;renderMani()};
  $('#mani-reset').onclick=()=>maniClear();
  maniBind();
}
function maniClear(){MANI.placed={};MANI.sel=null;MANI.checked=false;MANI.show=false;renderMani()}

/* arrastar (mouse e toque) ou tocar para selecionar e depois tocar no corpo */
function maniBind(){
  const svg=$('#mani-svg');
  const toSvg=(cx,cy)=>{const r=svg.getBoundingClientRect();if(cx<r.left||cx>r.right||cy<r.top||cy>r.bottom)return null;
    const pt=svg.createSVGPoint();pt.x=cx;pt.y=cy;const p=pt.matrixTransform(svg.getScreenCTM().inverse());return [Math.round(p.x),Math.round(p.y)]};
  const place=(i,p)=>{if(p){MANI.placed[i]=p}else delete MANI.placed[i];MANI.checked=false;MANI.sel=null;renderMani()};
  const start=(e,i)=>{
    e.preventDefault();const x0=e.clientX,y0=e.clientY;let moved=false,ghost=null;
    const [t,f,c]=maniEl(i);
    const mv=ev=>{if(!moved&&Math.hypot(ev.clientX-x0,ev.clientY-y0)<6)return;
      if(!moved){moved=true;ghost=document.createElement('div');ghost.className='mani-ghost';ghost.style.background=f;ghost.style.color=c;ghost.textContent=t;document.body.appendChild(ghost)}
      ghost.style.left=ev.clientX+'px';ghost.style.top=ev.clientY+'px'};
    const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
      if(ghost)ghost.remove();
      if(moved){const p=toSvg(ev.clientX,ev.clientY);if(p||MANI.placed[i])place(i,p)}
      else{MANI.sel=MANI.sel===i?null:i;renderMani()}};
    addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);
  };
  document.querySelectorAll('.mani-el').forEach(b=>b.addEventListener('pointerdown',e=>start(e,+b.dataset.i)));
  svg.querySelectorAll('.mani-pl').forEach(g=>g.addEventListener('pointerdown',e=>{e.stopPropagation();start(e,+g.dataset.i)}));
  svg.addEventListener('pointerup',e=>{if(MANI.sel==null||e.target.closest('.mani-pl'))return;place(MANI.sel,toSvg(e.clientX,e.clientY))});
}
