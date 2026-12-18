/* Aba Gasometria. Texto próprio do EnfBase, a partir do resumo e do macete ROMI do autor. */
const GREF={ph:[7.35,7.45],co2:[35,45],hco3:[22,26]};
const fx=(v,d)=>Number(v).toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d});
/* Interpreta pH, PaCO2 e HCO3. Devolve {tipo, comp, nome, passos[]} */
function gasoInterp(ph,co2,hco3){
  const P=[],st=(v,[a,b])=>v<a?'baixo':v>b?'alto':'normal';
  const sp=st(ph,GREF.ph),sc=st(co2,GREF.co2),sh=st(hco3,GREF.hco3);
  const cAc=sc==='alto',cAl=sc==='baixo',hAc=sh==='baixo',hAl=sh==='alto';
  P.push(`<b>1. pH ${fx(ph,2)}:</b> ${sp==='baixo'?'abaixo de 7,35, então é <b>acidose</b>':sp==='alto'?'acima de 7,45, então é <b>alcalose</b>':'dentro do normal (7,35 a 7,45)'}.`);
  P.push(`<b>2. PaCO2 ${fx(co2,0)} mmHg:</b> ${cAc?'acima de 45: o CO2 está <b>acidificando</b> (vira H+)':cAl?'abaixo de 35: o CO2 está <b>alcalinizando</b>':'normal (35 a 45)'}.`);
  P.push(`<b>3. HCO3 ${fx(hco3,0)} mEq/L:</b> ${hAc?'abaixo de 22: falta base, puxa para <b>acidose</b>':hAl?'acima de 26: sobra base, puxa para <b>alcalose</b>':'normal (22 a 26)'}.`);
  let tipo,comp='',nome;
  if(sp==='normal'&&sc==='normal'&&sh==='normal'){tipo='normal';nome='Gasometria normal';P.push('<b>4.</b> Tudo dentro da referência: gasometria <b>normal</b>.');return {tipo,comp,nome,passos:P}}
  if((cAc&&hAc)||(cAl&&hAl)){const ac=cAc;tipo=ac?'acmista':'almista';nome=ac?'Acidose mista':'Alcalose mista';
    P.push(`<b>4.</b> O CO2 e o HCO3 puxam o pH para o <b>mesmo lado</b> (${ac?'os dois para acidose':'os dois para alcalose'}). Não há compensação: é um distúrbio <b>misto</b> (respiratório e metabólico juntos).`);return {tipo,comp,nome,passos:P}}
  let lado=sp==='baixo'?'ac':sp==='alto'?'al':null;
  if(!lado){/* pH normal com alterações: compensado. Usa 7,40 como meio */
    if(!(cAc||cAl)&&!(hAc||hAl)){tipo='normal';nome='Gasometria normal';return {tipo,comp,nome,passos:P}}
    lado=ph<7.40?'ac':'al';P.push(`<b>4.</b> pH normal, mas com CO2 e HCO3 alterados. Olhe para que lado o pH está: ${fx(ph,2)} está ${lado==='ac'?'abaixo':'acima'} de 7,40, então o distúrbio de origem é <b>${lado==='ac'?'acidose':'alcalose'}</b>.`)}
  const resp=lado==='ac'?cAc:cAl,met=lado==='ac'?hAc:hAl;
  if(!resp&&!met){tipo='inc';nome='Valores que não se explicam';P.push('<b>4.</b> O pH está alterado, mas nem o CO2 nem o HCO3 explicam: confira se os valores foram digitados certo.');return {tipo,comp,nome,passos:P}}
  const prim=resp?'resp':'met';
  tipo=(lado==='ac'?'ac':'al')+prim;
  P.push(`<b>${P.length+1}.</b> Quem acompanha o pH? ${prim==='resp'?`O <b>CO2</b>, e ele anda no sentido <b>oposto</b> ao pH (R de ROMI: Respiratório Oposto). O distúrbio é <b>respiratório</b>.`:`O <b>HCO3</b>, e ele anda no <b>mesmo</b> sentido do pH (M de ROMI: Metabólico Igual). O distúrbio é <b>metabólico</b>.`}`);
  const outro=prim==='resp'?(lado==='ac'?hAl:hAc):(lado==='ac'?cAl:cAc);
  if(!outro){comp='nc';P.push(`<b>Compensação:</b> o ${prim==='resp'?'HCO3':'CO2'} está normal, ainda não compensou: <b>não compensada</b> (descompensada).`)}
  else if(sp!=='normal'){comp='pc';P.push(`<b>Compensação:</b> o ${prim==='resp'?'HCO3 (rins)':'CO2 (pulmões)'} já está tentando corrigir, mas o pH ainda está alterado: <b>parcialmente compensada</b>.`)}
  else{comp='c';P.push(`<b>Compensação:</b> o ${prim==='resp'?'HCO3 (rins)':'CO2 (pulmões)'} corrigiu e trouxe o pH para o normal: <b>compensada</b>.`)}
  nome=`${lado==='ac'?'Acidose':'Alcalose'} ${prim==='resp'?'respiratória':'metabólica'} ${comp==='nc'?'não compensada':comp==='pc'?'parcialmente compensada':'compensada'}`;
  return {tipo,comp,nome,passos:P};
}
/* gera um caso coerente */
const GTIPO={acresp:'Acidose respiratória',alresp:'Alcalose respiratória',acmet:'Acidose metabólica',almet:'Alcalose metabólica',acmista:'Acidose mista',almista:'Alcalose mista',normal:'Gasometria normal'};
const GC={nc:'Não compensada',pc:'Parcialmente compensada',c:'Compensada'};
const GCASO={acresp:['Paciente com DPOC exacerbada, sonolento.','Paciente com intoxicação por opioide, respirando pouco.','Paciente no pós-operatório, muito sedado.'],
 alresp:['Paciente em crise de ansiedade, respirando rápido.','Paciente com dor intensa e taquipneia.','Paciente recém-chegado a uma cidade de grande altitude.'],
 acmet:['Paciente diabético com cetoacidose.','Paciente com insuficiência renal crônica.','Paciente com diarreia intensa há 3 dias.'],
 almet:['Paciente com vômitos prolongados.','Paciente em uso de diurético em dose alta.','Paciente com sonda nasogástrica aberta drenando muito.'],
 acmista:['Paciente em parada cardiorrespiratória recém-revertida.','Paciente com DPOC e choque séptico.'],
 almista:['Paciente com vômitos intensos e crise de ansiedade.','Paciente em ventilação mecânica com hiperventilação, recebendo diurético.'],
 normal:['Paciente em consulta de rotina, sem queixas.']};
