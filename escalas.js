/* Aba Escalas clínicas: calculadoras e explicação. Texto próprio do EnfBase (Glasgow a partir do resumo do autor). */
/* item: [nome, [[texto, pontos], ...]] ; pontos 'NT' = não testável */
const ESC=[
{id:'glasgow',n:'Escala de Coma de Glasgow (com pupilas)',ab:'Glasgow',
 sub:'Avalia o nível de consciência, principalmente no trauma de crânio (TCE) e em alterações neurológicas.',
 items:[
  ['Abertura ocular',[['Espontânea',4],['Ao estímulo sonoro (chamar)',3],['À pressão / estímulo físico',2],['Ausente',1],['Não testável (ex.: edema nos olhos)','NT']]],
  ['Resposta verbal',[['Orientada',5],['Confusa',4],['Palavras inapropriadas',3],['Sons (gemidos)',2],['Ausente',1],['Não testável (ex.: intubado)','NT']]],
  ['Resposta motora',[['Obedece a comandos',6],['Localiza o estímulo',5],['Flexão normal (retirada)',4],['Flexão anormal (decorticação)',3],['Extensão (descerebração)',2],['Ausente',1],['Não testável','NT']]],
  ['Reatividade pupilar (subtrai)',[['As duas pupilas reagem à luz',0],['Só uma pupila reage',-1],['Nenhuma pupila reage',-2]]]],
 res:t=>t<=8?['Grave',`Glasgow ${t}: TCE grave. Com 8 ou menos, a via aérea está em risco: indicação de intubação.`,'bad']:t<=12?['Moderado',`Glasgow ${t}: TCE moderado. Monitorar de perto.`,'mid']:['Leve',`Glasgow ${t}: TCE leve.`,'ok'],
 info:`<p>Some os três itens (abertura ocular, verbal e motora): o resultado vai de <b>3 a 15</b>. Depois, <b>subtraia a resposta pupilar</b> (0, −1 ou −2), formando o Glasgow-P, que vai de <b>1 a 15</b>.</p>
<p><b>Gravidade no TCE:</b> 13 a 15 leve · 9 a 12 moderado · 8 ou menos grave (pensar em intubação).</p>
<p><b>Nível de consciência:</b> acordado → sonolento (desperta fácil ao chamar) → torporoso (só desperta com estímulo forte, faz sons e volta a dormir) → coma (não desperta).</p>
<p><b>Resposta verbal:</b> <i>confusa</i> mistura frases coerentes e incoerentes; <i>palavras inapropriadas</i> são palavras soltas, sem relação com a pergunta (não precisam ser palavrões); <i>sons</i> são gemidos que não formam palavras.</p>
<p><b>Resposta motora:</b> <i>localiza</i> quando leva a mão (ou o próprio membro) até o local do estímulo para afastá-lo; <i>flexão normal</i> quando só retira o segmento, sem localizar; <i>decorticação</i> é a flexão rígida dos braços sobre o peito (lesão acima do tronco cerebral); <i>descerebração</i> é a extensão rígida dos braços e pernas, com punhos virados para fora (sinal de lesão no tronco cerebral, mais grave).</p>
<p><b>Pupilas:</b> normais medem 2 a 6 mm, são iguais e reagem à luz. <b>Midríase</b> é a pupila dilatada; <b>miose</b>, a contraída; <b>anisocoria</b>, pupilas de tamanhos diferentes. Uma pupila dilatada e sem reação pode indicar compressão do 3º par craniano por hipertensão intracraniana: avise a equipe na hora.</p>
<p><b>Não testável (NT):</b> quando algo impede avaliar (paciente intubado, olhos edemaciados). Registre "NT" no item: não some esse item.</p>
<p class="pcr-fonte">Em crianças pequenas, a resposta verbal é adaptada (balbucio, choro irritável, choro à dor).</p>`},
{id:'braden',n:'Escala de Braden',ab:'Braden',sub:'Avalia o risco de lesão por pressão.',
 items:[
  ['Percepção sensorial',[['Totalmente limitada',1],['Muito limitada',2],['Levemente limitada',3],['Nenhuma limitação',4]]],
  ['Umidade',[['Constantemente úmida',1],['Muito úmida',2],['Ocasionalmente úmida',3],['Raramente úmida',4]]],
  ['Atividade',[['Acamado',1],['Confinado à cadeira',2],['Anda ocasionalmente',3],['Anda frequentemente',4]]],
  ['Mobilidade',[['Totalmente imóvel',1],['Bastante limitada',2],['Levemente limitada',3],['Não apresenta limitações',4]]],
  ['Nutrição',[['Muito pobre',1],['Provavelmente inadequada',2],['Adequada',3],['Excelente',4]]],
  ['Fricção e cisalhamento',[['Problema',1],['Problema em potencial',2],['Nenhum problema',3]]]],
 res:t=>t<=9?['Risco muito alto',`Braden ${t}: risco muito alto de lesão por pressão.`,'bad']:t<=12?['Risco alto',`Braden ${t}: risco alto.`,'bad']:t<=14?['Risco moderado',`Braden ${t}: risco moderado.`,'mid']:t<=18?['Risco baixo',`Braden ${t}: risco baixo.`,'mid']:['Sem risco',`Braden ${t}: sem risco aumentado no momento.`,'ok'],
 info:`<p>Pontuação de <b>6 a 23</b>: quanto <b>menor</b>, <b>maior o risco</b>.</p><p><b>Classificação usual:</b> 19 a 23 sem risco · 15 a 18 baixo · 13 a 14 moderado · 10 a 12 alto · 9 ou menos muito alto.</p><p>Aplicar na admissão e reavaliar diariamente (ou quando o quadro mudar). Ver os cuidados de prevenção na aba <button class="link" data-go="feridas">Feridas e curativos</button>.</p>`},
{id:'morse',n:'Escala de Morse (risco de queda)',ab:'Morse',sub:'Avalia o risco de queda em pacientes internados.',
 items:[
  ['Histórico de quedas (últimos 3 meses)',[['Não',0],['Sim',25]]],
  ['Diagnóstico secundário (mais de um diagnóstico)',[['Não',0],['Sim',15]]],
  ['Ajuda para caminhar',[['Nenhuma, acamado ou auxiliado pela enfermagem',0],['Muletas, bengala ou andador',15],['Apoia-se nos móveis',30]]],
  ['Terapia endovenosa / dispositivo venoso',[['Não',0],['Sim',20]]],
  ['Marcha',[['Normal, sem deambulação ou cadeira de rodas',0],['Fraca',10],['Comprometida / cambaleante',20]]],
  ['Estado mental',[['Orientado, conhece suas limitações',0],['Superestima a capacidade / esquece limitações',15]]]],
 res:t=>t>=45?['Risco alto',`Morse ${t}: risco alto de queda.`,'bad']:t>=25?['Risco moderado',`Morse ${t}: risco moderado.`,'mid']:['Risco baixo',`Morse ${t}: risco baixo.`,'ok'],
 info:`<p>Pontuação de <b>0 a 125</b>: 0 a 24 baixo · 25 a 44 moderado · 45 ou mais alto.</p><p><b>Prevenção de quedas:</b> pulseira ou placa de identificação de risco, grades elevadas, cama baixa e travada, campainha ao alcance, iluminação, calçado antiderrapante, acompanhar ao banheiro e orientar o paciente e a família.</p>`},
{id:'rass',n:'RASS (agitação e sedação)',ab:'RASS',sub:'Avalia o nível de agitação ou sedação, principalmente na UTI.',single:true,
 items:[['Comportamento observado',[['+4 Combativo: violento, risco para a equipe',4],['+3 Muito agitado: puxa tubos e cateteres',3],['+2 Agitado: movimentos sem propósito, briga com o ventilador',2],['+1 Inquieto: ansioso, sem agressividade',1],['0 Alerta e calmo',0],['−1 Sonolento: desperta à voz e mantém os olhos abertos por mais de 10 s',-1],['−2 Sedação leve: desperta à voz por menos de 10 s',-2],['−3 Sedação moderada: movimenta ou abre os olhos à voz, sem contato visual',-3],['−4 Sedação profunda: só responde ao estímulo físico',-4],['−5 Não desperta com voz nem estímulo físico',-5]]]],
 res:t=>t>=2?['Agitado',`RASS ${t>0?'+':''}${t}: agitação. Avaliar dor, delirium e segurança dos dispositivos.`,'bad']:t>=-2?['Faixa usual',`RASS ${t>0?'+':''}${t}: dentro da faixa usual de sedação leve (0 a −2) na maioria dos protocolos.`,'ok']:['Sedação profunda',`RASS ${t}: sedação profunda. Confirmar se é a meta prescrita.`,'mid'],
 info:`<p>Vai de <b>+4</b> (combativo) a <b>−5</b> (não desperta). <b>Como aplicar:</b> observe o paciente; se não estiver alerta, chame pelo nome e peça para abrir os olhos e olhar para você; se não responder, faça estímulo físico (tocar o ombro).</p><p>A meta mais comum na UTI é <b>0 a −2</b>, mas siga a meta prescrita para cada paciente.</p>`},
{id:'dor',n:'Escala numérica de dor',ab:'Dor',sub:'O paciente dá uma nota de 0 a 10 para a dor.',single:true,
 items:[['Nota da dor',[...Array(11)].map((_,i)=>[`${i}${i===0?' · sem dor':i===10?' · pior dor imaginável':''}`,i])]],
 res:t=>t===0?['Sem dor','Sem dor.','ok']:t<=3?['Dor leve',`Dor ${t}: leve.`,'ok']:t<=6?['Dor moderada',`Dor ${t}: moderada.`,'mid']:['Dor intensa',`Dor ${t}: intensa. Comunicar e tratar conforme prescrição; reavaliar após a medicação.`,'bad'],
 info:`<p><b>0</b> sem dor · <b>1 a 3</b> leve · <b>4 a 6</b> moderada · <b>7 a 10</b> intensa.</p><p>A dor é considerada um <b>sinal vital</b>: avalie, registre e reavalie depois da analgesia (por exemplo, 30 a 60 min após medicação IV ou VO). Em crianças pequenas, use escala de faces; em pacientes que não falam (intubados, com demência), use escalas comportamentais, como a BPS ou a PAINAD.</p>`},
{id:'news',n:'NEWS2 (alerta precoce)',ab:'NEWS2',sub:'Soma os sinais vitais para detectar piora clínica cedo.',
 items:[
  ['Frequência respiratória (irpm)',[['12 a 20',0],['9 a 11',1],['21 a 24',2],['8 ou menos',3],['25 ou mais',3]]],
  ['SpO2 (%)',[['96 ou mais',0],['94 a 95',1],['92 a 93',2],['91 ou menos',3]]],
  ['Oxigênio suplementar',[['Não (ar ambiente)',0],['Sim',2]]],
  ['Pressão sistólica (mmHg)',[['111 a 219',0],['101 a 110',1],['91 a 100',2],['90 ou menos',3],['220 ou mais',3]]],
  ['Frequência cardíaca (bpm)',[['51 a 90',0],['41 a 50',1],['91 a 110',1],['111 a 130',2],['40 ou menos',3],['131 ou mais',3]]],
  ['Consciência',[['Alerta',0],['Confusão nova, responde só à voz, à dor ou não responde',3]]],
  ['Temperatura (°C)',[['36,1 a 38,0',0],['35,1 a 36,0',1],['38,1 a 39,0',1],['39,1 ou mais',2],['35,0 ou menos',3]]]],
 res:(t,v)=>t>=7?['Risco alto',`NEWS2 ${t}: risco alto. Avaliação de emergência pela equipe médica e considerar transferência para UTI.`,'bad']:t>=5?['Risco médio',`NEWS2 ${t}: risco médio. Avaliação médica urgente e monitorização no mínimo de hora em hora.`,'mid']:v.some(x=>x===3)?['Atenção',`NEWS2 ${t}, com um parâmetro valendo 3: avaliação médica urgente.`,'mid']:['Risco baixo',`NEWS2 ${t}: risco baixo. Manter a frequência de sinais vitais (a cada 4 a 12 h conforme o protocolo).`,'ok'],
 info:`<p>Cada sinal vital ganha de 0 a 3 pontos. <b>0 a 4</b> baixo · <b>5 a 6</b> médio · <b>7 ou mais</b> alto. Um único parâmetro com 3 pontos também pede avaliação urgente.</p><p>Em pacientes com DPOC e meta de SpO2 de 88 a 92% (escala 2 da SpO2), os pontos da saturação são diferentes: siga o protocolo da instituição.</p>`}
];
const ESC_G=[['neu','Neurológicas'],['dor','Dor, sedação e delirium'],['uti','Gravidade e emergência'],['neo','Recém-nascido'],['cir','Centro cirúrgico'],['ris','Risco e dependência'],['ava','Avaliação clínica']];
const ESCS={sel:{},open:{},g:'',q:'',auto:null};
/* palavras que levam a cada escala, além do nome */
const ESC_K={glasgow:'consciencia coma tce trauma pupila pupilar midriase miose anisocoria ecg',gped:'crianca bebe lactente consciencia coma',cinc:'avc derrame triagem samu',nihss:'avc derrame gravidade',rankin:'avc derrame incapacidade',mrc:'forca muscular motora paresia plegia',flacc:'dor crianca bebe',bps:'dor intubado sedado uti',ramsay:'sedacao uti',cam:'delirium confusao uti',rass:'agitacao sedacao uti richmond',dor:'eva dor numerica analogica visual faces',apgar:'recem nascido bebe parto rn',silv:'recem nascido bebe respiratorio rn boletim',aldrete:'anestesia recuperacao srpa alta kroulik',elpo:'cirurgia posicionamento cirurgico mesa',sofa:'sepse orgaos uti mortalidade',qsofa:'sepse infeccao rapido',news:'sinais vitais alerta precoce piora',manch:'triagem classificacao risco cores emergencia urgencia',fug:'dependencia dimensionamento equipe classificacao paciente',katz:'idoso independencia atividades diarias avd',braden:'lesao pressao ulcera escara pele',morse:'queda quedas risco',bristol:'fezes evacuacao constipacao diarreia intestino coco',cacifo:'edema inchaco godet cacifo',flebite:'acesso venoso veia ins'};
/* busca tolerante: nome certo primeiro, depois assunto, depois o mais parecido */
function escFind(q){const tk=norm(q).split(/[^a-z0-9]+/).filter(t=>t&&!SW.has(t));if(!tk.length)return null;
  const ratio=(t,w)=>Math.min(lev(t,w)/Math.max(t.length,w.length),w.length>t.length?lev(t,w.slice(0,t.length))/t.length+.05:9);
  const all=ESC.map(s=>{const wd=x=>norm(x).split(/[^a-z0-9]+/).filter(w=>w.length>1&&!SW.has(w)&&w!=='escala'),nm=wd(s.ab+' '+s.n),kw=wd((ESC_K[s.id]||'')+' '+s.sub);
    let sc=0,raw=0;tk.forEach(t=>{if(t==='escala'||t==='escalas')return;
      const near=ws=>Math.min(9,...ws.filter(w=>w.length>2).map(w=>ratio(t,w))),fn=t.length>2?near(nm):9,fk=t.length>3?near((ESC_K[s.id]||'').split(' ')):9;
      raw+=Math.min(fn,fk+.05);
      sc+=nm.some(w=>w.startsWith(t))?0:kw.some(w=>w.startsWith(t))?1:t.length>3&&nm.some(w=>w.includes(t))?1:fn<=.35?3+fn:fk<=.3?4+fk:99});return {s,sc,raw}});
  let r=all.filter(x=>x.sc<99);const exact=r.some(x=>x.sc<3);
  if(exact)r=r.filter(x=>x.sc<3);
  else if(!r.length)r=all.filter(x=>x.raw/tk.length<=.55).sort((a,b)=>a.raw-b.raw).slice(0,1);
  else{const m=Math.min(...r.map(x=>x.sc));r=r.filter(x=>x.sc<=m+.12)}
  return {l:r.sort((a,b)=>a.sc-b.sc).map(x=>x.s),exact}}
