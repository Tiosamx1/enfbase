/* Interativo de choque (Quiz > Interativo > Choque). Casos fictícios, texto próprio do EnfBase. */
const CT={hipo:'Hipovolêmico',card:'Cardiogênico',dist:'Distributivo',obst:'Obstrutivo'};
/* caso: [tipo, subtipo, história, sinais vitais {pa,fc,sat,t}, achados[], condutas certas[], condutas erradas[[texto,porquê]], explicação] */
const CCASOS=[
['hipo','hemorrágico','Motociclista, 24 anos, colisão com carro. Fratura exposta de fêmur com sangramento ativo.',{pa:'82/50',fc:128,sat:96,t:'35,8'},['Pele fria, pálida e úmida','Enchimento capilar de 4 s','Jugulares colabadas','Ausculta pulmonar limpa','Agitado e com sede'],
 ['Comprimir o sangramento e imobilizar a fratura','Puncionar 2 acessos calibrosos (14 ou 16 G)','Repor volume aquecido e preparar hemocomponentes','Aquecer o paciente','Sondagem vesical e controle de diurese'],
 [['Iniciar dobutamina','O coração não é o problema: falta volume.'],['Adrenalina IM na coxa','É o tratamento da anafilaxia.'],['Drenagem de tórax','Não há sinal de pneumotórax.']],
 'Perda de sangue: o coração bate rápido para compensar, mas falta volume. O primeiro passo é parar o sangramento e repor volume, de preferência com sangue.'],
['hipo','por perda de líquidos','Idosa, 82 anos, com diarreia e vômitos há 3 dias, sem conseguir beber água.',{pa:'86/54',fc:118,sat:97,t:'37,4'},['Mucosas secas','Diurese muito baixa','Jugulares colabadas','Pele fria e turgor diminuído','Sonolenta'],
 ['Acesso venoso e cristaloide em bolus','Colher eletrólitos e função renal','Controlar diurese e balanço hídrico','Monitorar o nível de consciência'],
 [['Dar furosemida para aumentar a diurese','A diurese está baixa por falta de volume; diurético piora.'],['Restringir líquidos','Ela precisa justamente de líquido.'],['Noradrenalina antes de qualquer volume','No hipovolêmico, primeiro repõe volume.']],
 'Perda de líquidos pelo intestino: sem volume nos vasos, a pressão cai. Repor volume resolve a maior parte do problema.'],
['card','por infarto','Homem, 62 anos, dor no peito em aperto há 3 horas, suado e com falta de ar.',{pa:'80/50',fc:112,sat:88,t:'36,5'},['Crepitações nos dois pulmões','Turgência jugular','Pele fria e pegajosa','Ortopneia (piora deitado)','ECG com supra de ST'],
 ['ECG de 12 derivações em até 10 minutos','Oxigênio (SpO2 abaixo de 90%)','Preparar para reperfusão (hemodinâmica)','Drogas vasoativas conforme prescrição (dobutamina, noradrenalina)','Cabeceira elevada, se a pressão permitir'],
 [['Infundir 2 litros de soro rápido','Os pulmões já estão congestos; volume em excesso piora.'],['Adrenalina IM na coxa','É o tratamento da anafilaxia.'],['Drenagem de tórax','Não há pneumotórax.']],
 'O infarto enfraqueceu a bomba: o sangue represa nos pulmões (crepitações) e não chega aos tecidos. Tratar o coração é a prioridade.'],
['dist','séptico','Mulher, 70 anos, com pneumonia há 4 dias, febre e confusão.',{pa:'84/46',fc:122,sat:91,t:'39,2'},['Pele quente e corada','Lactato de 4,5 mmol/L','Respiração rápida','Diurese baixa','Tosse com secreção amarelada'],
 ['Colher lactato','Colher hemoculturas antes do antibiótico','Iniciar antibiótico na primeira hora','Cristaloide 30 mL/kg','Noradrenalina para manter PAM de 65 mmHg ou mais'],
 [['Esperar o resultado da cultura para dar o antibiótico','Cada hora de atraso aumenta a mortalidade.'],['Restringir líquidos','Ela precisa de volume no início.'],['Drenagem de tórax','Não há pneumotórax.']],
 'Infecção grave liberando substâncias que dilatam os vasos: a pressão cai mesmo com o coração funcionando. É o choque mais comum.'],
['dist','anafilático','Homem, 35 anos, 5 minutos após começar ceftriaxona IV: coceira, inchaço nos lábios e chiado.',{pa:'76/40',fc:130,sat:89,t:'36,8'},['Placas vermelhas pelo corpo (urticária)','Inchaço de lábios e língua','Sibilos (chiado)','Rouquidão','Pele quente'],
 ['Suspender a infusão imediatamente','Adrenalina IM 0,5 mg na face lateral da coxa','Oxigênio e preparar material de via aérea','Cristaloide e deixar deitado com pernas elevadas'],
 [['Continuar a infusão mais devagar','O alérgeno precisa ser retirado na hora.'],['Só antialérgico por via oral','É lento demais para anafilaxia com choque.'],['Adrenalina 1 mg IV em bolus','Essa é a dose da PCR; fora da parada, a via certa é IM.']],
 'Reação alérgica grave: os vasos dilatam e as vias aéreas fecham. A adrenalina IM é o tratamento que salva.'],
['dist','neurogênico','Jovem, 19 anos, mergulhou em água rasa. Não mexe braços nem pernas.',{pa:'78/40',fc:46,sat:94,t:'35,9'},['Pele quente e seca','Bradicardia','Sem movimento e sem sensibilidade abaixo do pescoço','Ausculta limpa','Jugulares normais'],
 ['Manter a coluna imobilizada','Repor volume','Vasopressor conforme prescrição','Atropina se a bradicardia causar sintomas','Controlar a temperatura'],
 [['Retirar o colar cervical para examinar','Pode piorar a lesão da medula.'],['Adrenalina IM na coxa','Não é anafilaxia.'],['Drenagem de tórax','Não há pneumotórax.']],
 'A lesão da medula desliga o "freio" simpático: os vasos dilatam e o coração fica lento. Hipotensão com bradicardia é a marca do neurogênico.'],
['obst','pneumotórax hipertensivo','Homem, 30 anos, facada no lado direito do tórax. Falta de ar que piora rápido.',{pa:'70/40',fc:135,sat:82,t:'36,4'},['Murmúrio vesicular abolido à direita','Hipertimpanismo à direita','Traqueia desviada para a esquerda','Turgência jugular','Muito agitado'],
 ['Chamar a equipe e preparar descompressão por agulha','Preparar material de drenagem torácica','Oxigênio em alto fluxo','Monitorização contínua'],
 [['Iniciar dobutamina','O coração está sendo comprimido; droga não resolve.'],['Infundir 3 litros de soro e aguardar','O ar continua comprimindo; é preciso descomprimir.'],['Adrenalina IM na coxa','Não é anafilaxia.']],
 'O ar preso no tórax empurra o coração e os vasos e impede o sangue de voltar. Só tirar o ar resolve.'],
['obst','tamponamento cardíaco','Homem, 40 anos, ferimento por arma branca no peito, perto do esterno.',{pa:'74/56',fc:128,sat:93,t:'36,6'},['Bulhas abafadas','Turgência jugular','Pressão cai na inspiração (pulso paradoxal)','Ausculta pulmonar presente dos dois lados','Pele fria'],
 ['Chamar a equipe e preparar pericardiocentese','Acesso venoso e volume enquanto se prepara','Oxigênio e monitorização','Preparar para cirurgia de urgência'],
 [['Furosemida para "tirar o líquido"','O líquido está no pericárdio; diurético só tira volume dos vasos e piora.'],['Drenagem de tórax','Os dois pulmões estão ventilando: o problema é o pericárdio.'],['Dobutamina como tratamento principal','Precisa remover o líquido.']],
 'Sangue no pericárdio aperta o coração e ele não consegue se encher. Tríade de Beck: hipotensão, turgência jugular e bulhas abafadas.'],
['obst','tromboembolismo pulmonar','Mulher, 58 anos, 5 dias após cirurgia de quadril, acamada. Falta de ar súbita e dor no peito.',{pa:'82/52',fc:126,sat:85,t:'37,2'},['Perna esquerda inchada e dolorida','Turgência jugular','Respiração rápida','Ausculta pulmonar quase normal','Ansiosa'],
 ['Oxigênio','Monitorização contínua','Acesso venoso','Preparar trombólise conforme prescrição','Observar sangramentos após o trombolítico'],
 [['Massagear a perna inchada','Pode soltar mais trombos.'],['Infundir grandes volumes rápido','O ventrículo direito sobrecarregado piora com muito volume.'],['Adrenalina IM na coxa','Não é anafilaxia.']],
 'Um trombo grande entope a artéria pulmonar: o sangue não passa do lado direito para o esquerdo do coração.'],
['hipo','por queimadura','Homem, 45 anos, queimadura de segundo e terceiro grau em 40% do corpo após incêndio.',{pa:'88/58',fc:124,sat:95,t:'36,0'},['Diurese muito baixa','Pele queimada no tronco e nos braços','Muita perda de líquido pelas feridas','Jugulares colabadas','Sente frio'],
 ['Acesso calibroso','Reposição com Ringer lactato pela fórmula de Parkland','Sondagem vesical e diurese de hora em hora','Prevenir a hipotermia (cobrir, aquecer)'],
 [['Colocar gelo nas queimaduras','Piora a lesão e causa hipotermia.'],['Restringir líquidos','O queimado perde muito líquido.'],['Adrenalina IM na coxa','Não é anafilaxia.']],
 'A pele queimada deixa sair plasma em grande quantidade: falta volume nos vasos.']
];
/* perfil: [pistas, tipo, explicação] */
const CPERF=[
['Débito cardíaco ↓ · Resistência vascular ↑ · PVC ↓ · Pele fria','hipo','Pré-carga baixa (falta volume) com vasos contraídos para compensar.'],
['Débito cardíaco ↓ · Resistência vascular ↑ · PVC ↑ · Crepitações','card','A bomba falha: o sangue represa e a pré-carga sobe.'],
['Débito cardíaco ↑ ou normal · Resistência vascular ↓ · Pele quente','dist','Só o distributivo tem resistência baixa e pele quente no início.'],
['Débito cardíaco ↓ · PVC ↑ · Pulmões ventilando mal de um lado','obst','Algo bloqueia o fluxo (aqui, o pneumotórax).'],
['Tríade de Beck: hipotensão, turgência jugular e bulhas abafadas','obst','É o tamponamento cardíaco.'],
['Hipotensão com bradicardia e pele quente após trauma de coluna','dist','Choque neurogênico, um tipo de distributivo.'],
['Urticária, edema de lábios e chiado após um medicamento','dist','Anafilaxia, um tipo de distributivo.'],
['Jugulares colabadas, sede e enchimento capilar lento após sangramento','hipo','Hemorragia: falta volume.'],
['Infarto extenso com edema agudo de pulmão e hipotensão','card','A causa mais comum de choque cardiogênico.'],
['Febre, foco infeccioso, lactato alto e hipotensão que não melhora com volume','dist','Choque séptico.'],
['Dispneia súbita, dor torácica e perna inchada no pós-operatório','obst','Tromboembolismo pulmonar maciço.'],
['Queimadura extensa com diurese muito baixa','hipo','Perda de plasma pelas feridas.']
];
const CH={mode:'caso',c:null,step:1,tipo:null,sel:[],opts:null,done:false,n:0,ok:0,p:null,pick:null};
function chNew(){CH.c=CCASOS[Math.floor(Math.random()*CCASOS.length)];CH.step=1;CH.tipo=null;CH.sel=[];CH.done=false;const c=CH.c;CH.opts=shuffle([...c[5].map(t=>[t,1]),...c[6].map(([t,w])=>[t,0,w])])}
function chStat(ok){CH.n++;if(ok)CH.ok++;const st=S.stats.pcr||(S.stats.pcr=[0,0]);st[1]++;if(ok)st[0]++;save()}
function chMon(v,good){const pa=good?(()=>{const [s,d]=v.pa.split('/').map(Number);return `${s+24}/${d+16}`})():v.pa,fc=good?Math.round(v.fc>60?v.fc-22:v.fc+22):v.fc,sat=good?Math.min(97,v.sat+6):v.sat;
  return `<div class="ch-mon ${good?'good':''}"><div><span>PA</span><b>${pa}</b><small>mmHg</small></div><div><span>FC</span><b>${fc}</b><small>bpm</small></div><div><span>SpO2</span><b>${sat}</b><small>%</small></div><div><span>Temp.</span><b>${v.t}</b><small>°C</small></div></div>`}