const grnd=(a,b,d)=>{const v=a+Math.random()*(b-a);return d?Math.round(v*10**d)/10**d:Math.round(v)};
function gasoGen(){
  const tipos=['acresp','alresp','acmet','almet','acresp','alresp','acmet','almet','acmista','almista','normal'];
  for(let k=0;k<50;k++){const t=tipos[Math.floor(Math.random()*tipos.length)],c=['nc','pc','c'][Math.floor(Math.random()*3)];let ph,co2,hco3;
    if(t==='normal'){ph=grnd(7.36,7.44,2);co2=grnd(36,44);hco3=grnd(23,25)}
    else if(t==='acmista'){ph=grnd(7.05,7.22,2);co2=grnd(50,65);hco3=grnd(14,20)}
    else if(t==='almista'){ph=grnd(7.55,7.65,2);co2=grnd(26,32);hco3=grnd(30,36)}
    else if(t==='acresp'){co2=grnd(50,70);hco3=c==='nc'?grnd(23,26):grnd(28,34);ph=c==='nc'?grnd(7.20,7.32,2):c==='pc'?grnd(7.27,7.34,2):grnd(7.35,7.39,2)}
    else if(t==='alresp'){co2=grnd(24,32);hco3=c==='nc'?grnd(22,25):grnd(17,21);ph=c==='nc'?grnd(7.48,7.58,2):c==='pc'?grnd(7.46,7.50,2):grnd(7.41,7.45,2)}
    else if(t==='acmet'){hco3=grnd(12,20);co2=c==='nc'?grnd(36,44):grnd(25,33);ph=c==='nc'?grnd(7.20,7.32,2):c==='pc'?grnd(7.25,7.34,2):grnd(7.35,7.39,2)}
    else {hco3=grnd(30,38);co2=c==='nc'?grnd(36,44):grnd(47,55);ph=c==='nc'?grnd(7.47,7.55,2):c==='pc'?grnd(7.46,7.50,2):grnd(7.41,7.45,2)}
    const r=gasoInterp(ph,co2,hco3);if(r.tipo!==t)continue;
    const L=GCASO[t];return {ph,co2,hco3,caso:L[Math.floor(Math.random()*L.length)],r}}
}
/* exercícios: identificar o tipo */
const GX={c:null,tipo:null,comp:null,done:false,n:0,ok:0};
function gasoExHtml(){if(!GX.c)GX.c=gasoGen();const c=GX.c,r=c.r,needC=!['normal','acmista','almista'].includes(GX.tipo);
  const ok=GX.done&&GX.tipo===r.tipo&&(r.comp===''||GX.comp===r.comp);
  const btn=(k,l,grp,sel)=>`<button class="chip" data-g${grp}="${k}" aria-pressed="${sel===k}" ${GX.done?'disabled':''}>${l}</button>`;
  return `${GX.n?`<p class="ci-sc"><span>${GX.ok} de ${GX.n} acertos</span></p>`:''}
<div class="ci-ask"><span class="ci-ico" aria-hidden="true">🩸</span><div><p class="fld-label">Caso</p><p class="ci-q" style="font-size:16px">${c.caso}</p></div></div>
<div class="gx-vals"><div><span>pH</span><b>${fx(c.ph,2)}</b></div><div><span>PaCO2</span><b>${c.co2}</b><small>mmHg</small></div><div><span>HCO3</span><b>${c.hco3}</b><small>mEq/L</small></div></div>
<p class="fld-label">Qual é o distúrbio?</p><div class="opt-group">${Object.entries(GTIPO).map(([k,l])=>btn(k,l,'t',GX.tipo)).join('')}</div>
${GX.tipo&&needC?`<p class="fld-label" style="margin-top:10px">Compensação</p><div class="opt-group">${Object.entries(GC).map(([k,l])=>btn(k,l,'c',GX.comp)).join('')}</div>`:''}
<div class="mani-btns" style="margin-top:12px"><button class="btn" id="gx-ok" ${!GX.done&&GX.tipo&&(!needC||GX.comp)?'':'disabled'}>Conferir</button><button class="btn ghost" id="gx-new">${GX.done?'Próxima gasometria':'Pular'}</button></div>
${GX.done?`<div class="fb ${ok?'ok':'no'}"><h3>${ok?'Correto!':'Resposta: '+r.nome}</h3>${ok?`<p>${r.nome}.</p>`:''}<div class="gx-steps">${r.passos.map(p=>`<p>${p}</p>`).join('')}</div></div>`:''}`}
function gasoExBind(box,rerender){
  box.querySelectorAll('[data-gt]').forEach(b=>b.onclick=()=>{GX.tipo=b.dataset.gt;if(['normal','acmista','almista'].includes(GX.tipo))GX.comp=null;rerender()});
  box.querySelectorAll('[data-gc]').forEach(b=>b.onclick=()=>{GX.comp=b.dataset.gc;rerender()});
  const ok=box.querySelector('#gx-ok');if(ok)ok.onclick=()=>{const r=GX.c.r;GX.done=true;const right=GX.tipo===r.tipo&&(r.comp===''||GX.comp===r.comp);GX.n++;if(right)GX.ok++;
    const st=S.stats.gaso||(S.stats.gaso=[0,0]);st[1]++;if(right)st[0]++;save();rerender()};
  box.querySelector('#gx-new').onclick=()=>{GX.c=gasoGen();GX.tipo=null;GX.comp=null;GX.done=false;rerender()}}
