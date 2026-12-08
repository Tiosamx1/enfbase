/* Quiz interativo: montar a monitorização cardíaca no tórax do manequim.
   Desenho e regras do EnfBase. Usa ELETRO e ecgSvg de pcr.js. */
const MANI={std:'aha',n:5,placed:{},sel:null,checked:false,show:false};
/* papéis: 0 sup. direito, 1 sup. esquerdo, 2 peito, 3 inf. direito, 4 inf. esquerdo */
const MANI_NOME={aha:['RA','LA','V','RL','LL'],iec:['R','L','C','N','F']};
const MANI_COR={aha:['branco','preto','marrom','verde','vermelho'],iec:['vermelho','amarelo','branco','preto','verde']};
const maniRoles=()=>MANI.n===3?[0,1,4]:[0,1,2,3,4];
const maniEl=i=>ELETRO[MANI.std][i];

function maniOsso(x,y){
  if(x>119&&x<141&&y>60&&y<180)return 'esterno';
  if(y>50&&y<72&&((x>68&&x<128)||(x>132&&x<192)))return 'clavícula';
  return '';
}
function maniFora(x,y){return x<34||x>226||y<44||y>292}
/* avalia um eletrodo: [ok|quase|erro, mensagem] */
function maniAval(i,x,y){
  const nm=MANI_NOME[MANI.std][i];
  if(maniFora(x,y))return ['erro',`O ${nm} ficou fora do tórax.`];
  const osso=maniOsso(x,y);
  const dir=x<122,esq=x>138,cima=y<108,baixo=y>196;
  if(i===2){
    if(osso)return ['erro',`O ${nm} ficou em cima do ${osso}. Para monitorizar, use em geral a posição de V1: 4º espaço intercostal, logo à direita do esterno.`];
    if(x>92&&x<=120&&y>120&&y<166)return ['ok',`${nm} na posição de V1 (4º espaço intercostal, à direita do esterno).`];
    if(x>=140&&x<220&&y>112&&y<206)return ['quase',`${nm} em outra posição do peito (V2 a V6). Funciona, mas o mais usado para monitorizar é V1: 4º espaço intercostal, à direita do esterno.`];
    return ['erro',`O ${nm} (eletrodo do peito) não ficou no peito. Para monitorizar, use em geral V1: 4º espaço intercostal, à direita do esterno.`];
  }
  if(osso)return ['erro',`O ${nm} ficou em cima do osso (${osso}). Evite ossos: o traçado fica com interferência.`];
  const querDir=i===0||i===3,querCima=i<2;
  const lado=querDir?'DIREITO':'ESQUERDO',tela=querDir?'à sua esquerda na tela':'à sua direita na tela';
  if(querDir?!dir:!esq)return ['erro',`Lado errado: o ${nm} vai no lado ${lado} do paciente (${tela}). Lembre: a direita do paciente fica do lado oposto ao seu.`];
  if(querCima&&!cima)return ['erro',`O ${nm} ficou baixo demais: ele vai acima do coração, logo abaixo da clavícula.`];
  if(!querCima&&!baixo)return ['erro',`O ${nm} ficou alto demais: ele vai abaixo do coração, na parte de baixo do tórax (perto da última costela).`];
  return ['ok',`${nm} no lugar certo.`];
}

function maniSvg(){
  const roles=maniRoles();
  let ghost='';
  if(MANI.show)ghost=roles.map(i=>{const [t,,,x,y]=maniEl(i);return `<g opacity=".55"><circle cx="${x}" cy="${y}" r="15" fill="none" stroke="#2f7fd6" stroke-width="2.4" stroke-dasharray="4 3"/><text x="${x}" y="${y+4}" font-size="10" font-weight="700" text-anchor="middle" fill="#2f7fd6">${t}</text></g>`}).join('');
  const el=roles.filter(i=>MANI.placed[i]).map(i=>{const [t,f,c]=maniEl(i),[x,y]=MANI.placed[i];
    const st=MANI.checked?maniAval(i,x,y)[0]:'';const ring=st==='ok'?'#1f9d55':st==='quase'?'#d98b00':st==='erro'?'#d62b2b':'#1d2b36';
    return `<g class="mani-pl" data-i="${i}" style="cursor:grab">${st?`<circle cx="${x}" cy="${y}" r="20" fill="#fff" fill-opacity=".6" stroke="${ring}" stroke-width="3.5"/>`:''}<circle cx="${x}" cy="${y}" r="15" fill="${f}" stroke="#1d2b36" stroke-width="1.6"/><text x="${x}" y="${y+4}" font-size="${t.length>1?10:12}" font-weight="700" text-anchor="middle" fill="${c}" pointer-events="none">${t}</text></g>`}).join('');
  return `<svg id="mani-svg" class="mani-svg" viewBox="0 0 260 300" role="img" aria-label="Tórax do manequim">
<rect width="260" height="300" fill="#eef2f6"/>
<path d="M112 6 L112 30 L62 42 Q30 52 28 86 L40 298 L220 298 L232 86 Q230 52 198 42 L148 30 L148 6" fill="#dfe3e8" stroke="#8d99a6" stroke-width="2.5"/>
<path d="M112 6 L112 30 M148 6 L148 30" stroke="#8d99a6" stroke-width="2.5"/>
<path d="M74 60 Q102 68 124 62 M136 62 Q158 68 186 60" stroke="#a9b3bd" stroke-width="4" fill="none" stroke-linecap="round"/>
<rect x="122" y="64" width="16" height="112" rx="7" fill="#d3d9df" stroke="#a9b3bd"/>
<path d="M60 112 Q95 124 122 116 M138 116 Q165 124 200 112 M58 146 Q95 160 122 150 M138 150 Q165 160 202 146 M60 180 Q95 194 122 184 M138 184 Q165 194 200 180" stroke="#c3cbd3" stroke-width="1.6" fill="none"/>
<path d="M62 212 Q130 252 198 212" stroke="#a9b3bd" stroke-width="2" fill="none"/>
<path d="M150 118 C168 104 202 118 190 156 C184 172 170 184 158 196 C140 186 124 168 126 146 C127 132 138 120 150 118 Z" fill="#e5606d" fill-opacity=".14" stroke="#d05a66" stroke-width="1.4" stroke-dasharray="4 3"/>
<text x="160" y="160" font-size="9" fill="#c0505c" text-anchor="middle" opacity=".8">coração</text>
${ghost}${el}
<text x="10" y="294" font-size="9.5" fill="#5b6b78">◀ direita do paciente</text><text x="250" y="294" font-size="9.5" fill="#5b6b78" text-anchor="end">esquerda ▶</text>
</svg>`;
}

