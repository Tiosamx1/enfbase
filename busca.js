/* Busca geral da tela inicial: procura em todo o conteúdo do EnfBase, tolerante a erro de digitação. */
const BUS={idx:null,q:'',more:{},hits:[]};
const BUS_T={med:'Medicamentos',esc:'Escalas clínicas',pcr:'PCR, arritmias e choque',gaso:'Gasometria',fer:'Feridas e curativos',ris:'Classificação de risco',cir:'Instrumental cirúrgico',ins:'Materiais e instrumentos',calc:'Cálculos',comp:'Compatibilidade em Y',quiz:'Quiz',ter:'Termos técnicos'};
const busWords=x=>norm(x).split(/[^a-z0-9]+/).filter(w=>w.length>1&&!SW.has(w));
/* vai até um título (n-ésimo dentro da caixa) */
function busGoTo(find){setTimeout(()=>{const el=find();if(!el)return;const dt=el.closest('details');if(dt)dt.open=true;const box=el.closest('.ritmo,.panel')||el;box.style.scrollMarginTop='14px';box.scrollIntoView({block:'start'});box.classList.add('bus-hl');setTimeout(()=>box.classList.remove('bus-hl'),2200)},80)}
function busBuild(){if(BUS.idx)return BUS.idx;const o=[],add=(t,n,al,d,x,go)=>o.push({t,n,al:al||'',d,x:x||'',go});
  D.forEach(d=>add('med',d.n,[d.a,d.k].filter(Boolean).join(' '),d.u,[d.c,d.ind.join(' '),d.a].join(' '),()=>openDetail(d.id)));
  if(typeof ESC!=='undefined')ESC.forEach(s=>add('esc',s.n,s.ab+' '+(ESC_K[s.id]||''),s.sub,s.items.map(i=>i[0]).join(' '),()=>openEsc(s.id)));
  if(typeof CIR!=='undefined')CIR.forEach(c=>add('cir',c.n,'',c.serve,[c.cls,c.onde,CIR_G[c.g]].join(' '),()=>openCir(c.id)));
  if(typeof INSTR!=='undefined')INSTR.forEach(i=>add('ins',i.n,'',i.u,'',()=>openInstr(i.id)));
  const T=document.createElement('template');
  const heads=(html,sel)=>{T.innerHTML=html.replace(/<\/(p|li|h2|h4|td|th|div)>/g,' $&');return [...T.content.querySelectorAll(sel)].map((h,i)=>{const c=h.cloneNode(true);c.querySelectorAll('.rtag').forEach(r=>r.remove());const box=h.closest('.ritmo,.panel')||h.parentNode;
    return {i,n:c.textContent.trim(),x:(box.textContent||'').replace(h.textContent,'').replace(/\s+/g,' ').trim(),lv:h.tagName}})};
  if(typeof PCR_TOPICS!=='undefined')PCR_TOPICS.forEach(([n,d,html],k)=>{if(!html)return;T.innerHTML=html;const tx=T.content.textContent.replace(/\s+/g,' ');
    const sec=()=>document.querySelectorAll('#pcr-list > .pcr-topic')[k];
    add('pcr',n,'',d,tx,()=>{go('pcr');busGoTo(()=>{const s=sec();s.open=true;return s.querySelector('summary')});setTimeout(()=>sec().scrollIntoView({block:'start'}),120)});
    heads(html,'h4').forEach(h=>add('pcr',h.n,'',h.x.slice(0,160),h.x,()=>{go('pcr');busGoTo(()=>{sec().open=true;return sec().querySelectorAll('h4')[h.i]})}))});
  const page=(t,v,html,box)=>heads(html,'h2,h4').forEach(h=>add(t,h.n,'',h.x.slice(0,160),h.x,()=>{go(v);busGoTo(()=>document.querySelectorAll(box+' h2,'+box+' h4')[h.i])}));
  if(typeof GASO_HTML!=='undefined')page('gaso','gaso',GASO_HTML(),'#gaso-body');
  if(typeof FER_HTML!=='undefined')page('fer','feridas',FER_HTML,'#fer-body');
  if(typeof RISCO_HTML!=='undefined')page('ris','risco',RISCO_HTML(),'#ris-body');
  if(typeof COMPAT_HTML!=='undefined')page('comp','tabela',COMPAT_HTML,'#ytab');
  const calc=(n,al,d,h)=>add('calc',n,al,d,'',()=>{go('calc');busGoTo(()=>[...document.querySelectorAll('#v-calc h2')].find(x=>x.textContent.trim()===h))});
  calc('Cálculo de dose','regra de tres aspirar ml ampola frasco dosagem calculadora','Quantos mL aspirar do frasco ou da ampola.','Cálculo de dose');
  calc('Gotejamento','gotas microgotas soro minuto calculadora','Gotas por minuto, microgotas e mL/h.','Gotejamento');
  calc('Droga vasoativa em BIC','bomba infusao mcg kg min vazao calculadora','Converte a dose em mL/h.','Droga vasoativa em BIC');
  calc('Unidades de peso','converter conversao grama miligrama micrograma mg mcg kg','Tabela e conversor de kg, g, mg, mcg e ng.','Unidades de peso');
  calc('Exercícios de prescrição','benzetacil treino calculo','Treine com prescrições do dia a dia.','Exercícios de prescrição');
  const qz=(n,al,d,f)=>add('quiz',n,al,d,'',()=>{QZ.active=false;f();go('quiz')});
  qz('Simulado','prova cronometro questoes concurso','Questões misturadas, com cronômetro.',()=>{QZ.tab='play';setTimeout(()=>{const e=$('.sim-p');if(e)e.scrollIntoView({block:'start'})},80)});
  qz('Interativo: eletrodos no manequim','monitorizacao eletrodo cardiaca','Arraste os eletrodos para o lugar certo.',()=>{QZ.tab='int';QZ.itab='mani'});
  qz('Interativo: instrumentos','cirurgiao mesa','Pedido do cirurgião, monte a mesa e mais.',()=>{QZ.tab='int';QZ.itab='cir'});
  qz('Interativo: choque','plantao caso clinico','Descubra o tipo de choque e escolha as condutas.',()=>{QZ.tab='int';QZ.itab='choque'});
  qz('Interativo: classificação de risco','triagem manchester start cor','Classifique pacientes pela cor.',()=>{QZ.tab='int';QZ.itab='risco'});
  qz('Interativo: prescrições','benzetacil calculo dose','Quantos frascos e quantos mL aspirar.',()=>{QZ.tab='int';QZ.itab='presc'});
  GL.forEach(g=>add('ter',g.n,'',g.d,'',()=>{GLS.type='';GLS.letter='';$('#gl-q').value=g.n;renderGloss(true);show('termos');window.scrollTo(0,0)}));
  o.forEach(e=>{e.nn=norm(e.n);e.nw=busWords(e.n);e.aw=busWords(e.al);e.tx=' '+norm([e.d,e.x].join(' ')).replace(/[^a-z0-9]+/g,' ')});
  return BUS.idx=o}
