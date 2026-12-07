/* Conteúdo da aba PCR e Arritmias. Base: resumo de Thiago Moreira Chaves. */
/* Traçados ilustrativos de ECG (desenhados para o EnfBase, fora de escala real). */
function ecgSvg(kind){
  const W=600,H=110,B=62;let pts=[];
  const rnd=(i)=>{const x=Math.sin(i*12.9898+78.233)*43758.5453;return x-Math.floor(x)};
  if(kind==='assist'){for(let x=0;x<=W;x+=4)pts.push([x,B+Math.sin(x/37)*1.2+Math.sin(x/11)*0.6])}
  if(kind==='aesp'){
    for(let x=0;x<=W;x+=2){const t=x%110;let y=B;
      if(t>8&&t<26)y-=6*Math.sin(Math.PI*(t-8)/18);           // onda P
      else if(t>=34&&t<38)y+=(t-34)*2;                          // Q
      else if(t>=38&&t<43)y=B+8-(t-38)*9;                       // R subindo
      else if(t>=43&&t<48)y=B-37+(t-43)*10;                     // R descendo / S
      else if(t>=48&&t<51)y=B+13-(t-48)*4.3;
      else if(t>62&&t<90)y-=10*Math.sin(Math.PI*(t-62)/28);    // onda T
      pts.push([x,y])}}
  if(kind==='fv'){for(let x=0;x<=W;x+=3){const i=x/3;
    const y=B+18*Math.sin(x/9+2*Math.sin(x/53))*(0.55+0.45*Math.sin(x/71+1))+6*Math.sin(x/4.3+rnd(Math.floor(i/7))*6)+(rnd(i)-0.5)*4;
    pts.push([x,y])}}
  if(kind==='tv'){for(let x=0;x<=W;x+=2){const ph=(x%40)/40;const y=B-34*Math.sin(2*Math.PI*ph)*(Math.sin(2*Math.PI*ph)>0?1:0.85);pts.push([x,y])}}
  const path='M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');
  let grid='';for(let x=0;x<=W;x+=10)grid+=`<path d="M${x} 0V${H}" stroke="${x%50?'#f4c7cc':'#e8949c'}" stroke-width="${x%50?.6:1}"/>`;
  for(let y=0;y<=H;y+=10)grid+=`<path d="M0 ${y}H${W}" stroke="${y%50?'#f4c7cc':'#e8949c'}" stroke-width="${y%50?.6:1}"/>`;
  return `<svg class="ecg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Traçado ilustrativo"><rect width="${W}" height="${H}" fill="#fff5f6"/>${grid}<path d="${path}" fill="none" stroke="#1d2b36" stroke-width="2" stroke-linejoin="round"/></svg>`;
}
const PCR_INTRO=`<p>A identificação correta do ritmo cardíaco é o passo mais crítico após o início da reanimação, pois ela determina se o paciente precisa de um choque elétrico <b>(desfibrilação)</b> ou apenas de compressões e medicamentos.</p>
<p>Os quatro ritmos de parada cardiorrespiratória (PCR) são divididos em dois grandes grupos: <b>Chocáveis</b> e <b>Não Chocáveis</b>.</p>`;

const PCR_GRUPOS=`<div class="pcr-groups">
<div class="pcr-g shock"><h4>Chocáveis</h4><ul><li>Fibrilação Ventricular</li><li>Taquicardia Ventricular <b>Sem pulso</b></li></ul></div>
<div class="pcr-g noshock"><h4>Não chocáveis</h4><ul><li>Assistolia</li><li>Atividade elétrica sem pulso</li></ul></div>
</div>
<div class="macete"><p class="macete-t">Macete</p>
<p>TV: <span class="mr">T</span>omada <span class="mr">V</span>elha</p>
<p>FV: <span class="mr">F</span>io <span class="mr">V</span>elho</p>
<p><b>Dão choque</b></p></div>`;

const ritmo=(nome,tag,campos,tr)=>`<div class="ritmo"><h4>${nome}${tag?` <span class="rtag ${tag==='Chocável'?'shock':'noshock'}">${tag}</span>`:''}</h4>${tr?ecgSvg(tr):''}${campos.map(([k,v])=>`<p><b>${k}:</b> ${v}</p>`).join('')}</div>`;

const PCR_CHOC=ritmo('Fibrilação Ventricular (FV)','Chocável',[
 ['O que é','é o ritmo mais comum na parada súbita em adultos. Ocorre uma atividade elétrica totalmente caótica e desorganizada nos ventrículos.'],
 ['Mecanismo','o músculo cardíaco apenas "treme" (fibrila) em vez de contrair, resultando em débito cardíaco nulo.'],
 ['No Monitor','linha ondulada, irregular, sem complexos QRS identificáveis.'],
 ['Conduta','desfibrilação imediata + RCP + Adrenalina + Amiodarona.']],'fv')
+ritmo('Taquicardia Ventricular Sem Pulso (TVSP)','Chocável',[
 ['O que é','o coração bate de forma organizada, mas excessivamente rápida (geralmente >180 batimentos por minuto).'],
 ['Mecanismo','os ventrículos contraem tão rápido que não têm tempo de se encher de sangue antes da próxima batida. Consequentemente, não há sangue sendo bombeado para o corpo (por isso, "sem pulso").'],
 ['No Monitor','complexos QRS largos e regulares, em alta frequência.'],
 ['Conduta','desfibrilação imediata + RCP + Adrenalina + Amiodarona.']],'tv');