function renderGasoEx(id){const box=document.getElementById(id||'gaso-ex');if(!box)return;box.innerHTML=gasoExHtml();gasoExBind(box,()=>renderGasoEx(id))}

/* interpretador */
function gasoCalc(){const n=s=>parseFloat(String($(s).value).replace(',','.'));const ph=n('#gz-ph'),co2=n('#gz-co2'),h=n('#gz-hco3');const o=$('#gz-out');
  if(!(ph>6.5&&ph<8&&co2>5&&co2<150&&h>2&&h<70)){o.innerHTML='<p class="sub">Digite pH (ex.: 7,32), PaCO2 (mmHg) e HCO3 (mEq/L).</p>';return}
  const r=gasoInterp(ph,co2,h);o.innerHTML=`<div class="gz-res ${r.tipo==='normal'?'ok':''}"><span>Resultado</span><b>${r.nome}</b></div><div class="gx-steps">${r.passos.map(p=>`<p>${p}</p>`).join('')}</div>`}

/* desenhos próprios */
const PH_SCALE=(()=>{const cols=['#d7263d','#e4572e','#f08a24','#f6b632','#e8d13a','#b5d33d','#6cc04a','#2fb36b','#1fa58a','#1c9aa6','#1f87c5','#3a6fd8','#5a5be0','#7a4fd8','#9246c8'];
  let s=`<svg viewBox="0 0 600 150" class="ph-scale" role="img" aria-label="Escala de pH de 0 a 14, com o sangue entre 7,35 e 7,45">`;
  cols.forEach((c,i)=>{const x=20+i*38.5;s+=`<rect x="${x}" y="30" width="30" height="56" rx="15" fill="${c}"/><text x="${x+15}" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${i}</text>`});
  const bx=20+7.35*38.5+15-38.5*0,bw=0.1*38.5;
  s+=`<rect x="${20+7*38.5+15+0.35*38.5-6}" y="24" width="${bw+12}" height="68" rx="6" fill="none" stroke="currentColor" stroke-width="3"/>`;
  s+=`<path d="M290 110H30" stroke="currentColor" stroke-width="2" marker-end="url(#pha)"/><path d="M314 110H574" stroke="currentColor" stroke-width="2" marker-end="url(#pha)"/><defs><marker id="pha" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>`;
  s+=`<text x="40" y="134" font-size="15" font-weight="700" fill="#d7263d">ácido</text><text x="560" y="134" text-anchor="end" font-size="15" font-weight="700" fill="#5a5be0">básico</text><text x="302" y="134" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">sangue: 7,35 a 7,45</text></svg>`;return s})();