function busFind(q){const nq=norm(q).trim(),tk0=nq.split(/[^a-z0-9]+/).filter(t=>t&&!SW.has(t)),tk2=tk0.filter(t=>t.length>1),tk=tk2.length?tk2:tk0;if(nq.length<2||!tk.length)return null;
  const I=busBuild();let r=[];
  I.forEach(e=>{let s=0;
    if(e.nn===nq)s=0;else if(e.nn.startsWith(nq))s=.5;
    else for(const t of tk){const c=e.nw.some(w=>w.startsWith(t))?1:e.aw.some(w=>w.startsWith(t))?1.5:t.length>3&&e.nn.includes(t)?2:e.tx.includes(' '+t)?5:99;s=Math.max(s,c);if(s===99)break}
    if(s<99)r.push({e,s})});
  let fuzzy=false;
  if(!r.some(x=>x.s<5)){const r0=(t,w)=>lev(t,w)/Math.max(t.length,w.length),som=x=>x.replace(/ph/g,'f').replace(/y/g,'i').replace(/z/g,'s').replace(/(.)\1+/g,'$1'),rt=(t,w)=>Math.min(r0(t,w),r0(som(t),som(w))+.04);let f=[];
    I.forEach(e=>{if(e.t==='ter'&&/^-|-(,|$)/.test(e.n))return;const ws=[...e.nw,...e.aw];let s=0;for(const t of tk){const c=ws.some(w=>w.startsWith(t))?0:t.length<4?9:Math.min(9,...ws.filter(w=>w.length>3).map(w=>rt(t,w)));s=Math.max(s,c);if(s>.4)return}f.push({e,s})});
    if(f.length){const m=Math.min(...f.map(x=>x.s));f=f.filter(x=>x.s<=m+.03&&(x.s<=.34||!r.length));if(f.length){r=f;fuzzy=true}}}
  const ord=Object.keys(BUS_T);
  r.sort((a,b)=>a.s-b.s||ord.indexOf(a.e.t)-ord.indexOf(b.e.t)||a.e.n.length-b.e.n.length);
  return {r,fuzzy,tk}}