const PCR_NAOCHOC=ritmo('Assistolia','Não chocável',[
 ['O que é','é a ausência total de atividade elétrica ventricular. É popularmente conhecida como "linha reta".'],
 ['Mecanismo','o coração está parado elétrica e mecanicamente. Geralmente representa um prognóstico mais reservado, pois indica que o miocárdio está exausto ou sofreu hipóxia prolongada.'],
 ['No Monitor','uma linha reta (isodifásica).'],
 ['Conduta','NÃO desfibrilar. Iniciar RCP e administrar Adrenalina. Deve-se confirmar a assistolia em duas derivações diferentes para garantir que não é um erro técnico (cabo solto).']],'assist')
+`<div class="cagada"><p>O <b>"Protocolo CAGADA"</b> ou <b>"Protocolo Linha Reta"</b> é um mnemônico na enfermagem e medicina para confirmar se uma linha reta no monitor cardíaco é uma verdadeira assistolia (ausência de batimento) ou um erro técnico, evitando assim dar um choque desnecessário e perder tempo.</p>
<ol><li><b>CA</b> (Cabos): verifique se os cabos do eletrodo estão bem conectados à pele do paciente e ao aparelho.</li>
<li><b>GA</b> (Ganho): aumente o ganho do monitor (zoom) para ver se o "traçado" não é, na verdade, uma Fibrilação Ventricular (FV) fina que parecia uma linha reta.</li>
<li><b>DA</b> (Derivações): mude a derivação (posição dos eletrodos) no monitor para outra, como D1, D2, D3, para confirmar se há atividade elétrica em outro ponto.</li></ol></div>`
+ritmo('Atividade Elétrica Sem Pulso (AESP)','Não chocável',[
 ['O que é','qualquer ritmo elétrico organizado observado no monitor que não gera pulso palpável (exceto FV e TV).'],
 ['Mecanismo','o sistema elétrico do coração está funcionando e enviando sinais, mas o músculo cardíaco não responde mecanicamente (não contrai) ou não há sangue suficiente para bombear (ex: hemorragia grave).'],
 ['Causas','é fundamental investigar as causas reversíveis (conhecidas como 5Hs e 5Ts), como hipovolemia, hipóxia ou tamponamento cardíaco.'],
 ['Ação','NÃO chocar. RCP, Adrenalina e tratar a causa base.']],'aesp');

/* 5 Hs e 5 Ts: macetes de Thiago Moreira Chaves; texto explicativo escrito para o EnfBase */
const causa=(nome,sub,rec,faz)=>`<div class="ritmo"><h4>${nome}${sub?` <span class="rtag noshock">${sub}</span>`:''}</h4><p><b>Como suspeitar:</b> ${rec}</p><p><b>O que fazer:</b> ${faz}</p></div>`;
const PCR_HT=`<p>Os <b>5 Hs e 5 Ts</b> são as <b>causas reversíveis</b> da parada cardiorrespiratória. Durante a RCP, a equipe deve procurar e tratar essas causas, principalmente nos ritmos não chocáveis (AESP e assistolia), porque sem corrigir a causa o coração dificilmente volta a bater.</p>
<h3 class="ht-t">5 Hs</h3>
<div class="macete"><p class="macete-t">Macete</p>
<p class="mac-big"><span class="mr">Vo</span> <span class="mr">Xi</span> <span class="mr">Te</span> <span class="mr">Ca</span><span class="mr">H</span></p>
<p>Hipo<span class="mr">Vo</span>lemia, Hipó<span class="mr">xi</span>a, <span class="mr">Te</span>mperatura, Hipo<span class="mr">Ca</span>lemia, Acidose (<span class="mr">H</span>+)</p>
<p class="mac-tip"><b>Dica:</b> é só colocar <b>"Hipo"</b> antes de cada sílaba, <b>com exceção do "Te" de Temperatura</b>.</p></div>`
+causa('Hipovolemia','H',`perda de sangue ou de líquidos (hemorragia, trauma, sangramento digestivo, desidratação), veias colabadas, história de sangramento antes da parada.`,`repor volume rapidamente (cristaloide aquecido e, se houver sangramento, hemocomponentes) e controlar a fonte do sangramento.`)
+causa('Hipóxia','H',`obstrução da via aérea, broncoaspiração, insuficiência respiratória, tubo mal posicionado ou deslocado.`,`garantir via aérea pérvia e ventilação com oxigênio a 100%; considerar via aérea avançada e confirmar a posição do tubo (capnografia, ausculta, expansão do tórax).`)
+causa('Temperatura (hipotermia)','H',`exposição ao frio, afogamento, temperatura central muito baixa.`,`aquecer o paciente (retirar roupas molhadas, mantas térmicas, soluções aquecidas) e manter a RCP; na hipotermia a reanimação costuma ser mais prolongada.`)
+causa('Hipocalemia (e hipercalemia)','H',`insuficiência renal, paciente em diálise, uso de diuréticos, vômitos ou diarreia intensos; alterações no ECG e no exame de potássio.`,`hipercalemia: gluconato de cálcio 10%, insulina com glicose e bicarbonato, conforme protocolo; hipocalemia: reposição de potássio conforme prescrição.`)
+causa('Acidose (H+)','H',`cetoacidose diabética, insuficiência renal, sepse, parada prolongada; confirmada pela gasometria.`,`ventilação adequada e tratamento da causa; bicarbonato de sódio só em situações específicas (como hipercalemia ou intoxicação por antidepressivos tricíclicos), conforme prescrição.`)
+`<h3 class="ht-t">5 Ts</h3>
<div class="macete"><p class="macete-t">Macete</p>
<p class="mac-big"><span class="mr">TEN</span> <span class="mr">TAM</span><span class="mr">TO</span> <span class="mr">TROMBO</span> <span class="mr">TROMBO</span></p>
<p><span class="mr">Ten</span>são no Tórax, <span class="mr">Tam</span>ponamento Cardíaco, <span class="mr">To</span>xicidade, <span class="mr">Trombo</span>se Coronária, <span class="mr">Trombo</span>se Pulmonar</p></div>`
+causa('Tensão no tórax (pneumotórax hipertensivo)','T',`trauma de tórax, ventilação mecânica, punção de acesso central recente; turgência jugular, murmúrio vesicular abolido de um lado, desvio da traqueia.`,`descompressão imediata do tórax com agulha, seguida de drenagem torácica (pelo médico).`)
+causa('Tamponamento cardíaco','T',`trauma no tórax, pós-operatório de cirurgia cardíaca, derrame pericárdico conhecido; turgência jugular; o ultrassom à beira do leito ajuda a confirmar.`,`pericardiocentese (punção do pericárdio, pelo médico) ou abordagem cirúrgica.`)
+causa('Toxicidade (intoxicação)','T',`história de ingestão de medicamentos ou drogas, overdose de opioides, frascos ou cartelas vazias, relato da família.`,`usar o antídoto específico quando houver (ex.: naloxona nos opioides) e acionar o CIATox (0800 722 6001); algumas intoxicações exigem RCP prolongada.`)
+causa('Trombose coronária (infarto)','T',`dor no peito antes da parada, alterações no ECG, fatores de risco cardiovascular.`,`após o retorno da circulação, encaminhar para reperfusão (cateterismo ou trombolítico), conforme protocolo.`)
+causa('Trombose pulmonar (TEP)','T',`imobilização prolongada, pós-operatório, trombose venosa profunda, câncer, uso de anticoncepcional; falta de ar súbita antes da parada.`,`quando o TEP é suspeito ou confirmado, a equipe pode usar trombolítico durante a RCP, conforme protocolo.`);