const escHue=s=>(ESC.indexOf(s)*47+205)%360;
function escCalc(s){const v=s.items.map((_,i)=>ESCS.sel[s.id+'_'+i]),f=v.filter(x=>x===undefined).length;
  if(f)return `<p class="es-wait">${s.single?'Escolha uma opção.':`Falta${f>1?'m':''} ${f} ${f>1?'itens':'item'} para calcular.`}</p>`;
  if(v.includes('NT'))return `<div class="es-res mid"><b>Não é possível somar</b><p>Há item não testável (NT). Registre os itens separadamente, por exemplo: "AO 3, V NT, M 6".</p></div>`;
  const t=v.reduce((a,b)=>a+b,0),[l,txt,c]=s.res(t,v);
  return `<div class="es-res ${c}"><span>${s.single?'Resultado':s.tot?s.tot(t,v):'Total: '+t+(t===1?' ponto':' pontos')}</span><b>${l}</b><p>${txt}</p></div>`}
function escBody(s){return `${s.pre||''}${s.items.map(([nm,ops],i)=>`<div class="es-it"><p class="es-q">${nm}</p><div class="es-ops ${s.cls||''}">${ops.map(([t,p])=>`<button class="es-op" data-s="${s.id}" data-i="${i}" data-p="${p}" aria-pressed="${ESCS.sel[s.id+'_'+i]===p}"><span>${t}</span>${s.single||p==='NT'?'':`<b>${String(p).replace('-','−')}</b>`}</button>`).join('')}</div></div>`).join('')}
<div class="es-out" id="eo-${s.id}" aria-live="polite">${escCalc(s)}</div><button class="link es-clr" data-esr="${s.id}">Limpar respostas</button>${s.extra||''}
<details class="es-info"><summary>Como aplicar e interpretar</summary>${s.info}</details>`}
function escHtml(s){const o=!!ESCS.open[s.id]||ESCS.auto===s.id;return `<section class="es-card${o?' open':''}" id="es-${s.id}" style="--h:${escHue(s)}"><button class="es-hd" data-eso="${s.id}" aria-expanded="${o}"><span><b>${s.n}</b><small>${s.sub}</small></span><i aria-hidden="true"></i></button>${o?`<div class="es-bd">${escBody(s)}</div>`:''}</section>`}
function renderEsc(){const box=$('#esc-body');if(!box)return;
  box.innerHTML=`<label class="search es-se"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="es-q" type="search" placeholder="Buscar escala (ex.: Braden, queda, AVC)" aria-label="Buscar escala" autocomplete="off" value="${esc(ESCS.q)}"></label><div id="es-list"></div><button class="btn full" id="esq-go" style="margin-top:14px">Fazer o quiz de escalas</button><p class="note">As escalas apoiam o julgamento clínico, não o substituem. Siga os protocolos da sua instituição.</p>`;
  const list=()=>{const f=escFind(ESCS.q);let h;
    if(f){ESCS.auto=f.l.length===1&&ESCS.q.trim().length>2?f.l[0].id:null;
      h=f.l.length?`<p class="es-fm" role="status">${f.exact?`${f.l.length} escala${f.l.length>1?'s':''} encontrada${f.l.length>1?'s':''}`:`Não achei "${esc(ESCS.q.trim())}". Você quis dizer <b>${f.l.map(s=>esc(s.ab)).join('</b> ou <b>')}</b>?`}</p>${f.l.map(escHtml).join('')}`:`<div class="gl-empty">Nenhuma escala encontrada. Tente outro nome ou o assunto, como "dor" ou "queda".</div>`}
    else{ESCS.auto=null;const gs=ESC_G.filter(([g])=>!ESCS.g||ESCS.g===g);
      h=`<div class="opt-group es-idx"><button class="chip" data-esg="" aria-pressed="${!ESCS.g}">Todas (${ESC.length})</button>${ESC_G.map(([g,l])=>`<button class="chip" data-esg="${g}" aria-pressed="${ESCS.g===g}">${l}</button>`).join('')}</div>${gs.map(([g,l])=>`<h2 class="es-gh">${l}</h2>${ESC.filter(s=>s.g===g).map(escHtml).join('')}`).join('')}`}
    $('#es-list').innerHTML=h};
  list();$('#es-q').oninput=e=>{ESCS.q=e.target.value;list()};
  const redraw=s=>{$('#es-'+s.id).outerHTML=escHtml(s)};
  box.onclick=e=>{const o=e.target.closest('.es-op');if(o){const s=ESC.find(x=>x.id===o.dataset.s);ESCS.sel[s.id+'_'+o.dataset.i]=o.dataset.p==='NT'?'NT':+o.dataset.p;
      o.parentNode.querySelectorAll('.es-op').forEach(b=>b.setAttribute('aria-pressed',b===o));$('#eo-'+s.id).innerHTML=escCalc(s);return}
    const h=e.target.closest('[data-eso]');if(h){const s=ESC.find(x=>x.id===h.dataset.eso);const was=ESCS.open[s.id]||ESCS.auto===s.id;if(ESCS.auto===s.id)ESCS.auto=null;ESCS.open[s.id]=!was;redraw(s);const n=$('#es-'+s.id);n.querySelector('.es-hd').focus({preventScroll:true});if(n.getBoundingClientRect().top<0)n.scrollIntoView({block:'start'});return}
    const r=e.target.closest('[data-esr]');if(r){const s=ESC.find(x=>x.id===r.dataset.esr);s.items.forEach((_,i)=>delete ESCS.sel[s.id+'_'+i]);redraw(s);return}
    const g=e.target.closest('[data-esg]');if(g){ESCS.g=g.dataset.esg;list()}};
  $('#esq-go').onclick=()=>{QZ.tab='play';QZ.cat='esc';startQuiz({cat:'esc',n:10});show('quiz');window.scrollTo(0,0)}}