function maniMonitor(){
  const roles=maniRoles(),falta=roles.filter(i=>!MANI.placed[i]).map(i=>MANI_NOME[MANI.std][i]);
  let tr,msg,cls='';
  if(falta.length){tr=`<div class="mon-flat"></div>`;msg=`ELETRODO DESCONECTADO: ${falta.join(', ')}`;cls='alarm'}
  else if(!MANI.checked){tr=`<div class="mon-flat"></div>`;msg='Todos os eletrodos conectados. Toque em <b>Conferir</b>.'}
  else{const res=roles.map(i=>maniAval(i,...MANI.placed[i])[0]);const ok=res.every(r=>r!=='erro');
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
  const tips=[];const P=MANI.placed;
  if(P[0]&&P[1]&&Math.abs(P[0][1]-P[1][1])>22)tips.push('Os dois eletrodos de cima ficaram em alturas diferentes. Tente deixá-los <b>paralelos</b>: fica mais organizado e o traçado melhor.');
  if(P[3]&&P[4]&&Math.abs(P[3][1]-P[4][1])>22)tips.push('Os dois eletrodos de baixo ficaram em alturas diferentes. Tente deixá-los <b>paralelos</b>.');
  const all=n===roles.length;
  return `<div class="mani-res ${all?'ok':''}"><p class="mani-score">${all?'Muito bem! ':''}${n} de ${roles.length} eletrodos corretos</p><ul>${rows}</ul>${tips.map(t=>`<p class="mani-tip">💡 ${t}</p>`).join('')}
  ${all?`<p class="mani-tip">Agora tente o ${MANI.std==='aha'?'padrão europeu (IEC)':'padrão americano (AHA)'} ou a montagem com ${MANI.n===5?3:5} vias.</p>`:''}</div>`;
}

function renderMani(){
  const box=$('#mani');if(!box)return;
  box.innerHTML=`<div class="panel mani-cfg">
<p class="fld-label">Padrão dos cabos</p><div class="opt-group" id="mani-std"><button class="chip" data-k="aha" aria-pressed="${MANI.std==='aha'}">Americano (AHA)</button><button class="chip" data-k="iec" aria-pressed="${MANI.std==='iec'}">Europeu (IEC)</button></div>
<p class="fld-label">Número de vias</p><div class="opt-group" id="mani-n"><button class="chip" data-n="3" aria-pressed="${MANI.n===3}">3 vias</button><button class="chip" data-n="5" aria-pressed="${MANI.n===5}">5 vias</button></div></div>
<p class="mani-how"><b>Como jogar:</b> arraste cada eletrodo até o tórax do manequim (ou toque no eletrodo e depois no local). Para mudar, arraste de novo. Quando terminar, toque em <b>Conferir</b>.</p>
<div class="mani-grid"><div class="mani-mon">${maniMonitor()}</div><div class="mani-left">${maniSvg()}</div>${maniTray()}
<div class="mani-btns"><button class="btn" id="mani-ok"${maniRoles().every(i=>MANI.placed[i])?'':' disabled'}>Conferir</button><button class="btn ghost" id="mani-ans">${MANI.show?'Esconder resposta':'Ver resposta'}</button><button class="btn ghost" id="mani-reset">Recomeçar</button></div>
<div class="mani-out">${maniResult()}</div></div>
<p class="note">Treino ilustrativo: as cores seguem os padrões AHA e IEC, mas podem variar entre marcas. Na prática, confira sempre a letra escrita no cabo. Veja a explicação completa em <button class="link" data-go="pcr">PCR › Monitorização cardíaca</button>.</p>`;
  $('#mani-std').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;MANI.std=b.dataset.k;maniClear()};
  $('#mani-n').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;MANI.n=+b.dataset.n;maniClear()};
  $('#mani-ok').onclick=()=>{MANI.checked=true;MANI.sel=null;renderMani();const r=document.querySelector('.mani-res');if(r&&innerWidth<760)r.scrollIntoView({behavior:'smooth',block:'nearest'})};
  $('#mani-ans').onclick=()=>{MANI.show=!MANI.show;renderMani()};
  $('#mani-reset').onclick=()=>maniClear();
  maniBind();
}
function maniClear(){MANI.placed={};MANI.sel=null;MANI.checked=false;MANI.show=false;renderMani()}

/* arrastar (mouse e toque) ou tocar para selecionar e depois tocar no tórax */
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