/* Algoritmo da PCR no adulto — texto do EnfBase com base nas diretrizes da AHA (2020 e atualizações 2025) */
const passo=(n,t,body,cls)=>`<div class="alg-step ${cls||''}"><span class="alg-n">${n}</span><div><b>${t}</b>${body}</div></div>`;
const PCR_ALG=`<p>O algoritmo é o <b>passo a passo</b> que a equipe segue quando encontra um adulto em parada cardiorrespiratória. A ideia é simples: <b>reconhecer rápido, comprimir forte, dar choque quando o ritmo for chocável e procurar a causa</b>. Cada ciclo dura <b>2 minutos</b>.</p>
<div class="alg">`
+passo('1','Segurança e chamado',`<p>Confira se o local é seguro. Chame o paciente e toque nos ombros. Se não responder, <b>peça ajuda</b> (acione o código da PCR) e peça o <b>carrinho de emergência com o desfibrilador</b>.</p>`)
+passo('2','Respira? Tem pulso?',`<p>Olhe o tórax e sinta o <b>pulso central</b> (carotídeo) <b>ao mesmo tempo</b>, por no máximo <b>10 segundos</b>. Se não respira (ou só tem gasping) e não tem pulso: <b>é PCR</b>.</p>`)
+passo('3','Comece a RCP',`<p>Inicie as <b>compressões imediatamente</b>: 30 compressões para 2 ventilações com bolsa-válvula-máscara (Ambu) e oxigênio. Coloque as pás ou eletrodos e o monitor assim que chegarem, sem parar as compressões.</p>`)
+passo('4','Analise o ritmo: é chocável?',`<p>Pare as compressões por poucos segundos só para olhar o monitor. Lembre do macete: <b>TV e FV dão choque</b>.</p>`,'alg-q')
+`<div class="alg-branch">
<div class="alg-col shock"><p class="alg-h">SIM: FV ou TV sem pulso</p>
<ol>
<li><b>Choque</b> (energia indicada pelo fabricante; no bifásico, em geral 120 a 200 J) e volte <b>logo</b> às compressões.</li>
<li><b>RCP por 2 min</b>. Puncione acesso <b>venoso</b> (se não conseguir, <b>intraósseo</b>).</li>
<li>Analise o ritmo. Continua chocável? <b>Novo choque</b>.</li>
<li><b>RCP por 2 min</b> + <b>adrenalina 1 mg</b> (repete a cada 3 a 5 min). Considere via aérea avançada e capnografia.</li>
<li>Analise. Continua chocável? <b>Choque</b>.</li>
<li><b>RCP por 2 min</b> + <b>amiodarona 300 mg</b> (2ª dose de 150 mg) <i>ou</i> lidocaína. Trate as causas (5 Hs e 5 Ts).</li>
</ol></div>
<div class="alg-col noshock"><p class="alg-h">NÃO: AESP ou assistolia</p>
<ol>
<li><b>Adrenalina 1 mg o quanto antes</b> (repete a cada 3 a 5 min).</li>
<li><b>RCP por 2 min</b>. Considere via aérea avançada e capnografia.</li>
<li>Analise o ritmo a cada 2 min. <b>Nunca dê choque</b> em AESP ou assistolia.</li>
<li><b>Procure e trate as causas: 5 Hs e 5 Ts</b>.</li>
<li>Se o ritmo virar FV ou TV, siga para o lado do <b>choque</b>.</li>
</ol></div>
</div>`
+passo('5','Voltou? (RCE)',`<p>Sinais de <b>retorno da circulação espontânea (RCE)</b>: pulso e pressão arterial presentes, aumento brusco do CO<sub>2</sub> expirado na capnografia, ou ondas de pressão na pressão arterial invasiva. Se voltou, inicie os <b>cuidados pós-PCR</b>. Se não, volte ao passo 4.</p>`,'alg-ok')
+`</div>
<h3 class="ht-t">RCP de alta qualidade</h3>
<ul class="alg-list">
<li><b>Ritmo:</b> 100 a 120 compressões por minuto.</li>
<li><b>Profundidade:</b> 5 a 6 cm no adulto, no centro do peito (metade inferior do esterno).</li>
<li><b>Deixe o tórax voltar</b> totalmente entre as compressões (não se apoie).</li>
<li><b>Pare o mínimo possível:</b> pausas de menos de 10 segundos.</li>
<li><b>Troque quem comprime a cada 2 minutos</b> (ou antes, se cansar), aproveitando a checagem do ritmo.</li>
<li><b>Sem via aérea avançada:</b> 30 compressões para 2 ventilações.</li>
<li><b>Com via aérea avançada</b> (tubo): compressões contínuas e <b>1 ventilação a cada 6 segundos</b>.</li>
<li><b>Não ventile demais:</b> só o suficiente para o tórax subir.</li>
<li><b>Capnografia:</b> se o CO<sub>2</sub> expirado estiver abaixo de 10 mmHg, a RCP precisa melhorar.</li>
</ul>
<h3 class="ht-t">Papel da equipe de enfermagem</h3>
<ul class="alg-list">
<li><b>Compressões:</b> revezar a cada 2 minutos.</li>
<li><b>Via aérea:</b> Ambu com oxigênio, aspiração, auxílio na intubação.</li>
<li><b>Acesso e medicações:</b> acesso venoso (ou intraósseo), preparo e administração; após cada medicação, <b>flush de 20 mL de SF</b> e elevar o membro.</li>
<li><b>Tempo e registro:</b> cronometrar os ciclos de 2 min e a adrenalina (3 a 5 min) e anotar horários, ritmos, choques e medicações.</li>
<li><b>Carrinho de emergência:</b> trazer, montar o desfibrilador e conferir o material.</li>
</ul>
<div class="cagada"><p><b>Novidades das diretrizes AHA 2025 para adultos</b></p>
<ol>
<li>Para medicações, a preferência é o <b>acesso venoso</b>; o <b>intraósseo</b> fica para quando o venoso falhar.</li>
<li>A <b>RCP com dispositivos mecânicos</b> (compressor automático) <b>não é recomendada de rotina</b>; pode ser usada em situações específicas, como transporte ou risco para a equipe.</li>
<li>A <b>desfibrilação dupla sequencial</b> e a <b>mudança do vetor das pás</b> na FV que não cede ainda <b>não têm benefício comprovado</b>.</li>
<li>Em mulheres, é aceitável <b>ajustar o sutiã</b> em vez de retirá-lo para colocar as pás, para não atrasar o choque.</li>
<li>No adulto com <b>engasgo grave</b> (obstrução por corpo estranho), fazer ciclos de <b>5 golpes nas costas e 5 compressões abdominais</b> até desobstruir ou a vítima ficar inconsciente.</li>
</ol></div>`;