function chCasoHtml(){if(!CH.c)chNew();const c=CH.c,[tipo,sub,hist,v,ach,cert,err,exp]=c;
  let h=`<div class="ci-ask"><span class="ci-ico" aria-hidden="true">🚑</span><div><p class="fld-label">Plantão</p><p class="ci-q" style="font-size:16px">${hist}</p></div></div>${chMon(v,CH.done&&CH.good)}
<div class="ch-ach"><p class="fld-label">Exame físico e exames</p><ul>${ach.map(a=>`<li>${a}</li>`).join('')}</ul></div>`;
  h+=`<p class="fld-label">Passo 1: qual é o tipo de choque?</p><div class="opt-group">${Object.entries(CT).map(([k,l])=>`<button class="chip ${CH.step>1?(k===tipo?'ch-right':k===CH.tipo?'ch-wrong':''):''}" data-ct="${k}" aria-pressed="${CH.tipo===k}" ${CH.step>1?'disabled':''}>${l}</button>`).join('')}</div>`;
  if(CH.step>1)h+=`<p class="ch-fb ${CH.tipo===tipo?'ok':'no'}">${CH.tipo===tipo?'Isso!':'Não.'} É choque <b>${CT[tipo].toLowerCase()}</b> (${sub}).</p>
<p class="fld-label">Passo 2: marque todas as condutas certas</p><div class="ch-opts">${CH.opts.map(([t,ok,w],i)=>{const on=CH.sel.includes(i),cls=CH.done?(ok&&on?' ok':ok&&!on?' miss':!ok&&on?' no':' dim'):on?' on':'';return `<button class="ch-op${cls}" data-co="${i}" ${CH.done?'disabled':''}><span class="ch-box">${on?'✓':''}</span><span>${t}${CH.done&&!ok?`<small>${w}</small>`:CH.done&&ok&&!on?'<small>Faltou marcar.</small>':''}</span></button>`}).join('')}</div>
<div class="mani-btns" style="margin-top:12px">${CH.done?'':`<button class="btn" id="ch-ok" ${CH.sel.length?'':'disabled'}>Conferir condutas</button>`}<button class="btn ghost" id="ch-new">${CH.done?'Próximo paciente':'Trocar de paciente'}</button></div>`;
  if(CH.done){const hit=CH.opts.filter(([,ok],i)=>ok&&CH.sel.includes(i)).length,wr=CH.opts.filter(([,ok],i)=>!ok&&CH.sel.includes(i)).length,tot=c[5].length;
    h+=`<div class="fb ${CH.good?'ok':'no'}"><h3>${CH.good?'O paciente melhorou!':'O paciente ainda está instável'}</h3><p>Você marcou ${hit} de ${tot} condutas certas${wr?` e ${wr} errada${wr>1?'s':''}`:''}. ${exp}</p><button class="link" data-go="pcr">Rever os tipos de choque na aba PCR</button></div>`}
  return h}