function busMark(tx,tk){let i=-1,t='';const n=norm(tx);tk.forEach(k=>{if(i<0){const m=n.search(new RegExp('(^|[^a-z0-9])'+k));if(m>=0){i=m;t=k}}});
  const st=i>70?tx.indexOf(' ',i-45)+1:0,cut=tx.slice(st,st+130)+(tx.length>st+130?'…':'');return (st?'…':'')+(t?glMark(cut,t):esc(cut))}
function busRender(){const box=$('#bus-res'),f=busFind(BUS.q),on=!!f;box.hidden=!on;document.querySelectorAll('.bus-hide').forEach(x=>x.hidden=on);if(!on){box.innerHTML='';return}
  BUS.hits=f.r.map(x=>x.e);
  if(!f.r.length){box.innerHTML=`<div class="gl-empty">Nada encontrado para "${esc(BUS.q.trim())}". Tente outro nome ou uma palavra mais curta.</div>`;return}
  const by={};f.r.forEach((x,i)=>(by[x.e.t]=by[x.e.t]||[]).push([x,i]));
  const names=[...new Set(f.r.map(x=>x.e.n))].slice(0,2);
  box.innerHTML=`<p class="es-fm" role="status">${f.fuzzy?`Não achei "${esc(BUS.q.trim())}". Você quis dizer <b>${names.map(esc).join('</b> ou <b>')}</b>?`:`${f.r.length} resultado${f.r.length>1?'s':''}`}</p>`+
   Object.entries(by).sort((a,b)=>{const w=([t,l])=>t==='ter'&&l[0][0].s<5&&!Object.entries(by).some(([u,m])=>u!=='ter'&&m[0][0].s<5)?-1:t==='ter'?1:0;return w(a)-w(b)}).map(([t,l])=>{const lim=BUS.more[t]?200:4;return `<section class="bus-g"><h2>${BUS_T[t]} <span>${l.length}</span></h2>${l.slice(0,lim).map(([x,i])=>`<button type="button" class="bus-it" data-bus="${i}"><b>${f.fuzzy?esc(x.e.n):glMark(x.e.n,f.tk.find(k=>norm(x.e.n).includes(k))||'')}</b><small>${busMark(x.s===5?[x.e.d,x.e.x].filter(Boolean).join(' · '):x.e.d||x.e.x,x.s===5?f.tk:[])}</small></button>`).join('')}${l.length>lim?`<button type="button" class="link bus-more" data-busm="${t}">Ver mais ${Math.min(l.length,200)-lim}</button>`:''}</section>`}).join('')}
function busClear(){BUS.q='';BUS.more={};const i=$('#bus-q');if(i)i.value='';if($('#bus-res'))busRender()}
function initBusca(){const i=$('#bus-q');if(!i||i.dataset.on)return;i.dataset.on=1;let tm;
  i.addEventListener('input',()=>{BUS.q=i.value;BUS.more={};clearTimeout(tm);tm=setTimeout(busRender,90)});
  i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();clearTimeout(tm);busRender();i.blur()}});
  $('#bus-res').addEventListener('click',e=>{const m=e.target.closest('[data-busm]');if(m){BUS.more[m.dataset.busm]=true;busRender();return}
    const b=e.target.closest('[data-bus]');if(b)BUS.hits[+b.dataset.bus].go()})}