/* tópicos: [título, descrição, conteúdo (vazio = em breve), aberto] */
const PCR_TOPICS=[
 ['Os 4 ritmos de PCR','Chocáveis e não chocáveis, com o macete para não esquecer.',PCR_INTRO+PCR_GRUPOS,true],
 ['Ritmos chocáveis','Fibrilação ventricular (FV) e taquicardia ventricular sem pulso (TVSP).',PCR_CHOC],
 ['Ritmos não chocáveis','Assistolia (com o Protocolo CAGADA) e atividade elétrica sem pulso (AESP).',PCR_NAOCHOC],
 ['5 Hs e 5 Ts','As causas reversíveis da parada cardíaca, com os macetes Vo Xi Te CaH e TEN TAMTO TROMBO TROMBO.',PCR_HT],
 ['Algoritmo da PCR no adulto','O passo a passo do atendimento, RCP de alta qualidade, papel da enfermagem e novidades da AHA 2025.',PCR_ALG],
 ['Bradiarritmias','Bradicardia sinusal e bloqueios atrioventriculares: sinais de instabilidade e tratamento.',''],
 ['Taquiarritmias','Taquicardia supraventricular, fibrilação e flutter atrial, taquicardia ventricular com pulso.',''],
 ['Medicamentos da PCR','Adrenalina, amiodarona, lidocaína e outros: doses e momentos de uso.',''],
 ['Cuidados pós-PCR','O que fazer depois do retorno da circulação espontânea.','']
];