function chCasoBind(box,rer){box.querySelectorAll('[data-ct]').forEach(b=>b.onclick=()=>{CH.tipo=b.dataset.ct;CH.step=2;chStat(CH.tipo===CH.c[0]);rer()});
  box.querySelectorAll('[data-co]').forEach(b=>b.onclick=()=>{const i=+b.dataset.co;CH.sel=CH.sel.includes(i)?CH.sel.filter(x=>x!==i):[...CH.sel,i];rer()});
  const ok=box.querySelector('#ch-ok');if(ok)ok.onclick=()=>{CH.done=true;const hit=CH.opts.filter(([,o],i)=>o&&CH.sel.includes(i)).length,wr=CH.opts.filter(([,o],i)=>!o&&CH.sel.includes(i)).length;
    CH.good=wr===0&&hit>=CH.c[5].length-1;chStat(CH.good);rer()};
  const nw=box.querySelector('#ch-new');if(nw)nw.onclick=()=>{chNew();rer();box.scrollIntoView({block:'start'})}}
function chPerfHtml(){if(!CH.p){CH.p=CPERF[Math.floor(Math.random()*CPERF.length)];CH.pick=null}const p=CH.p;
  return `<div class="ci-ask"><span class="ci-ico" aria-hidden="true">📈</span><div><p class="fld-label">Qual tipo de choque tem este perfil?</p><p class="ci-q" style="font-size:17px">${p[0]}</p></div></div>
<div class="opts">${Object.entries(CT).map(([k,l],i)=>{const st=!CH.pick?'':k===p[1]?' right':k===CH.pick?' wrong':' dim';return `<button class="opt${st}" data-pf="${k}" ${CH.pick?'disabled':''}><b>${'ABCD'[i]}</b><span>${l}</span></button>`}).join('')}</div>
${CH.pick?`<div class="fb ${CH.pick===p[1]?'ok':'no'}"><h3>${CH.pick===p[1]?'Correto!':'Choque '+CT[p[1]].toLowerCase()}</h3><p>${p[2]}</p><button class="btn" id="ch-pn" style="margin-top:10px">Próximo</button></div>`:''}`}
function chPerfBind(box,rer){box.querySelectorAll('[data-pf]').forEach(b=>b.onclick=()=>{CH.pick=b.dataset.pf;chStat(CH.pick===CH.p[1]);rer()});const n=box.querySelector('#ch-pn');if(n)n.onclick=()=>{CH.p=null;rer()}}
function renderChoqInt(id){const box=document.getElementById(id||'choqint');if(!box)return;const rer=()=>renderChoqInt(id);
  box.innerHTML=`<div class="opt-group ci-modes">${[['caso','Plantão de choque'],['perfil','Monte o perfil']].map(([k,l])=>`<button class="chip" data-cm="${k}" aria-pressed="${CH.mode===k}">${l}</button>`).join('')}</div>${CH.n?`<p class="ci-sc"><span>${CH.ok} de ${CH.n} acertos</span></p>`:''}<div class="panel ci-box">${CH.mode==='caso'?chCasoHtml():chPerfHtml()}</div>`;
  box.querySelectorAll('[data-cm]').forEach(b=>b.onclick=()=>{CH.mode=b.dataset.cm;rer()});
  const inner=box.querySelector('.ci-box');CH.mode==='caso'?chCasoBind(inner,rer):chPerfBind(inner,rer)}