const DIST=[
 ['Acidose respiratória','ac','pH ↓ · PaCO2 ↑','O pulmão retém CO2 (hipoventilação). O CO2 vira ácido (H+) e o pH cai.','Os rins <b>retêm HCO3</b> (mais lento, leva horas a dias).','DPOC, depressão respiratória por sedativos ou opioides, obstrução de via aérea, doenças neuromusculares, PCR.','Sonolência, confusão, cefaleia, rubor, taquicardia; pode evoluir para coma.','Melhorar a ventilação: posicionar, desobstruir, oxigênio com cautela no DPOC, VNI ou ventilação mecânica; reverter a causa (ex.: naloxona).'],
 ['Alcalose respiratória','al','pH ↑ · PaCO2 ↓','O paciente respira demais (hiperventilação) e elimina CO2 em excesso. Sai ácido e o pH sobe.','Os rins <b>eliminam HCO3</b>.','Ansiedade e pânico, dor, febre, hipóxia (altitude, pneumonia, TEP), ventilação mecânica com frequência alta.','Tontura, formigamento nas mãos e ao redor da boca, câimbras, palpitação.','Tratar a causa, acalmar e orientar a respiração lenta; ajustar o ventilador se estiver em ventilação mecânica.'],
 ['Acidose metabólica','ac','pH ↓ · HCO3 ↓','Sobra ácido ou falta bicarbonato no sangue.','Os pulmões <b>hiperventilam</b> para eliminar CO2 (respiração rápida e profunda, chamada de Kussmaul).','Cetoacidose diabética (ácidos consomem o HCO3), insuficiência renal (o rim não elimina ácidos), diarreia intensa (perda de HCO3 nas fezes), choque e sepse (ácido lático), intoxicações.','Respiração de Kussmaul, náusea, vômitos, confusão, hipotensão, arritmias.','Tratar a causa (insulina e hidratação na cetoacidose, perfusão no choque, diálise). Bicarbonato só em casos selecionados, conforme prescrição.'],
 ['Alcalose metabólica','al','pH ↑ · HCO3 ↑','Sobra bicarbonato ou perde-se ácido.','Os pulmões <b>hipoventilam</b> para reter CO2.','Vômitos prolongados ou sonda nasogástrica drenando (perda de ácido do estômago), diuréticos (perda de H+ e K+ pela urina), excesso de antiácidos ou bicarbonato.','Fraqueza, câimbras, formigamento, arritmias (geralmente com potássio baixo), respiração lenta.','Tratar a causa, repor volume e potássio conforme prescrição, controlar a perda gástrica.']];