const ECG_RITMOS=[
 ['tv','Taquicardia Ventricular Sem Pulso (TVSP)','Chocável','Complexos QRS largos, regulares e muito rápidos, sem pulso palpável.'],
 ['fv','Fibrilação Ventricular (FV)','Chocável','Ondas caóticas e irregulares, sem QRS identificável.'],
 ['aesp','Atividade Elétrica Sem Pulso (AESP)','Não chocável','Ritmo organizado no monitor, mas SEM pulso palpável.'],
 ['assist','Assistolia','Não chocável','Linha reta: ausência de atividade elétrica. Confirme pelo Protocolo CAGADA.']
];
const PCR_ECG=`<p>Veja como cada ritmo aparece no monitor (traçados ilustrativos):</p>`+ECG_RITMOS.map(([k,n,t,d])=>`<figure class="ecg-fig"><figcaption><b>${n}</b> <span class="rtag ${t==='Chocável'?'shock':'noshock'}">${t}</span></figcaption>${ecgSvg(k)}<p class="ecg-d">${d}</p></figure>`).join('');
PCR_TOPICS.splice(1,0,['Como os ritmos aparecem no monitor','Traçado de cada ritmo de PCR lado a lado, para reconhecer no monitor.',PCR_ECG]);

/* Quiz da aba PCR e Arritmias: [pergunta, certa, errada1, errada2, errada3, explicação, traçado opcional] */
const PCR_Q=[
['Quais são os ritmos CHOCÁVEIS da PCR?','Fibrilação ventricular e taquicardia ventricular sem pulso','Assistolia e atividade elétrica sem pulso','Fibrilação ventricular e assistolia','AESP e taquicardia ventricular sem pulso','Macete: TV (Tomada Velha) e FV (Fio Velho) dão choque.'],
['Quais são os ritmos NÃO chocáveis da PCR?','Assistolia e atividade elétrica sem pulso (AESP)','Fibrilação ventricular e TVSP','Somente a fibrilação ventricular','Taquicardia ventricular sem pulso e assistolia','Nesses ritmos o tratamento é RCP, adrenalina e busca da causa.'],
['No macete da PCR, "Tomada Velha" lembra qual ritmo?','TV: taquicardia ventricular (sem pulso)','FV: fibrilação ventricular','Assistolia','AESP','TV: Tomada Velha / FV: Fio Velho → dão choque.'],
['No macete da PCR, "Fio Velho" lembra qual ritmo?','FV: fibrilação ventricular','TV: taquicardia ventricular','AESP','Assistolia','TV: Tomada Velha / FV: Fio Velho → dão choque.'],
['O que o macete "Tomada Velha, Fio Velho" quer lembrar?','Que TV e FV dão choque (são chocáveis)','Que TV e FV nunca recebem choque','Que é preciso trocar os cabos do monitor','A dose de adrenalina','Tomada e fio velhos dão choque, assim como TV e FV.'],
['Qual é o ritmo mais comum na parada súbita em adultos?','Fibrilação ventricular','Assistolia','AESP','Bradicardia sinusal','Atividade elétrica caótica e desorganizada nos ventrículos.'],
['O que acontece com o coração na fibrilação ventricular?','O músculo apenas "treme" (fibrila) em vez de contrair, e o débito cardíaco fica nulo','Bate de forma organizada e muito rápida','Fica totalmente parado, sem atividade elétrica','Contrai normalmente, mas sem atividade elétrica','Por isso não há pulso.'],
['Como a fibrilação ventricular aparece no monitor?','Linha ondulada, irregular, sem complexos QRS identificáveis','Linha reta','Complexos QRS largos e regulares em alta frequência','Ritmo organizado com onda P, QRS e T','É o padrão caótico da FV.'],
['Qual a conduta na fibrilação ventricular?','Desfibrilação imediata + RCP + adrenalina + amiodarona','Apenas RCP, sem choque','Atropina e marca-passo','Observar e repetir o ECG','A FV é chocável: o choque deve ser imediato.'],
['Na taquicardia ventricular sem pulso, a frequência costuma ser…','Maior que 180 batimentos por minuto','Menor que 40 batimentos por minuto','Entre 60 e 100 batimentos por minuto','Zero, é uma linha reta','O coração bate organizado, mas rápido demais.'],
['Por que a taquicardia ventricular sem pulso não gera pulso?','Os ventrículos contraem tão rápido que não se enchem de sangue antes da próxima batida','Porque não há atividade elétrica','Porque o coração está parado','Porque o paciente está hipotérmico','Sem enchimento, não há sangue bombeado para o corpo.'],
['Como a TVSP aparece no monitor?','Complexos QRS largos e regulares, em alta frequência','Linha reta','Ondas caóticas sem QRS','Ritmo lento com onda P','É a TV "monomórfica" sem pulso.'],
['Qual a conduta na taquicardia ventricular sem pulso?','Desfibrilação imediata + RCP + adrenalina + amiodarona','NÃO chocar; apenas RCP e adrenalina','Cardioversão sincronizada com o paciente acordado','Adenosina em bolus','Sem pulso, a TV é tratada como a FV: choque.'],
['O que é a assistolia?','Ausência total de atividade elétrica ventricular ("linha reta")','Ritmo organizado sem pulso','Atividade elétrica caótica','Frequência acima de 180 bpm','O coração está parado elétrica e mecanicamente.'],
['Qual a conduta na assistolia?','NÃO desfibrilar: RCP e adrenalina','Desfibrilação imediata','Amiodarona e choque','Cardioversão sincronizada','A assistolia não é chocável.'],
['Por que a assistolia costuma ter prognóstico mais reservado?','Indica que o miocárdio está exausto ou sofreu hipóxia prolongada','Porque é o ritmo mais fácil de reverter','Porque responde sempre ao choque','Porque só ocorre em crianças','Por isso a qualidade da RCP e a busca de causas são essenciais.'],
['Antes de confirmar uma assistolia, o que se deve fazer?','Confirmar em duas derivações diferentes (cabo solto pode simular linha reta)','Dar um choque para testar','Desligar o monitor','Aguardar 10 minutos','É o objetivo do Protocolo CAGADA.'],
['O que significa o Protocolo CAGADA?','Cabos, Ganho e Derivações','Compressão, Adrenalina e Desfibrilação','Cálcio, Glicose e Adrenalina','Carga, Gatilho e Desfibrilador','Serve para confirmar se a linha reta é assistolia de verdade.'],
['No Protocolo CAGADA, para que serve aumentar o GANHO do monitor?','Ver se a "linha reta" não é, na verdade, uma FV fina','Aumentar a energia do choque','Aumentar o volume do alarme','Diminuir a frequência cardíaca','A FV fina pode parecer linha reta; o tratamento é diferente.'],
['No Protocolo CAGADA, o que se verifica em "CA" (Cabos)?','Se os cabos do eletrodo estão bem conectados à pele e ao aparelho','A carga da bateria do desfibrilador','O cateter venoso central','A cânula de oxigênio','Cabo solto pode dar uma falsa linha reta.'],
['No Protocolo CAGADA, o que se faz em "DA" (Derivações)?','Muda-se a derivação do monitor (ex.: D1, D2, D3) para ver se há atividade elétrica em outro ponto','Desfibrila-se o paciente','Dá-se adrenalina','Desliga-se o monitor','Confirma a assistolia em mais de uma derivação.'],
['Qual o objetivo do Protocolo CAGADA?','Evitar choque desnecessário e perda de tempo, confirmando se é assistolia verdadeira','Calcular a dose de adrenalina','Escolher o tamanho do tubo','Medir a pressão arterial','Linha reta pode ser erro técnico.'],
['O que é a atividade elétrica sem pulso (AESP)?','Ritmo elétrico organizado no monitor que não gera pulso palpável (exceto FV e TV)','Ausência de atividade elétrica','Atividade elétrica caótica','Taquicardia com pulso','O sistema elétrico funciona, mas o coração não bombeia.'],
['Na AESP, o que é fundamental investigar?','As causas reversíveis: 5 Hs e 5 Ts','Apenas a glicemia','O tipo sanguíneo','A frequência respiratória','Ex.: hipovolemia, hipóxia, tamponamento cardíaco.'],
['Qual a conduta na AESP?','NÃO chocar: RCP, adrenalina e tratar a causa base','Desfibrilação imediata','Amiodarona e choque','Cardioversão sincronizada','A AESP não é chocável.'],
['Qual destas é uma causa possível de AESP?','Hemorragia grave (hipovolemia)','Ritmo sinusal normal','Febre baixa','Hipertensão leve','Sem sangue suficiente, o coração não consegue bombear.'],
['Qual medicamento aparece na conduta de TODOS os 4 ritmos de PCR?','Adrenalina','Amiodarona','Atropina','Adenosina','A amiodarona entra só nos ritmos chocáveis.'],
['Em quais ritmos de PCR a amiodarona faz parte da conduta?','Nos chocáveis: FV e TVSP','Na assistolia e na AESP','Em todos os ritmos','Em nenhum ritmo','Ela é usada nos ritmos que recebem choque.'],
['Qual ritmo de PCR é este?','Fibrilação ventricular','Assistolia','Taquicardia ventricular sem pulso','AESP','Ondas caóticas, irregulares, sem QRS identificável.','fv'],
['Qual ritmo de PCR é este?','Taquicardia ventricular sem pulso','Fibrilação ventricular','AESP','Assistolia','QRS largos, regulares e muito rápidos.','tv'],
['Qual ritmo de PCR é este?','Assistolia','Fibrilação ventricular','AESP','Taquicardia ventricular sem pulso','Linha reta. Lembre-se de confirmar pelo Protocolo CAGADA.','assist'],
['O paciente não tem pulso e o monitor mostra este traçado. Qual o ritmo?','AESP (atividade elétrica sem pulso)','Ritmo sinusal normal, sem necessidade de RCP','Fibrilação ventricular','Taquicardia ventricular sem pulso','Ritmo organizado sem pulso é AESP: RCP, adrenalina e tratar a causa.','aesp'],
['Este ritmo, em um paciente sem pulso, deve receber choque?','Sim: é fibrilação ventricular, ritmo chocável','Não: é assistolia','Não: é AESP','Não: nunca se dá choque na PCR','Desfibrilação imediata + RCP.','fv'],
['Este ritmo deve receber choque?','Não: é assistolia, ritmo não chocável','Sim: é fibrilação ventricular','Sim: é TV sem pulso','Sim, sempre que não houver pulso','Na assistolia: RCP e adrenalina, sem choque.','assist'],
['Paciente sem pulso com este traçado no monitor. Qual a conduta?','Desfibrilação imediata + RCP + adrenalina + amiodarona','RCP e adrenalina, sem choque','Atropina','Aguardar o ritmo melhorar','É TV sem pulso: ritmo chocável.','tv'],
['O que são os 5 Hs e 5 Ts?','As causas reversíveis da parada cardiorrespiratória','Os ritmos chocáveis','As doses de adrenalina','Os passos do Protocolo CAGADA','Devem ser procurados e tratados durante a RCP.'],
['Em quais ritmos é especialmente importante procurar os 5 Hs e 5 Ts?','Nos não chocáveis: AESP e assistolia','Só na fibrilação ventricular','Só na taquicardia ventricular sem pulso','Em nenhum ritmo','Sem tratar a causa, o coração dificilmente volta.'],
['No macete "Vo Xi Te CaH", o que significa "Vo"?','Hipovolemia','Hipóxia','Volume de ar corrente','Vômito','Regra: coloque "Hipo" antes: Hipo + Volemia.'],
['No macete "Vo Xi Te CaH", o que significa "Xi"?','Hipóxia','Hipovolemia','Toxicidade','Hipoglicemia','Hipo + xia = Hipóxia.'],
['No macete "Vo Xi Te CaH", o que significa "Te"?','Temperatura (hipotermia)','Tamponamento','Tensão no tórax','Tétano','É a exceção da regra do "Hipo".'],
['No macete "Vo Xi Te CaH", o que significa "Ca"?','Hipocalemia (alteração do potássio)','Hipocalcemia apenas','Cateter','Câncer','Hipo + Calemia. A hipercalemia também é causa.'],
['No macete "Vo Xi Te CaH", o que significa o "H"?','Acidose (íons H+)','Hemorragia','Hipertensão','Hiperglicemia','O H+ é o hidrogênio da acidose.'],
['Qual a regra do macete dos 5 Hs?','Colocar "Hipo" antes de cada sílaba, com exceção do "Te" de Temperatura','Colocar "Hiper" antes de tudo','Ler de trás para frente','Trocar o H por T','Vo → Hipovolemia; Xi → Hipóxia; Ca → Hipocalemia.'],
['No macete "TEN TAMTO TROMBO TROMBO", o que significa "TEN"?','Tensão no tórax (pneumotórax hipertensivo)','Tamponamento cardíaco','Temperatura','Tétano','"Ten" de Tensão.'],
['No macete "TEN TAMTO TROMBO TROMBO", o que significa "TAMTO"?','Tamponamento cardíaco e Toxicidade','Taquicardia e Torsades','Tensão e Temperatura','Tamponamento e Trombose','TAM = Tamponamento; TO = Toxicidade.'],
['Por que "TROMBO" aparece duas vezes no macete dos 5 Ts?','Trombose coronária e trombose pulmonar','Para lembrar duas doses de trombolítico','Porque é a causa mais rara','Por erro de digitação','Infarto e TEP.'],
['Quais são os 5 Ts?','Tensão no tórax, tamponamento, toxicidade, trombose coronária e trombose pulmonar','Taquicardia, temperatura, tétano, tórax e trauma','Tosse, tremor, taquipneia, tontura e torpor','Tubo, traqueia, tórax, temperatura e tônus','Macete: TEN TAMTO TROMBO TROMBO.'],
['Quais são os 5 Hs?','Hipovolemia, hipóxia, temperatura (hipotermia), hipocalemia e acidose (H+)','Hipertensão, hiperglicemia, hipertermia, hemorragia e hepatite','Hipoglicemia, hipotensão, hérnia, hidrocefalia e herpes','Hemólise, hematúria, hemoptise, hematêmese e hipóxia','Macete: Vo Xi Te CaH.'],
['Qual a conduta na hipovolemia durante a PCR?','Repor volume rapidamente e controlar o sangramento','Restringir líquidos','Dar diurético','Aplicar choque','Cristaloide e, se sangramento, hemocomponentes.'],
['Qual a conduta na hipóxia durante a PCR?','Garantir via aérea e ventilar com oxigênio a 100%','Reduzir o oxigênio','Dar adenosina','Esperar o paciente acordar','Confirmar a posição do tubo também é essencial.'],
['Qual a conduta na hipotermia durante a PCR?','Aquecer o paciente e manter a RCP','Resfriar ainda mais','Suspender a RCP logo','Dar diurético','A RCP costuma ser mais prolongada.'],
['Na PCR por hipercalemia, qual medicamento protege o coração?','Gluconato de cálcio 10%','Cloreto de potássio','Atropina','Furosemida em bolus','Também se usa insulina com glicose e bicarbonato.'],
['Qual sinal sugere pneumotórax hipertensivo (tensão no tórax)?','Turgência jugular, murmúrio abolido de um lado e desvio da traqueia','Febre e tosse','Pupilas pequenas','Abdome distendido','Tratamento: descompressão com agulha e drenagem.'],
['Qual o tratamento do pneumotórax hipertensivo?','Descompressão do tórax com agulha e drenagem torácica','Pericardiocentese','Trombolítico','Bicarbonato','É feito pelo médico, com urgência.'],
['Qual o tratamento do tamponamento cardíaco?','Pericardiocentese','Drenagem do tórax','Trombolítico','Desfibrilação','Punção do pericárdio para retirar o líquido.'],
['Na PCR por intoxicação por opioides, qual antídoto pode ser usado?','Naloxona','Flumazenil','Atropina','Vitamina K','Acione também o CIATox.'],
['Na PCR por TEP (trombose pulmonar) suspeita ou confirmada, o que a equipe pode usar durante a RCP?','Trombolítico, conforme protocolo','Heparina SC apenas','Furosemida','Nenhum medicamento','O trombolítico pode dissolver o trombo pulmonar.'],
['Qual fator aumenta o risco de PCR por trombose pulmonar (TEP)?','Imobilização prolongada e pós-operatório','Hidratação adequada','Caminhar após cirurgia','Ter pressão normal','Também trombose venosa profunda, câncer e anticoncepcional.'],
['Qual o primeiro passo ao encontrar um adulto que não responde?','Garantir a segurança do local, chamar ajuda e pedir o desfibrilador','Fazer acesso venoso','Dar adrenalina','Intubar imediatamente','Sem ajuda e sem desfibrilador, a chance de sobrevida cai.'],
['Por quanto tempo, no máximo, se checa respiração e pulso na suspeita de PCR?','10 segundos','1 minuto','30 segundos','5 minutos','Respiração e pulso são checados ao mesmo tempo.'],
['Onde se checa o pulso no adulto em suspeita de PCR?','Pulso central (carotídeo)','Pulso radial','Pulso pedioso','Na ponta do dedo','O pulso central é o mais confiável.'],
['Qual a relação compressão-ventilação no adulto sem via aérea avançada?','30:2','15:2','5:1','30:5','Com via aérea avançada, compressões contínuas e 1 ventilação a cada 6 s.'],
['Qual a frequência das compressões na RCP de alta qualidade?','100 a 120 por minuto','60 a 80 por minuto','140 a 160 por minuto','40 por minuto','Ritmo rápido e constante.'],
['Qual a profundidade das compressões no adulto?','5 a 6 cm','1 a 2 cm','8 a 10 cm','Quanto mais fundo, melhor, sem limite','E deixar o tórax voltar totalmente.'],
['Quanto tempo dura cada ciclo de RCP entre as checagens de ritmo?','2 minutos','30 segundos','5 minutos','10 minutos','Ao fim de cada ciclo, analisa-se o ritmo e troca-se quem comprime.'],
['De quanto em quanto tempo se deve trocar a pessoa que faz as compressões?','A cada 2 minutos (ou antes, se cansar)','A cada 10 minutos','Só no fim da RCP','Nunca','O cansaço reduz a qualidade das compressões.'],
['Com via aérea avançada (tubo), como fica a ventilação na RCP?','Compressões contínuas e 1 ventilação a cada 6 segundos','30:2 com pausas','1 ventilação a cada 30 segundos','Sem ventilação','Cerca de 10 ventilações por minuto.'],
['Na PCR em ritmo chocável, quando se faz a adrenalina?','Após o 2º choque, a cada 3 a 5 minutos','Antes do primeiro choque','Só depois de 30 minutos','Nunca','No ritmo chocável, o choque vem primeiro.'],
['Na PCR em ritmo NÃO chocável, quando se faz a adrenalina?','O quanto antes, e repetir a cada 3 a 5 minutos','Só após o 3º choque','Nunca','Só se o ritmo virar FV','Na AESP e na assistolia não há choque.'],
['Qual a dose de adrenalina na PCR do adulto?','1 mg IV ou IO a cada 3 a 5 minutos','10 mg em bolus único','0,1 mg a cada 30 minutos','1 g a cada hora','Seguida de flush de SF e elevação do membro.'],
['Qual a primeira dose de amiodarona na FV/TV sem pulso que não cede?','300 mg','150 mg','30 mg','1 g','A segunda dose é de 150 mg.'],
['Qual a segunda dose de amiodarona na PCR?','150 mg','300 mg','600 mg','50 mg','A primeira é de 300 mg.'],
['Qual a alternativa à amiodarona na FV/TV sem pulso refratária?','Lidocaína','Atropina','Adenosina','Dopamina','A lidocaína também é antiarrítmico.'],
['Qual sinal da capnografia indica que a RCP precisa melhorar?','CO2 expirado abaixo de 10 mmHg','CO2 expirado de 40 mmHg','Saturação de 100%','Pressão arterial alta','Compressões melhores aumentam o CO2 expirado.'],
['Qual sinal sugere retorno da circulação espontânea (RCE)?','Aumento brusco do CO2 expirado na capnografia','Queda do CO2 expirado para zero','Pupilas dilatadas','Linha reta no monitor','Também: pulso e pressão arterial presentes.'],
['Segundo as diretrizes AHA 2025, qual acesso é preferido para medicações na PCR?','Venoso; o intraósseo fica para quando o venoso falhar','Intraósseo sempre primeiro','Intramuscular','Pela cânula traqueal','Acesso venoso primeiro.'],
['Segundo a AHA 2025, a RCP com dispositivo mecânico (compressor automático) deve ser…','Evitada de rotina; usada só em situações específicas','Usada em todos os pacientes','Proibida sempre','Usada só em crianças','Não houve diferença de sobrevida em relação à RCP manual.'],
['Segundo a AHA 2025, o que se pode fazer com o sutiã da mulher em PCR?','Ajustar a posição em vez de retirá-lo, para colocar as pás','Nunca mexer, mesmo que atrapalhe as pás','Sempre retirar antes de iniciar as compressões','Desfibrilar sobre o sutiã com aro','O objetivo é não atrasar o choque.'],
['Após cada medicação na PCR, o que a enfermagem deve fazer?','Flush de 20 mL de SF e elevar o membro','Esperar 10 minutos','Aplicar gelo no local','Nada','Ajuda o medicamento a chegar à circulação central.'],
['No adulto com engasgo grave consciente (AHA 2025), qual a manobra?','Ciclos de 5 golpes nas costas e 5 compressões abdominais','Só compressões abdominais','Só água para beber','Deitar e esperar','Até desobstruir ou a vítima ficar inconsciente.'],
['Ao analisar o ritmo, por quanto tempo as compressões podem parar?','O mínimo possível, menos de 10 segundos','1 minuto','Até o médico chegar','30 segundos','Cada pausa reduz o fluxo de sangue para o cérebro e o coração.']
];
