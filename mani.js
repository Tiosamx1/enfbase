/* Quiz interativo: montar a monitorização cardíaca no corpo do paciente.
   Imagens do tórax: acervo do autor (img/mani). Curativo, queimadura, dreno, marca-passo e regras: EnfBase.
   Usa ELETRO (cores) e ecgSvg de pcr.js. */
const MANI={std:'aha',n:5,sex:'m',obs:{},placed:{},sel:null,checked:false,show:false};
/* papéis: 0 sup. direito, 1 sup. esquerdo, 2 peito, 3 inf. direito, 4 inf. esquerdo */
const MANI_NOME={aha:['RA','LA','V','RL','LL'],iec:['R','L','C','N','F']};
const MANI_COR={aha:['branco','preto','marrom','verde','vermelho'],iec:['vermelho','amarelo','branco','preto','verde']};
const maniRoles=()=>MANI.n===3?[0,1,4]:[0,1,2,3,4];
const maniEl=i=>ELETRO[MANI.std][i];

/* ---------- pontos de referência de cada imagem (coordenadas em pixels da imagem) ---------- */
const MANI_BODY={"m":{"img":"masc.jpg","w":778,"h":936,"K":2.8,"mx":389,"pos":[[255,188],[523,188],[362,345],[262,520],[516,520]],"clav":[[372,134,280,117,165,90],[406,134,498,117,613,90]],"stern":[372,406,135,368],"upMax":228,"lowMin":405,"v1":[332,372,318,374],"prec":[406,620,292,440],"heart":[455,365,2.7,2.3],"torsoL":[[322,10],[322,45],[280,70],[184,95],[150,112],[145,170],[150,260],[160,330],[170,395],[190,485],[200,575],[199,616],[207,728],[183,936]],"armL":[[184,95],[150,112],[145,170],[150,260],[160,330],[168,395],[156,560],[147,616],[147,691],[22,691],[22,616],[35,520],[45,400],[55,250],[65,170],[100,125]],"breast":null,"dr":[176,430]},"f":{"img":"fem.jpg","w":778,"h":936,"K":2.8,"mx":389,"pos":[[262,192],[516,192],[364,400],[252,592],[526,592]],"clav":[[356,130,290,110,200,116],[422,130,488,110,578,116]],"stern":[372,406,140,520],"upMax":300,"lowMin":520,"v1":[334,372,372,432],"prec":[406,620,380,580],"heart":[450,430,2.6,2.3],"torsoL":[[338,10],[336,60],[326,74],[270,108],[230,116],[190,124],[176,200],[180,330],[180,450],[188,530],[210,600],[212,640],[200,720],[166,840],[154,936]],"armL":[[230,116],[150,128],[104,148],[94,214],[80,362],[66,524],[60,668],[66,692],[150,692],[156,620],[162,480],[170,400],[178,336],[200,240],[222,150]],"breast":[[298,455,92,88],[480,455,92,88]],"dr":[198,500]}};
Object.values(MANI_BODY).forEach(B=>{const mr=P=>P.map(([x,y])=>[B.w-x,y]);B.torso=B.torsoL.concat(mr(B.torsoL).reverse());B.arms=[B.armL,mr(B.armL)]});
const MB=()=>MANI_BODY[MANI.sex];
function inPoly(x,y,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if(((yi>y)!==(yj>y))&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c}
function qDist(x,y,[x1,y1,cx,cy,x2,y2]){let m=1e9;for(let t=0;t<=1;t+=.05){const a=(1-t)*(1-t),b=2*(1-t)*t,c=t*t;m=Math.min(m,Math.hypot(a*x1+b*cx+c*x2-x,a*y1+b*cy+c*y2-y))}return m}
function segDist(x,y,P){let m=1e9;for(let i=0;i<P.length-1;i++){const [x1,y1]=P[i],[x2,y2]=P[i+1],dx=x2-x1,dy=y2-y1,t=Math.max(0,Math.min(1,((x-x1)*dx+(y-y1)*dy)/(dx*dx+dy*dy)));m=Math.min(m,Math.hypot(x1+t*dx-x,y1+t*dy-y))}return m}

/* ---------- dispositivos e lesões (dificuldade): guardamos a variante sorteada ---------- */
const OBS_NOME={cur:'curativo',qm:'queimadura',dr:'dreno de tórax',mp:'marca-passo'};
const OBS_N={cur:5,qm:4,dr:2,mp:2};
const OBS_SPOT=[0,1,3,4];
function obsGeo(k,v){
  const B=MB(),K=B.K;
  if(k==='cur'){if(v===4){const [a,b,c,d]=B.stern;return {x:B.mx-10*K,y:c+6*K,w:20*K,h:d-c,st:1}}const [x,y]=B.pos[OBS_SPOT[v]];return {x:x-24*K,y:y-17*K,w:48*K,h:34*K}}
  if(k==='qm'){const [x,y]=B.pos[OBS_SPOT[v]];return {x,y,rx:32*K,ry:24*K}}
  if(k==='mp'){const [x,y]=B.pos[v?0:1];return {x:x+(v?6:-6)*K,y:y-6*K}}
  if(k==='dr'){const [x,y]=B.dr;return v?{x:B.w-x,y,s:1}:{x,y,s:-1}}
}
const drTube=o=>{const K=MB().K;return [[o.x,o.y],[o.x+o.s*30*K,o.y+40*K],[o.x+o.s*62*K,o.y+90*K],[o.x+o.s*70*K,o.y+150*K]]};
function obsHit(k,o,x,y){
  const r=11*MB().K,K=MB().K;
  if(k==='cur')return x>o.x-r&&x<o.x+o.w+r&&y>o.y-r&&y<o.y+o.h+r;
  if(k==='qm')return ((x-o.x)/(o.rx+r))**2+((y-o.y)/(o.ry+r))**2<=1;
  if(k==='dr')return Math.hypot(x-o.x,y-o.y)<16*K+r||segDist(x,y,drTube(o))<6*K+r;
  if(k==='mp')return x>o.x-20*K-r&&x<o.x+20*K+r&&y>o.y-20*K-r&&y<o.y+16*K+r;
  return false;
}
function obsAt(x,y){for(const k in MANI.obs){if(obsHit(k,obsGeo(k,MANI.obs[k]),x,y))return k}return ''}
function obsSvg(){
  let s='';const O=MANI.obs,K=MB().K;
  if(O.qm!=null){const o=obsGeo('qm',O.qm);let d='';for(let a=0;a<360;a+=15){const rr=1+0.12*Math.sin(a*0.11)+0.07*Math.cos(a*0.23);const t=a*Math.PI/180;d+=(a?'L':'M')+(o.x+o.rx*rr*Math.cos(t)).toFixed(1)+' '+(o.y+o.ry*rr*Math.sin(t)).toFixed(1)}
    s+=`<g><path d="${d}Z" fill="#d0565a" fill-opacity=".6" stroke="#a83338" stroke-width="${1.5*K}"/><path d="${d}Z" fill="url(#qmTex)"/><ellipse cx="${o.x-7*K}" cy="${o.y-3*K}" rx="${o.rx*0.42}" ry="${o.ry*0.36}" fill="#f4d9cc" opacity=".85"/><ellipse cx="${o.x+10*K}" cy="${o.y+7*K}" rx="${6*K}" ry="${4*K}" fill="#fff4ee" stroke="#e0b8a8" opacity=".9"/></g>`}
  if(O.cur!=null){const o=obsGeo('cur',O.cur);s+=`<g><rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" rx="${4*K}" fill="#fbfbf8" stroke="#cfc8bc" stroke-width="${1.5*K}"/><rect x="${o.x+6*K}" y="${o.y+6*K}" width="${o.w-12*K}" height="${o.h-12*K}" rx="${3*K}" fill="#f1ece3" stroke="#e2dacd" stroke-dasharray="${2*K} ${2*K}"/>${o.st?`<path d="M${o.x+o.w/2} ${o.y+10*K}V${o.y+o.h-10*K}" stroke="#d9a0a0" stroke-width="${2*K}" stroke-dasharray="${3*K} ${3*K}"/>`:''}</g>`}
  if(O.mp!=null){const o=obsGeo('mp',O.mp);s+=`<g><rect x="${o.x-18*K}" y="${o.y-12*K}" width="${36*K}" height="${26*K}" rx="${12*K}" fill="#e3ad8b" stroke="#b9805f" stroke-width="${1.5*K}"/><path d="M${o.x-20*K} ${o.y-15*K}Q${o.x} ${o.y-20*K} ${o.x+20*K} ${o.y-15*K}" stroke="#a85a4d" stroke-width="${2*K}" fill="none"/>${[-14,-7,0,7,14].map(dx=>`<path d="M${o.x+dx*K} ${o.y-20*K}v${6*K}" stroke="#a85a4d" stroke-width="${1.2*K}"/>`).join('')}</g>`}
  if(O.dr!=null){const o=obsGeo('dr',O.dr),d='M'+drTube(o).map(p=>p.join(' ')).join(' L');s+=`<g><path d="${d}" stroke="#7d93a4" stroke-width="${7*K}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#d6e2ea" stroke-width="${2.5*K}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${o.x}" cy="${o.y}" r="${15*K}" fill="#fbfbf8" stroke="#cfc8bc" stroke-width="${1.5*K}"/><circle cx="${o.x}" cy="${o.y}" r="${5*K}" fill="#7d93a4"/></g>`}
  return s;
}
function maniSortObs(keys){
  MANI.obs={};const used=[];
  const spot=(k,v)=>k==='cur'&&v<4||k==='qm'?OBS_SPOT[v]:k==='mp'?(v?0:1):-1;
  keys.forEach(k=>{const vs=[...Array(OBS_N[k]).keys()].filter(v=>spot(k,v)<0||!used.includes(spot(k,v)));const v=vs[Math.floor(Math.random()*vs.length)]??0;MANI.obs[k]=v;used.push(spot(k,v))});
}

/* ---------- regras de correção ---------- */
function maniOsso(x,y){const B=MB(),[a,b,c,d]=B.stern;if(x>a&&x<b&&y>c&&y<d)return 'esterno';if(B.clav.some(q=>qDist(x,y,q)<10*B.K))return 'clavícula';return ''}
function maniOnBody(x,y){const B=MB();if(inPoly(x,y,B.torso)&&!B.arms.some(a=>inPoly(x,y,a)))return 'tronco';if(B.arms.some(a=>inPoly(x,y,a)))return 'braço';return ''}
function maniMama(x,y){const B=MB();return !!B.breast&&B.breast.some(([cx,cy,rx,ry])=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1)}
const inBox=(x,y,[a,b,c,d])=>x>=a&&x<=b&&y>=c&&y<=d;
/* avalia um eletrodo: [ok|quase|erro, mensagem] */
function maniAval(i,x,y){
  const B=MB(),nm=MANI_NOME[MANI.std][i];
  const onde=maniOnBody(x,y);
  if(!onde)return ['erro',`O ${nm} ficou fora do corpo do paciente.`];
  const ob=obsAt(x,y);
  if(ob)return ['erro',`O ${nm} ficou em cima do ${OBS_NOME[ob]}. Nunca cole eletrodo sobre ${ob==='qm'?'lesão de pele':ob==='mp'?'o gerador do marca-passo':ob==='dr'?'o dreno ou o curativo dele':'curativo'}: mova para a pele íntegra ao lado, mantendo o coração enquadrado.`];
  const osso=maniOsso(x,y);
  const adapt=obsAt(...B.pos[i]);
  const bom=m=>['ok',adapt?`${nm}: boa adaptação! Desviou do ${OBS_NOME[adapt]} e manteve o coração enquadrado.`:m];
  if(i===2){
    if(osso)return ['erro',`O ${nm} ficou em cima do ${osso}. Para monitorizar, use em geral a posição de V1: 4º espaço intercostal, logo à direita do esterno.`];
    if(inBox(x,y,B.v1))return bom(`${nm} na posição de V1 (4º espaço intercostal, à direita do esterno).`);
    if(inBox(x,y,B.prec)&&onde==='tronco'&&adapt)return ['ok',`${nm}: boa adaptação! O ${OBS_NOME[adapt]} cobre a posição de V1, então outra posição do peito (V2 a V6) é a escolha certa.`];
    if(inBox(x,y,B.prec)&&onde==='tronco')return ['quase',`${nm} em outra posição do peito (V2 a V6). Funciona, mas o mais usado para monitorizar é V1: 4º espaço intercostal, à direita do esterno.`];
    return ['erro',`O ${nm} (eletrodo do peito) não ficou no lugar certo. Para monitorizar, use em geral V1: 4º espaço intercostal, logo à direita do esterno.`];
  }
  if(osso)return ['erro',`O ${nm} ficou em cima do osso (${osso}). Evite ossos: o traçado fica com interferência.`];
  const querDir=i===0||i===3,querCima=i<2;
  const lado=querDir?'DIREITO':'ESQUERDO',tela=querDir?'à sua esquerda na tela':'à sua direita na tela';
  if(querDir?x>=B.stern[0]:x<=B.stern[1])return ['erro',`Lado errado: o ${nm} vai no lado ${lado} do paciente (${tela}). Lembre: a direita do paciente fica do lado oposto ao seu.`];
  if(maniMama(x,y))return ['erro',`O ${nm} ficou em cima da mama. O tecido da mama atrapalha o sinal: coloque ${querCima?'acima dela, logo abaixo da clavícula':'abaixo dela'}.`];
  if(querCima&&y>=B.upMax)return ['erro',`O ${nm} ficou baixo demais: ele vai acima do coração, logo abaixo da clavícula.`];
  if(!querCima&&y<=B.lowMin)return ['erro',`O ${nm} ficou alto demais: ele vai abaixo do coração, na parte de baixo do tórax (perto da última costela).`];
  if(onde==='braço')return ['quase',`O ${nm} ficou no braço. Funciona, mas na monitorização contínua preferimos o tronco, porque o movimento do braço gera interferência.`];
  return bom(`${nm} no lugar certo.`);
}
/* resposta: posição de referência ou a mais próxima livre; o par acompanha para ficar paralelo */
function maniSpot(i){
  const B=MB(),[x0,y0]=B.pos[i],K=B.K;
  for(let r=0;r<=90*K;r+=5*K)for(let a=0;a<360;a+=15){const x=Math.round(x0+r*Math.cos(a*Math.PI/180)),y=Math.round(y0+r*Math.sin(a*Math.PI/180));if(maniAval(i,x,y)[0]==='ok')return [x,y];if(!r)break}
  return [x0,y0];
}
function maniSpots(){
  const S=[0,1,2,3,4].map(maniSpot);
  [[0,1],[3,4]].forEach(([a,b])=>{if(S[a][1]===S[b][1])return;
    for(const y of [S[a][1],S[b][1]]){const A=[S[a][0],y],C=[S[b][0],y];
      if(maniAval(a,...A)[0]==='ok'&&maniAval(b,...C)[0]==='ok'){S[a]=A;S[b]=C;break}}});
  return S;
}

/* ---------- desenho ---------- */
function maniSvg(){
  const B=MB(),K=B.K,roles=maniRoles();
  let ghost='';
  if(MANI.show){const SP=maniSpots();ghost=roles.map(i=>{const t=maniEl(i)[0],[x,y]=SP[i];return `<g opacity=".8"><circle cx="${x}" cy="${y}" r="${15*K}" fill="#fff" fill-opacity=".55" stroke="#2f7fd6" stroke-width="${2.4*K}" stroke-dasharray="${4*K} ${3*K}"/><text x="${x}" y="${y+4*K}" font-size="${10*K}" font-weight="700" text-anchor="middle" fill="#1f5fae">${t}</text></g>`}).join('')}
  const el=roles.filter(i=>MANI.placed[i]).map(i=>{const [t,fc,c]=maniEl(i),[x,y]=MANI.placed[i];
    const st=MANI.checked?maniAval(i,x,y)[0]:'';const ring=st==='ok'?'#1f9d55':st==='quase'?'#d98b00':'#d62b2b';
    return `<g class="mani-pl" data-i="${i}" style="cursor:grab">${st?`<circle cx="${x}" cy="${y}" r="${20*K}" fill="#fff" fill-opacity=".6" stroke="${ring}" stroke-width="${3.5*K}"/>`:''}<circle cx="${x}" cy="${y}" r="${15*K}" fill="${fc}" stroke="#1d2b36" stroke-width="${1.6*K}"/><text x="${x}" y="${y+4*K}" font-size="${(t.length>1?10:12)*K}" font-weight="800" text-anchor="middle" fill="${c}" pointer-events="none">${t}</text></g>`}).join('');
  /* o coração só aparece depois de conferir (ou ao ver a resposta) */
  const [hx,hy,sx,sy]=B.heart;
  const heart=(MANI.checked||MANI.show)?`<g transform="matrix(${sx} 0 0 ${sy} ${hx-166*sx} ${hy-156*sy})"><path d="M152 124 C172 108 206 122 196 160 C190 178 176 190 164 204 C146 192 130 174 132 152 C133 138 142 126 152 124 Z" fill="#e5606d" fill-opacity=".28" stroke="#c0394a" stroke-width="1.6" stroke-dasharray="4 3"/><text x="166" y="220" font-size="11" font-weight="800" fill="#a52d3c" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="3">coração</text></g>`:'';
  return `<svg id="mani-svg" class="mani-svg" viewBox="0 0 ${B.w} ${B.h}" role="img" aria-label="Corpo do paciente para posicionar os eletrodos">
<defs><pattern id="qmTex" width="${8*K}" height="${8*K}" patternUnits="userSpaceOnUse"><circle cx="${2*K}" cy="${2*K}" r="${1.2*K}" fill="#7e2125" opacity=".35"/><circle cx="${6*K}" cy="${5*K}" r="${K}" fill="#f6c9b8" opacity=".6"/></pattern></defs>
<rect width="${B.w}" height="${B.h}" fill="#fff"/><image href="/img/mani/${B.img}" x="0" y="0" width="${B.w}" height="${B.h}"/>
${heart}${obsSvg()}${ghost}${el}
<text x="${8*K}" y="${B.h-6*K}" font-size="${10*K}" fill="#5b6b78" paint-order="stroke" stroke="#fff" stroke-width="${3*K}">◀ direita do paciente</text><text x="${B.w-8*K}" y="${B.h-6*K}" font-size="${10*K}" fill="#5b6b78" text-anchor="end" paint-order="stroke" stroke="#fff" stroke-width="${3*K}">esquerda ▶</text>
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
  const tips=[],P=MANI.placed,K=MB().K;
  if(P[0]&&P[1]&&Math.abs(P[0][1]-P[1][1])>22*K)tips.push('Os dois eletrodos de cima ficaram em alturas diferentes. Tente deixá-los <b>paralelos</b>: fica mais organizado e o traçado melhor.');
  if(MANI.n===5&&P[3]&&P[4]&&Math.abs(P[3][1]-P[4][1])>22*K)tips.push('Os dois eletrodos de baixo ficaram em alturas diferentes. Tente deixá-los <b>paralelos</b>.');
  const all=n===roles.length,nob=Object.keys(MANI.obs).length;
  return `<div class="mani-res ${all?'ok':''}"><p class="mani-score">${all?'Muito bem! ':''}${n} de ${roles.length} eletrodos corretos</p><ul>${rows}</ul><p class="mani-tip">❤️ Agora o <b>coração</b> aparece no desenho: veja se os eletrodos ficaram em volta dele.</p>${tips.map(t=>`<p class="mani-tip">💡 ${t}</p>`).join('')}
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
<p class="fld-label">Dificuldade: o paciente tem…</p><div class="opt-group" id="mani-obs">${Object.keys(OBS_NOME).map(k=>chip(k,MANI.obs[k]!=null,OBS_NOME[k][0].toUpperCase()+OBS_NOME[k].slice(1))).join('')}<button class="chip mani-sort" id="mani-sort">🎲 Sortear paciente</button></div></div>
<p class="mani-how"><b>Como jogar:</b> arraste cada eletrodo até o corpo do paciente (ou toque no eletrodo e depois no local). Para mudar, arraste de novo. Quando terminar, toque em <b>Conferir</b>.${nob?' <b>Atenção:</b> não cole sobre curativo, lesão, dreno ou marca-passo.':''}</p>
<div class="mani-grid"><div class="mani-mon">${maniMonitor()}</div><div class="mani-left">${maniSvg()}</div>${maniTray()}
<div class="mani-btns"><button class="btn" id="mani-ok"${maniRoles().every(i=>MANI.placed[i])?'':' disabled'}>Conferir</button><button class="btn ghost" id="mani-ans">${MANI.show?'Esconder resposta':'Ver resposta'}</button><button class="btn ghost" id="mani-reset">Recomeçar</button></div>
<div class="mani-out">${maniResult()}</div></div>
<p class="note">Treino ilustrativo. Imagens do tórax: acervo do autor. As cores seguem os padrões AHA e IEC, mas podem variar entre marcas: na prática, confira sempre a letra escrita no cabo. Veja a explicação completa em <button class="link" data-go="pcr">PCR › Monitorização cardíaca</button>.</p>`;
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