const GASO_HTML=()=>`
<div class="panel"><h2>O que é a gasometria</h2>
<p>A gasometria arterial mede o <b>equilíbrio ácido-base</b> e os gases do sangue. Para interpretar, olhamos três valores: o <b>pH</b> (ácido ou básico), a <b>PaCO2</b> (o lado <b>respiratório</b>, controlado pelo pulmão) e o <b>HCO3</b> (bicarbonato, o lado <b>metabólico</b>, controlado pelos rins).</p>
${PH_SCALE}
<p>A escala de pH vai de 0 a 14. O sangue fica numa faixa estreita, de <b>7,35 a 7,45</b>. Abaixo disso é <b>acidose</b>; acima, <b>alcalose</b>. Desvios grandes podem ser fatais.</p>
<p><b>Por que o CO2 acidifica?</b> No sangue, o CO2 se junta com a água e forma ácido carbônico, que libera <b>H+</b>. Mais H+ = <b>pH mais baixo</b>. Por isso CO2 alto é ácido e CO2 baixo é alcalino.</p>
<p><b>E o HCO3?</b> O bicarbonato é uma <b>base</b>: ele "segura" o H+. HCO3 alto = alcalino; HCO3 baixo = ácido.</p></div>
<div class="panel"><h2>Valores de referência</h2>
<div class="chq-wrap"><table class="chq-tab gz-tab"><thead><tr><th></th><th>Acidose</th><th>Normal</th><th>Alcalose</th></tr></thead><tbody>
<tr><td><b>pH</b></td><td class="ga">&lt; 7,35</td><td class="gn">7,35 a 7,45</td><td class="gl">&gt; 7,45</td></tr>
<tr><td><b>PaCO2</b> (mmHg)</td><td class="ga">&gt; 45</td><td class="gn">35 a 45</td><td class="gl">&lt; 35</td></tr>
<tr><td><b>HCO3</b> (mEq/L)</td><td class="ga">&lt; 22</td><td class="gn">22 a 26</td><td class="gl">&gt; 26</td></tr></tbody></table></div>
<p class="pcr-fonte">Outros valores que aparecem no laudo: PaO2 de 80 a 100 mmHg, SatO2 acima de 95% e BE (excesso de base) de −2 a +2. Os valores podem variar um pouco entre laboratórios.</p></div>
<div class="panel"><div class="macete"><p class="macete-t"><b>Macete ROMI</b></p>
<p><span class="mr">R</span>espiratório (<b>CO2</b>, 35 a 45) → <span class="mr">O</span>posto: o pH e o CO2 andam em sentidos <b>opostos</b>.</p>
<p><span class="mr">M</span>etabólico (<b>HCO3</b>, 22 a 26) → <span class="mr">I</span>gual: o pH e o HCO3 andam no <b>mesmo</b> sentido.</p>
<p style="margin-top:8px!important;font-size:15px">Ex.: pH baixo + CO2 alto (opostos) = <b>respiratório</b>. pH baixo + HCO3 baixo (iguais) = <b>metabólico</b>.</p></div></div>
<div class="panel"><h2>Passo a passo para interpretar</h2>
<ol class="gz-ol"><li><b>Olhe o pH:</b> abaixo de 7,35 é acidose; acima de 7,45 é alcalose.</li><li><b>Olhe o CO2 e o HCO3:</b> quem está alterado no mesmo "sentido" do pH explica o problema (use o ROMI).</li><li><b>Defina a origem:</b> se for o CO2, é <b>respiratória</b>; se for o HCO3, é <b>metabólica</b>.</li><li><b>Veja a compensação:</b> o outro valor está normal, tentando corrigir ou já corrigiu?</li><li><b>Confira se é misto:</b> se CO2 e HCO3 puxam para o mesmo lado, os dois sistemas estão doentes.</li></ol></div>
<div class="panel"><h2>Os 4 distúrbios primários</h2><p class="sub">O distúrbio "padrão" (simples) tem uma origem só. O corpo sempre tenta compensar com o outro sistema.</p>
${DIST.map(([n,c,set,o,comp,cau,sin,trat])=>`<div class="ritmo gz-d ${c}"><h4>${n} <span class="rtag ${c==='ac'?'shock':'noshock'}">${set}</span></h4><p><b>O que acontece:</b> ${o}</p><p><b>Compensação:</b> ${comp}</p><p><b>Causas:</b> ${cau}</p><p><b>Sinais:</b> ${sin}</p><p><b>Cuidados:</b> ${trat}</p></div>`).join('')}</div>
<div class="panel"><h2>Tipos: padrão, compensado e misto</h2>
<div class="ritmo"><h4>Não compensado (padrão, agudo)</h4><p>Só um sistema está alterado e o outro ainda está <b>normal</b>. O pH está fora da faixa.</p><p class="gz-ex">Ex.: pH 7,28 · PaCO2 58 · HCO3 24 → <b>acidose respiratória não compensada</b>.</p></div>
<div class="ritmo"><h4>Parcialmente compensado</h4><p>O outro sistema <b>já começou a corrigir</b> (anda no sentido contrário), mas o pH <b>ainda está alterado</b>.</p><p class="gz-ex">Ex.: pH 7,31 · PaCO2 60 · HCO3 30 → <b>acidose respiratória parcialmente compensada</b>.</p></div>
<div class="ritmo"><h4>Compensado (totalmente)</h4><p>O outro sistema corrigiu e o pH <b>voltou ao normal</b>, mas CO2 e HCO3 continuam alterados. Para saber a origem, veja de que lado do 7,40 o pH ficou: abaixo de 7,40, a origem foi acidose; acima, alcalose.</p><p class="gz-ex">Ex.: pH 7,37 · PaCO2 30 · HCO3 17 → <b>acidose metabólica compensada</b>.</p></div>
<div class="ritmo"><h4>Misto</h4><p>Os <b>dois sistemas</b> estão doentes ao mesmo tempo e puxam o pH para o <b>mesmo lado</b>. Não há compensação, por isso o pH costuma ficar muito alterado. É grave.</p><p class="gz-ex">Ex.: pH 7,12 · PaCO2 58 · HCO3 16 → <b>acidose mista</b> (como na PCR). pH 7,60 · PaCO2 28 · HCO3 33 → <b>alcalose mista</b>.</p></div>
<p class="pcr-fonte">Compensação nunca "passa do ponto": ela aproxima o pH do normal, mas não o leva para o lado oposto. Se o pH estiver do lado contrário, pense em distúrbio misto ou em erro de coleta.</p></div>
<div class="panel"><h2>Cuidados de enfermagem na coleta</h2>
<ul class="gz-ul"><li>Fazer o <b>teste de Allen</b> antes de puncionar a artéria radial (confirma a circulação pela artéria ulnar).</li><li>Usar seringa com <b>heparina</b> e retirar todas as <b>bolhas de ar</b>, que alteram o resultado.</li><li>Comprimir o local por <b>5 minutos</b> ou mais (mais tempo em quem usa anticoagulante).</li><li>Identificar a amostra e enviar <b>logo</b> ao laboratório; anotar se o paciente está em oxigênio e quanto.</li></ul></div>
<div class="panel"><h2>Interpretador</h2><p class="sub">Digite os valores e veja a interpretação passo a passo.</p>
<div class="calc"><div class="field"><label for="gz-ph">pH</label><input id="gz-ph" type="text" inputmode="decimal" value="7,30"></div><div class="field"><label for="gz-co2">PaCO2 (mmHg)</label><input id="gz-co2" type="text" inputmode="decimal" value="60"></div><div class="field full"><label for="gz-hco3">HCO3 (mEq/L)</label><input id="gz-hco3" type="text" inputmode="decimal" value="30"></div></div><div id="gz-out"></div></div>
<div class="panel"><h2>Exercícios: identifique o tipo</h2><p class="sub">Uma gasometria nova a cada rodada. Escolha o distúrbio e a compensação.</p><div id="gaso-ex"></div></div>
<button class="btn full" data-gq style="margin-top:6px">Fazer o quiz de Gasometria</button>
<p class="note">Conteúdo educacional. A interpretação completa considera o quadro clínico e outros exames.</p>`;
function renderGaso(){const box=$('#gaso-body');if(!box)return;if(!box.innerHTML){box.innerHTML=GASO_HTML();['#gz-ph','#gz-co2','#gz-hco3'].forEach(i=>$(i).addEventListener('input',gasoCalc));
  box.querySelector('[data-gq]').onclick=()=>{QZ.tab='play';QZ.cat='gaso';startQuiz({cat:'gaso',n:10});show('quiz');window.scrollTo(0,0)}}
  gasoCalc();renderGasoEx('gaso-ex')}