function openEsc(id){ESCS.q='';ESCS.g='';ESCS.open[id]=true;go('escalas');setTimeout(()=>{const e=$('#es-'+id);if(e)e.scrollIntoView({block:'start'})},60)}
const ESC_Q=[
['Qual a pontuação mínima e máxima da Escala de Coma de Glasgow (sem pupilas)?','3 a 15','0 a 15','1 a 10','6 a 23','Cada item tem pelo menos 1 ponto.'],
['Paciente abre os olhos ao ser chamado, está confuso e localiza a dor. Qual o Glasgow?','12','10','14','9','Ocular 3 + verbal 4 + motor 5 = 12.'],
['Com qual pontuação de Glasgow o TCE é considerado grave e há indicação de proteger a via aérea?','8 ou menos','13 a 15','9 a 12','15','Com 8 ou menos, o paciente pode não proteger a própria via aérea.'],
['Na escala de Glasgow com pupilas, quanto se subtrai quando nenhuma pupila reage à luz?','2 pontos','1 ponto','3 pontos','Nada','Uma pupila sem reação: −1; as duas: −2.'],
['A postura de braços estendidos e punhos virados para fora ao estímulo doloroso é chamada de:','Descerebração (extensão anormal)','Decorticação','Localização','Retirada','Indica lesão no tronco cerebral e vale 2 pontos na resposta motora.'],
['A flexão rígida dos braços sobre o peito ao estímulo doloroso vale quantos pontos na resposta motora?','3 (decorticação)','5','2','6','É a flexão anormal.'],
['Paciente intubado: como registrar a resposta verbal no Glasgow?','Não testável (NT)','1 ponto','5 pontos','Ignorar e somar 0','O tubo impede a fala; não se soma esse item.'],
['O que significa pupila midriática?','Pupila dilatada','Pupila contraída','Pupilas de tamanhos diferentes','Pupila sem cor','Miose é a pupila contraída; anisocoria, tamanhos diferentes.'],
['Na Escala de Braden, o que indica uma pontuação baixa?','Maior risco de lesão por pressão','Menor risco','Risco de queda','Dor intensa','Quanto menor a pontuação, maior o risco.'],
['Quais itens fazem parte da Escala de Braden?','Percepção sensorial, umidade, atividade, mobilidade, nutrição e fricção/cisalhamento','Abertura ocular, resposta verbal e motora','Frequência respiratória, SpO2 e temperatura','Histórico de quedas e marcha','São 6 itens.'],
['Braden de 11 pontos indica:','Risco alto de lesão por pressão','Sem risco','Risco baixo','Risco de queda moderado','10 a 12 = risco alto.'],
['A Escala de Morse avalia:','Risco de queda','Risco de lesão por pressão','Nível de sedação','Gravidade do TCE','Pontuação de 45 ou mais = risco alto.'],
['Na Escala de Morse, qual pontuação indica risco alto de queda?','45 ou mais','10 ou menos','20 a 24','Exatamente 25','0 a 24 baixo; 25 a 44 moderado.'],
['RASS 0 significa:','Alerta e calmo','Não desperta','Combativo','Sedação profunda','A escala vai de +4 a −5.'],
['Qual a faixa de RASS mais usada como meta na UTI?','0 a −2 (sedação leve)','−5','+3 a +4','−4 a −5 sempre','Siga a meta prescrita para cada paciente.'],
['Na escala numérica de dor, nota 8 corresponde a:','Dor intensa','Dor leve','Sem dor','Dor moderada','7 a 10 = intensa.'],
['Quando reavaliar a dor após a analgesia?','Depois do tempo de ação do medicamento, cerca de 30 a 60 min','Só no dia seguinte','Nunca','Antes de dar o medicamento','A reavaliação mostra se o tratamento funcionou.'],
['No NEWS2, uma pontuação total de 7 ou mais indica:','Risco alto, com avaliação de emergência','Risco baixo','Paciente pronto para alta','Sem necessidade de monitorar','5 a 6 = médio; 7 ou mais = alto.'],
['No NEWS2, o uso de oxigênio suplementar acrescenta:','2 pontos','0 pontos','5 pontos','10 pontos','Quem precisa de O2 tem mais risco.']
];