const GASO_Q=[
['Qual a faixa normal do pH arterial?','7,35 a 7,45','7,0 a 7,2','6,8 a 7,8','7,45 a 7,55','Abaixo de 7,35 é acidose; acima de 7,45, alcalose.'],
['Qual a faixa normal da PaCO2?','35 a 45 mmHg','22 a 26 mmHg','80 a 100 mmHg','10 a 20 mmHg','A PaCO2 representa o lado respiratório.'],
['Qual a faixa normal do HCO3?','22 a 26 mEq/L','35 a 45 mEq/L','7,35 a 7,45 mEq/L','100 a 120 mEq/L','O bicarbonato representa o lado metabólico.'],
['No macete ROMI, o que significa "Respiratório Oposto"?','O pH e o CO2 andam em sentidos opostos','O pH e o HCO3 andam em sentidos opostos','O pulmão compensa sempre o rim','O CO2 é uma base','pH baixo com CO2 alto = acidose respiratória.'],
['No macete ROMI, o que significa "Metabólico Igual"?','O pH e o HCO3 andam no mesmo sentido','O pH e o CO2 andam no mesmo sentido','O HCO3 é sempre normal','O metabólico nunca compensa','pH baixo com HCO3 baixo = acidose metabólica.'],
['Por que o CO2 alto deixa o sangue ácido?','O CO2 forma ácido carbônico, que libera H+','O CO2 é uma base forte','O CO2 consome oxigênio','O CO2 aumenta o bicarbonato','Mais H+ = pH mais baixo.'],
['pH 7,28 · PaCO2 58 · HCO3 24. Qual a interpretação?','Acidose respiratória não compensada','Acidose metabólica compensada','Alcalose respiratória','Gasometria normal','pH baixo, CO2 alto (oposto) e HCO3 ainda normal.'],
['pH 7,25 · PaCO2 40 · HCO3 15. Qual a interpretação?','Acidose metabólica não compensada','Acidose respiratória','Alcalose metabólica','Acidose mista','pH baixo e HCO3 baixo (igual); CO2 ainda normal.'],
['pH 7,52 · PaCO2 28 · HCO3 23. Qual a interpretação?','Alcalose respiratória não compensada','Alcalose metabólica','Acidose respiratória','Alcalose mista','pH alto e CO2 baixo (oposto).'],
['pH 7,50 · PaCO2 48 · HCO3 35. Qual a interpretação?','Alcalose metabólica parcialmente compensada','Alcalose respiratória','Acidose metabólica','Gasometria normal','HCO3 alto (igual ao pH) e CO2 subindo para compensar, com pH ainda alto.'],
['pH 7,37 · PaCO2 30 · HCO3 17. Qual a interpretação?','Acidose metabólica compensada','Alcalose respiratória não compensada','Acidose mista','Gasometria normal','pH normal, mas abaixo de 7,40: a origem é acidose, pelo HCO3 baixo; o CO2 baixo compensou.'],
['pH 7,12 · PaCO2 60 · HCO3 16. Qual a interpretação?','Acidose mista','Acidose respiratória compensada','Alcalose metabólica','Acidose metabólica compensada','CO2 alto e HCO3 baixo puxam os dois para acidose.'],
['Qual a principal causa de acidose respiratória entre estas?','DPOC com retenção de CO2','Crise de ansiedade','Vômitos prolongados','Uso de diurético','O pulmão não elimina o CO2.'],
['Crise de ansiedade com hiperventilação costuma causar:','Alcalose respiratória','Acidose respiratória','Acidose metabólica','Alcalose metabólica','O paciente elimina CO2 demais.'],
['Cetoacidose diabética causa qual distúrbio?','Acidose metabólica','Alcalose metabólica','Alcalose respiratória','Acidose respiratória','Os corpos cetônicos consomem o bicarbonato.'],
['Vômitos prolongados costumam causar:','Alcalose metabólica','Acidose metabólica','Acidose respiratória','Alcalose respiratória','Perde-se ácido do estômago e sobra bicarbonato.'],
['Na acidose metabólica, como o corpo compensa?','Hiperventilando para eliminar CO2','Retendo CO2','Retendo mais ácido','Parando de respirar','A respiração fica rápida e profunda (Kussmaul).'],
['Na acidose respiratória, quem faz a compensação?','Os rins, retendo HCO3','Os pulmões, retendo CO2','O fígado','O estômago','A compensação renal é mais lenta.'],
['O que é um distúrbio misto?','CO2 e HCO3 alterados puxando o pH para o mesmo lado','Um distúrbio compensado','Uma gasometria normal','Quando só o pH está alterado','Os dois sistemas estão doentes ao mesmo tempo.'],
['Antes de puncionar a artéria radial para a gasometria, qual teste fazer?','Teste de Allen','Teste do laço','Teste de Rinne','Prova do glicosímetro','Confirma a circulação colateral pela artéria ulnar.'],
['Por que retirar as bolhas de ar da seringa de gasometria?','Porque o ar altera os gases da amostra','Porque deixa a amostra gelada','Porque coagula a amostra','Não é necessário retirar','O ar muda a PaO2 e a PaCO2.']
];
