/* Conteúdo da aba PCR e Arritmias. Base: resumo de Thiago Moreira Chaves. */
/* Traçados ilustrativos de ECG (desenhados para o EnfBase, fora de escala real). */
function ecgSvg(kind,mon){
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
  /* ritmos com pulso: P = ondas P, Q = QRS (início), w = largura do QRS, tl = onda T */
  const mk=(P,Q,o)=>{o=o||{};const w=o.w||1,ta=o.ta==null?10:o.ta,t0=o.t0||28,tl=o.tl||28;
    for(let x=0;x<=W;x+=2){let y=B+(o.base?o.base(x):0);
      P.forEach(p=>{const d=x-p;if(d>0&&d<18)y-=6*Math.sin(Math.PI*d/18)});
      Q.forEach(q=>{const d=(x-q)/w;
        if(d>=0&&d<4)y+=d*2;else if(d>=4&&d<9)y+=8-(d-4)*9;else if(d>=9&&d<14)y+=-37+(d-9)*10;else if(d>=14&&d<17)y+=13-(d-14)*4.3;
        const e=x-q-(w-1)*12;if(e>t0&&e<t0+tl)y-=ta*Math.sin(Math.PI*(e-t0)/tl)});
      pts.push([x,y])}};
  const seq=(a,step,n)=>Array.from({length:n},(_,i)=>a+i*step);
  if(kind==='brad'){const Q=seq(40,190,4);mk(Q.map(q=>q-26),Q)}
  if(kind==='bav3'){mk(seq(5,72,9),seq(70,200,3),{w:2.2,ta:-9,t0:40,tl:40})}
  if(kind==='bav2'){const P=seq(10,80,8);mk(P,P.filter((_,i)=>i%3!==2).map(p=>p+30))}
  if(kind==='tsv'){mk([],seq(10,42,15),{ta:5,t0:18,tl:14})}
  if(kind==='fa'){const Q=[];let q=12;let i=0;while(q<W){Q.push(q);q+=48+Math.floor(rnd(i++ +3)*52)}
    mk([],Q,{ta:6,t0:22,tl:20,base:x=>2.2*Math.sin(x/3.1+rnd(Math.floor(x/9))*3)+1.4*Math.sin(x/1.9)})}
  if(kind==='flutter'){mk([],seq(30,100,6),{ta:0,base:x=>{const ph=(x%25)/25;return ph<0.8?-7+ph/0.8*12:5-(ph-0.8)/0.2*12}})}
  if(kind==='sinus'||kind==='inv'){const Q=seq(40,125,5);mk(Q.map(q=>q-26),Q);
    if(kind==='inv')pts=pts.map(([x,y])=>[x,2*B-y+(rnd(x)-0.5)*9+5*Math.sin(x/13)])}
  if(kind==='tvp'){for(let x=0;x<=W;x+=2){const ph=(x%44)/44;pts.push([x,B-26*Math.sin(2*Math.PI*ph)*(Math.sin(2*Math.PI*ph)>0?1:0.8)])}}
  if(kind==='tdp'){for(let x=0;x<=W;x+=2){const env=0.35+0.65*Math.abs(Math.sin(Math.PI*x/300));pts.push([x,B-30*env*Math.sin(2*Math.PI*x/26)])}}
  const path='M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');
  if(mon)return `<svg class="ecg mon" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Traçado no monitor"><rect width="${W}" height="${H}" fill="#06140e"/><path d="${'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')}" fill="none" stroke="#3ef07a" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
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

const ritmo=(nome,tag,campos,tr)=>`<div class="ritmo"><h4>${nome}${tag?` <span class="rtag ${(tag==='Chocável'||tag==='Alto risco')?'shock':'noshock'}">${tag}</span>`:''}</h4>${tr?ecgSvg(tr):''}${campos.map(([k,v])=>`<p><b>${k}:</b> ${v}</p>`).join('')}</div>`;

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

/* ===== Arritmias com pulso, medicamentos e pós-PCR =====
   Base: diretrizes AHA 2025 (Partes 9 e 11, Circulation) e ERC 2025 (Resuscitation),
   escritas com texto próprio do EnfBase. Valores para estudo: siga o protocolo da instituição. */
const fonte=t=>`<p class="pcr-fonte">${t}</p>`;
const INSTAVEL=`<div class="macete"><p class="macete-t"><b>Macete dos 4 Ds: sinais de instabilidade</b></p>
<p><span class="mr">D</span>or no peito (dor torácica isquêmica)</p>
<p><span class="mr">D</span>ispneia (falta de ar, congestão, edema agudo de pulmão)</p>
<p><span class="mr">D</span>iminuição da consciência (confusão, sonolência, desmaio)</p>
<p><span class="mr">D</span>iminuição da pressão (hipotensão, sinais de choque: pele fria, pegajosa, enchimento lento)</p>
<p style="margin-top:8px!important;font-size:15px">Se a arritmia está causando <b>qualquer um dos 4 Ds</b>, o paciente está <b>instável</b> e precisa de tratamento <b>imediato</b>.</p></div>`;

const PCR_BRADI=`<p><b>Bradicardia</b> é a frequência cardíaca <b>abaixo de 50 bpm</b> (no contexto do algoritmo). Nem toda bradicardia é perigosa: atletas e pessoas dormindo podem ter FC baixa sem problema. A pergunta que importa é: <b>essa FC baixa está causando sintomas?</b></p>
<p>Antes de tudo: <b>trate a causa</b>. Hipóxia é causa comum de bradicardia, então avalie a via aérea, ofereça O<sub>2</sub> se a SpO<sub>2</sub> estiver baixa, monitore, pegue acesso venoso e faça ECG de 12 derivações. Pense também em remédios (betabloqueador, digoxina, bloqueador de canal de cálcio), hipercalemia e infarto.</p>
<h3 class="ht-t">Tipos principais</h3>`
+ritmo('Bradicardia sinusal','',[
 ['Como é','Ritmo normal, com onda P antes de cada QRS, só que <b>lento</b> (menos de 50 a 60 bpm).'],
 ['Gravidade','Geralmente benigna; preocupa quando há sintomas.']],'brad')
+ritmo('BAV de 1º grau','',[
 ['Como é','Todas as ondas P passam para os ventrículos, mas <b>com atraso</b>: intervalo PR maior que 200 ms (5 quadradinhos).'],
 ['Gravidade','Benigno na maioria das vezes; só observar.']])
+ritmo('BAV de 2º grau Mobitz I (Wenckebach)','',[
 ['Como é','O PR vai <b>aumentando a cada batimento</b> até que uma onda P <b>não conduz</b> (fica sem QRS). Depois o ciclo recomeça.'],
 ['Gravidade','Costuma ser benigno e responder à atropina.']])
+ritmo('BAV de 2º grau Mobitz II','Alto risco',[
 ['Como é','O PR é <b>sempre igual</b>, mas de repente uma onda P <b>não conduz</b>, sem aviso.'],
 ['Gravidade','<b>Perigoso</b>: pode evoluir para BAV total. A atropina muitas vezes não funciona; prepare o <b>marca-passo</b>.']],'bav2')
+ritmo('BAV de 3º grau (BAV total)','Alto risco',[
 ['Como é','Átrios e ventrículos batem <b>cada um no seu ritmo</b>: as ondas P não têm relação com os QRS. O QRS costuma ser largo e a FC muito baixa (30 a 40 bpm).'],
 ['Gravidade','<b>Grave</b>. Atropina geralmente não resolve; precisa de <b>marca-passo</b>.']],'bav3')
+`<h3 class="ht-t">É estável ou instável?</h3>`+INSTAVEL
+`<h3 class="ht-t">Tratamento da bradicardia com pulso (adulto)</h3><div class="alg">`
+passo('1','Avalie e dê suporte',`<p>Via aérea, O<sub>2</sub> se hipoxemia, monitor cardíaco, oxímetro, PA, acesso venoso e ECG de 12 derivações. Procure e trate a causa.</p>`)
+passo('2','Tem sinais de instabilidade (4 Ds)?',`<p><b>Não:</b> observe, monitore e investigue (consulte o cardiologista). <b>Sim:</b> siga para o tratamento abaixo.</p>`,'alg-q')
+passo('3','Atropina',`<p><b>1 mg IV em bolus</b>, repetindo a cada <b>3 a 5 minutos</b>, até a <b>dose máxima de 3 mg</b>. Pode não funcionar no BAV de alto grau (Mobitz II e BAV total) e no coração transplantado: <b>não atrase o marca-passo</b> por causa dela.</p>`)
+passo('4','Atropina não resolveu?',`<p>Escolha uma das opções:</p><ul class="alg-list">
<li><b>Marca-passo transcutâneo</b> (pelas pás do desfibrilador);</li>
<li><b>Dopamina</b> em bomba de infusão: 5 a 20 mcg/kg/min;</li>
<li><b>Adrenalina</b> em bomba de infusão: 2 a 10 mcg/min.</li></ul>`)
+passo('5','Ainda sem resposta',`<p>Chame o especialista. Se as medicações não funcionarem, é aceitável o <b>marca-passo transvenoso</b> (AHA 2025).</p>`,'alg-ok')
+`</div>
<h3 class="ht-t">Cuidados de enfermagem no marca-passo transcutâneo</h3>
<ul class="alg-list">
<li>Explique ao paciente: o estímulo <b>dói</b>. Solicite <b>analgesia e sedação</b> ao médico, se o paciente estiver consciente.</li>
<li>Coloque as pás conforme o fabricante (em geral anterior e posterior), com a pele seca e sem pelos em excesso.</li>
<li>Confira a <b>captura elétrica</b> (cada espícula seguida de um QRS largo) e a <b>captura mecânica</b> (pulso de verdade).</li>
<li>Palpe o pulso <b>femoral</b>: a contração do músculo do pescoço pode enganar no carotídeo.</li>
<li>Monitore PA, nível de consciência e a pele sob as pás (risco de queimadura).</li>
</ul>`
+fonte('Fontes: AHA 2025, Parte 9 (Suporte Avançado de Vida no Adulto) e ERC 2025 (Suporte Avançado de Vida). Doses para adultos; siga sempre a prescrição e o protocolo da instituição.');

const PCR_TAQUI=`<p><b>Taquicardia</b> é a frequência cardíaca <b>acima de 100 bpm</b>. Quando passa de <b>150 bpm</b>, é mais provável que a própria arritmia esteja causando os sintomas. Se a FC está alta por <b>febre, dor, ansiedade ou sangramento</b> (taquicardia sinusal), trate a causa, e não a FC.</p>
<p>Aqui o paciente <b>tem pulso</b>. Se não tiver pulso, é PCR: siga o algoritmo da PCR (TV sem pulso e FV levam choque).</p>
<h3 class="ht-t">Tipos principais</h3>`
+ritmo('Taquicardia supraventricular (TSV)','QRS estreito e regular',[
 ['Como é','FC muito alta (geralmente 150 a 250 bpm), <b>regular</b>, QRS estreito, ondas P difíceis de ver.'],
 ['Pista','Começa e termina de repente; o paciente sente o coração "disparar".']],'tsv')
+ritmo('Fibrilação atrial (FA)','QRS estreito e irregular',[
 ['Como é','Ritmo <b>irregularmente irregular</b>, <b>sem ondas P</b>; a linha de base treme.'],
 ['Pista','Risco de formar <b>coágulos</b> no átrio e causar AVC.']],'fa')
+ritmo('Flutter atrial','QRS estreito',[
 ['Como é','Ondas em <b>"dente de serra"</b> entre os QRS; o ritmo costuma ser regular (por exemplo, 1 QRS a cada 2, 3 ou 4 ondas).']],'flutter')
+ritmo('Taquicardia ventricular (TV) com pulso','QRS largo',[
 ['Como é','QRS <b>largo</b> (maior que 120 ms), rápido e regular (TV monomórfica).'],
 ['Pista','Pode virar TV sem pulso ou FV a qualquer momento: <b>pás prontas</b>.']],'tvp')
+ritmo('Torsades de pointes','QRS largo polimórfico',[
 ['Como é','TV <b>polimórfica</b>: os QRS "giram" em torno da linha, ora maiores, ora menores.'],
 ['Pista','Ligada a <b>QT longo</b> (remédios, hipomagnesemia, hipocalemia). Trata com <b>sulfato de magnésio</b>.']],'tdp')
+`<h3 class="ht-t">É estável ou instável?</h3>`+INSTAVEL
+`<h3 class="ht-t">Tratamento da taquicardia com pulso (adulto)</h3><div class="alg">`
+passo('1','Avalie e dê suporte',`<p>Via aérea, O<sub>2</sub> se hipoxemia, monitor, oxímetro, PA, acesso venoso e ECG de 12 derivações (se não atrasar o tratamento). Procure a causa.</p>`)
+passo('2','Tem sinais de instabilidade (4 Ds)?','','alg-q')
+`<div class="alg-branch">
<div class="alg-col shock"><p class="alg-h">INSTÁVEL: cardioversão sincronizada</p>
<ol>
<li>Se o paciente estiver consciente, <b>sedação</b> (sem atrasar se estiver muito grave).</li>
<li>Ligue o botão <b>SINC</b> (sincronizar) no desfibrilador: o choque sai junto com o QRS, e não na onda T.</li>
<li>Energias de referência (bifásico; siga o fabricante):
<ul><li>QRS estreito regular (TSV, flutter): <b>50 a 100 J</b>;</li>
<li>Fibrilação atrial: <b>200 J ou mais</b> (AHA 2025);</li>
<li>QRS largo regular (TV monomórfica): <b>100 J</b>.</li></ul></li>
<li>Se não reverter, aumente a energia no próximo choque.</li>
<li><b>TV polimórfica instável</b> (como torsades): o aparelho não consegue sincronizar, então é <b>desfibrilação</b> (choque não sincronizado).</li>
</ol></div>
<div class="alg-col noshock"><p class="alg-h">ESTÁVEL: avalie o QRS</p>
<ol>
<li><b>QRS estreito e regular (TSV):</b> <b>manobra vagal</b> (por exemplo, a manobra de Valsalva modificada); se não reverter, <b>adenosina 6 mg</b> IV rápida, seguida de <b>flush de 20 mL de SF</b>; se precisar, <b>12 mg</b>.</li>
<li><b>QRS estreito e irregular (FA):</b> controle da FC com medicação prescrita (betabloqueador ou bloqueador de canal de cálcio) e avaliação do risco de AVC.</li>
<li><b>QRS largo:</b> chame o especialista. Antiarrítmico, como <b>amiodarona 150 mg em 10 minutos</b>. A adenosina só é considerada se o QRS largo for regular e monomórfico.</li>
<li><b>Torsades:</b> <b>sulfato de magnésio</b> IV e correção de potássio e de remédios que aumentam o QT.</li>
</ol></div>
</div></div>
<h3 class="ht-t">Cuidados de enfermagem</h3>
<ul class="alg-list">
<li><b>Adenosina</b> age em segundos e dura muito pouco: use acesso <b>calibroso e próximo do coração</b> (antecubital), injete <b>rápido</b> e logo após faça o flush de 20 mL de SF (técnica das duas seringas ou torneirinha).</li>
<li>Avise o paciente: a adenosina pode causar <b>sensação de morte iminente</b>, aperto no peito e rubor por alguns segundos. Deixe o monitor <b>registrando</b> (pode haver pausa breve no ritmo).</li>
<li>Na cardioversão: confira se o <b>SINC está ligado</b> antes de cada choque (em muitos aparelhos ele desliga sozinho após o choque).</li>
<li>Antes de qualquer choque: <b>"Afastem-se"</b> e confira que ninguém está encostado no paciente nem na cama; retire o O<sub>2</sub> de perto do tórax.</li>
<li>Após a reversão: monitore o ritmo, PA, nível de consciência e faça um novo ECG de 12 derivações.</li>
</ul>`
+fonte('Fontes: AHA 2025, Parte 9 (Suporte Avançado de Vida no Adulto) e ERC 2025 (Suporte Avançado de Vida). Doses e energias para adultos; siga sempre a prescrição, o fabricante do desfibrilador e o protocolo da instituição.');

const droga=(nome,tag,campos)=>ritmo(nome,'',campos).replace('</h4>',` <span class="rtag noshock">${tag}</span></h4>`);
const PCR_MEDS=`<p>Na PCR, os medicamentos <b>ajudam, mas não substituem</b> a RCP de alta qualidade e o choque nos ritmos chocáveis. Todos são feitos por via <b>venosa</b> (preferida) ou <b>intraóssea</b>, em <b>bolus</b>, e cada dose deve ser seguida de <b>flush de 20 mL de SF e elevação do membro</b>.</p>`
+droga('Adrenalina (epinefrina)','Todos os ritmos',[
 ['Dose','<b>1 mg IV/IO</b> a cada <b>3 a 5 minutos</b> (na prática, a cada 2 ciclos de RCP).'],
 ['Quando','<b>AESP e assistolia:</b> o mais cedo possível. <b>FV e TV sem pulso:</b> depois que os primeiros choques não resolverem (em geral após o 2º choque).'],
 ['Para quê','Contrai os vasos e aumenta a pressão durante as compressões, levando mais sangue ao coração e ao cérebro.'],
 ['Apresentação comum','Ampola de 1 mg/mL (1:1.000).']])
+droga('Amiodarona','FV e TV sem pulso',[
 ['Dose','<b>1ª dose: 300 mg</b> em bolus. <b>2ª dose: 150 mg</b>.'],
 ['Quando','FV ou TV sem pulso que <b>continua depois dos choques</b> (em geral após o 3º choque).'],
 ['Apresentação comum','Ampola de 150 mg/3 mL (300 mg = 2 ampolas). Diluição conforme o protocolo da instituição.']])
+droga('Lidocaína','Alternativa à amiodarona',[
 ['Dose','<b>1 a 1,5 mg/kg</b>; depois <b>0,5 a 0,75 mg/kg</b>, até no máximo 3 mg/kg.'],
 ['Quando','No lugar da amiodarona, na FV ou TV sem pulso que não cede com os choques.']])
+droga('Sulfato de magnésio','Só em torsades',[
 ['Dose','<b>1 a 2 g IV</b> (diluído).'],
 ['Quando','Apenas na <b>torsades de pointes</b> (TV polimórfica com QT longo) ou se houver hipomagnesemia. <b>Não é de rotina</b> na PCR.']])
+`<h3 class="ht-t">Não são de rotina na PCR</h3>
<ul class="alg-list">
<li><b>Bicarbonato de sódio:</b> só em situações específicas, como <b>hipercalemia</b> grave ou intoxicação por <b>antidepressivo tricíclico</b>.</li>
<li><b>Cálcio</b> (gluconato ou cloreto): só em <b>hipercalemia</b>, hipocalcemia ou intoxicação por bloqueador de canal de cálcio.</li>
<li><b>Vasopressina:</b> não traz vantagem sobre a adrenalina e <b>saiu do algoritmo</b>.</li>
<li><b>Atropina:</b> <b>não é usada na PCR</b> (nem na assistolia, nem na AESP). Ela é para <b>bradicardia com pulso</b>.</li>
<li><b>Trombolítico</b> (alteplase, tenecteplase): considerar quando a causa suspeita ou confirmada é <b>embolia pulmonar</b>.</li>
</ul>
<div class="macete"><p class="macete-t"><b>Resumo rápido</b></p>
<p><span class="mr">A</span>drenalina: 1 mg a cada 3 a 5 min, em <b>todos</b> os ritmos.</p>
<p><span class="mr">A</span>miodarona: <b>300</b> mg, depois <b>150</b> mg, só nos <b>chocáveis</b>.</p>
<p><span class="mr">L</span>idocaína: 1 a 1,5 mg/kg, alternativa à amiodarona.</p>
<p><span class="mr">M</span>agnésio: 1 a 2 g, só na <b>torsades</b>.</p></div>
<h3 class="ht-t">Cuidados de enfermagem</h3>
<ul class="alg-list">
<li>Prepare as seringas já identificadas (nome e dose) e deixe a próxima adrenalina pronta.</li>
<li>Faça o <b>flush de 20 mL de SF</b> e <b>eleve o membro</b> por 10 a 20 segundos após cada dose.</li>
<li><b>Cronometre</b> a adrenalina (3 a 5 min) e anote horário, dose e via de cada medicação.</li>
<li>Confirme a dose em voz alta com quem prescreveu (<b>comunicação em alça fechada</b>): "Adrenalina 1 mg feita às 10h32".</li>
<li>Nunca dê medicação pela cânula traqueal se houver acesso venoso ou intraósseo.</li>
</ul>`
+fonte('Fontes: AHA 2025, Parte 9 (Suporte Avançado de Vida no Adulto) e ERC 2025 (Suporte Avançado de Vida). Doses para adultos; siga sempre a prescrição e o protocolo da instituição.');

const PCR_POS=`<p>O <b>retorno da circulação espontânea (RCE)</b> não é o fim do atendimento. Depois da PCR, o corpo passa pela <b>síndrome pós-PCR</b>: o cérebro, o coração e os outros órgãos sofreram com a falta de oxigênio e podem piorar nas horas seguintes. Os cuidados a seguir aumentam a chance de o paciente sobreviver <b>com o cérebro preservado</b>.</p>
<div class="alg">`
+passo('1','Via aérea e respiração',`<p>Garanta a via aérea (intubação, se necessário) e confirme a posição do tubo com <b>capnografia</b>.</p><ul class="alg-list">
<li><b>SpO<sub>2</sub> entre 92% e 98%</b>: evite tanto a falta quanto o excesso de oxigênio.</li>
<li><b>PaCO<sub>2</sub> entre 35 e 45 mmHg</b> (ventilação normal; não hiperventilar).</li></ul>`)
+passo('2','Pressão e circulação',`<p>Evite a hipotensão: mantenha a <b>PAM em pelo menos 65 mmHg</b> (e a PA sistólica acima de 90 mmHg), com soro e/ou vasopressor (noradrenalina) conforme prescrição. Monitore com <b>pressão arterial invasiva</b> quando possível.</p>`)
+passo('3','ECG de 12 derivações',`<p>Faça o ECG <b>o quanto antes</b>. Se houver <b>supradesnivelamento do ST</b> (infarto), o paciente vai para o <b>cateterismo de urgência</b>. Também se considera o cateterismo quando há suspeita de causa cardíaca e o paciente está em choque.</p>`,'alg-q')
+passo('4','Controle da temperatura',`<p>Para o paciente que <b>não obedece a comandos</b> após o RCE, faça o <b>controle de temperatura entre 32 °C e 37,5 °C</b> por <b>pelo menos 36 horas</b> (AHA 2025). O mais importante é <b>evitar a febre</b> nos dias seguintes.</p>`)
+passo('5','Cérebro e convulsões',`<p>Faça <b>EEG</b> no paciente em coma, para detectar convulsões (muitas são "silenciosas"). Convulsões devem ser tratadas; não se usa anticonvulsivante de prevenção de rotina.</p>`)
+passo('6','Exames e glicemia',`<p>Gasometria, eletrólitos (potássio!), lactato, glicemia, troponina, radiografia de tórax e, se indicado, tomografia de crânio e de tórax. Mantenha a <b>glicemia controlada</b>, evitando hipoglicemia e hiperglicemia.</p>`)
+passo('7','Prognóstico e recuperação',`<p>A avaliação de prognóstico neurológico é feita com <b>vários exames combinados</b> e <b>não antes de cerca de 72 horas</b> após a normotermia. Antes da alta, o paciente deve passar por avaliação <b>física, cognitiva e emocional</b> (ansiedade, depressão, estresse pós-traumático) e ter <b>reabilitação</b>; a família também precisa de apoio.</p>`,'alg-ok')
+`</div>
<h3 class="ht-t">Cuidados de enfermagem no pós-PCR</h3>
<ul class="alg-list">
<li><b>Monitorização contínua:</b> ritmo cardíaco, PA (de preferência invasiva), SpO<sub>2</sub>, capnografia e <b>temperatura</b> (cateter, sonda ou dispositivo de controle).</li>
<li><b>Fique atento à nova PCR:</b> o risco de nova parada é alto nas primeiras horas. Mantenha o <b>carrinho de emergência</b> e as pás por perto.</li>
<li><b>Cabeceira elevada a 30°</b>, cuidados com o tubo (fixação, pressão do cuff, aspiração) e prevenção de pneumonia associada à ventilação.</li>
<li><b>Bomba de infusão</b> para vasopressores e sedação; acesso venoso central quando indicado.</li>
<li><b>Glicemia capilar</b> frequente, <b>sonda vesical</b> e controle de <b>diurese</b> (balanço hídrico).</li>
<li>No controle de temperatura: observe <b>tremores</b> (aumentam o consumo de O<sub>2</sub>), pele, sangramentos e alterações de potássio.</li>
<li>Avaliação neurológica (pupilas, escala de coma) e <b>registro</b> de tudo; acolha e informe a família.</li>
</ul>`
+fonte('Fontes: AHA 2025, Parte 11 (Cuidados Pós-PCR) e ERC/ESICM 2025 (Cuidados Pós-Ressuscitação). Metas para adultos; siga sempre a prescrição e o protocolo da instituição.');

/* ===== Monitorização cardíaca: posição dos eletrodos (desenhos do EnfBase) ===== */
const ELETRO={
 aha:[['RA','#ffffff','#1d2b36',74,80],['LA','#222222','#ffffff',204,80],['V','#8b5a2b','#ffffff',112,142],['RL','#2e9e4f','#ffffff',78,232],['LL','#d62b2b','#ffffff',202,232]],
 iec:[['R','#d62b2b','#ffffff',74,80],['L','#f2c200','#1d2b36',204,80],['C','#ffffff','#1d2b36',112,142],['N','#222222','#ffffff',78,232],['F','#2e9e4f','#ffffff',202,232]]
};
function torsoSvg(kind){
  const real=kind==='real';const set=ELETRO[real?'aha':kind];
  let pos=set.map(e=>e.slice());
  let extra='';
  if(real){ // tórax "imperfeito": curativo e dreno no lugar dos eletrodos
    extra+=`<rect x="146" y="70" width="42" height="30" rx="5" fill="#fff" stroke="#b9a58c" stroke-width="2" stroke-dasharray="3 2"/><text x="167" y="89" font-size="9" text-anchor="middle" fill="#7a6a55">curativo</text>`
      +`<path d="M70 222 Q60 250 40 268" stroke="#7a8fa0" stroke-width="5" fill="none" stroke-linecap="round"/><text x="52" y="214" font-size="9" fill="#5b6b78">dreno</text>`;
    pos[0][3]=60;pos[0][4]=82;pos[1][3]=206;pos[1][4]=82;   // os dois de cima vão juntos para fora, paralelos
    pos[3][3]=86;pos[3][4]=262;   // os dois de baixo descem juntos, paralelos
    pos[4][3]=204;pos[4][4]=262;
  }
  const xs=[pos[0],pos[1],pos[4],pos[3]];
  const frame=`<path d="M${xs.map(p=>p[3]+' '+p[4]).join(' L')} Z" fill="none" stroke="#2f7fd6" stroke-width="2" stroke-dasharray="6 4" opacity=".8"/>`;
  const el=pos.map(([t,f,c,x,y])=>`<g><circle cx="${x}" cy="${y}" r="14" fill="${f}" stroke="#1d2b36" stroke-width="1.6"/><text x="${x}" y="${y+4}" font-size="${t.length>1?10:12}" font-weight="700" text-anchor="middle" fill="${c}">${t}</text></g>`).join('');
  return `<svg class="torso" viewBox="0 0 260 300" role="img" aria-label="Posição dos eletrodos no tórax">
<rect width="260" height="300" fill="#f6f9fc"/>
<path d="M112 6 L112 30 L62 42 Q30 52 28 86 L40 298 L220 298 L232 86 Q230 52 198 42 L148 30 L148 6" fill="#f3dccb" stroke="#c49a7c" stroke-width="2"/>
<path d="M74 60 Q102 68 124 62 M136 62 Q158 68 186 60" stroke="#c49a7c" stroke-width="3" fill="none" stroke-linecap="round"/>
<rect x="122" y="64" width="16" height="112" rx="7" fill="#ecc9b2" stroke="#c49a7c"/>
<path d="M60 112 Q95 124 122 116 M138 116 Q165 124 200 112 M58 146 Q95 160 122 150 M138 150 Q165 160 202 146 M60 180 Q95 194 122 184 M138 184 Q165 194 200 180" stroke="#dcb69c" stroke-width="1.5" fill="none"/>
<path d="M62 212 Q130 252 198 212" stroke="#c49a7c" stroke-width="2" fill="none"/>
<path d="M150 118 C168 104 202 118 190 156 C184 172 170 184 158 196 C140 186 124 168 126 146 C127 132 138 120 150 118 Z" fill="#e5606d" opacity=".85" stroke="#b83a48" stroke-width="1.5"/>
${frame}${extra}${el}
<text x="10" y="294" font-size="9.5" fill="#5b6b78">◀ direita do paciente</text><text x="250" y="294" font-size="9.5" fill="#5b6b78" text-anchor="end">esquerda ▶</text>
</svg>`;
}
const leg=(rows)=>`<ul class="mon-leg">${rows.map(([c,b,t])=>`<li><span class="dot" style="background:${c}"></span><span><b>${b}</b> ${t}</span></li>`).join('')}</ul>`;
const PCR_MON=`<p>A <b>monitorização cardíaca</b> mostra o ritmo do coração em tempo real no monitor multiparamétrico. É ela que permite reconhecer uma arritmia ou uma PCR na hora. Com 5 eletrodos, o monitor mostra várias derivações; a mais usada para acompanhar o ritmo é a <b>DII</b>.</p>
<h3 class="ht-t">Como montar</h3>
<ol class="alg-list">
<li>Explique ao paciente o que vai fazer e higienize as mãos.</li>
<li>Prepare a pele: limpe com gaze (água e sabão ou SF), <b>seque bem</b> e, se tiver muito pelo, faça tricotomia só no local. Pele oleosa ou suada faz o eletrodo descolar.</li>
<li>Confira se o gel do eletrodo não está seco e conecte os cabos <b>antes</b> de colar (assim você não aperta o tórax do paciente).</li>
<li>Cole os eletrodos nas posições abaixo, evitando <b>ossos</b> e <b>músculos grandes</b> (geram interferência).</li>
<li>Ligue o monitor, escolha a derivação (DII), confira se o traçado está nítido e <b>ajuste os alarmes</b> (limites de FC) conforme o paciente.</li>
</ol>
<h3 class="ht-t">Padrão americano (AHA)</h3>
<div class="mon-fig">${torsoSvg('aha')}
<pre class="mon-esq"><span>RA  ·  LA
  V
RL  ·  LL</span></pre>
${leg([['#ffffff','RA','(<i>right arm</i>), branco: abaixo da clavícula direita.'],['#222222','LA','(<i>left arm</i>), preto: abaixo da clavícula esquerda.'],['#2e9e4f','RL','(<i>right leg</i>), verde: parte de baixo do tórax, à direita (é o "terra").'],['#d62b2b','LL','(<i>left leg</i>), vermelho: parte de baixo do tórax, à esquerda.'],['#8b5a2b','V','marrom: eletrodo do peito; para monitorizar, em geral na posição de V1 (4º espaço intercostal, à direita do esterno).']])}</div>
<div class="macete"><p class="macete-t"><b>Macete do padrão americano</b></p>
<p><b>À direita:</b> <span class="mr">nuvem</span> (branco) em cima da <span class="mr">grama</span> (verde).</p>
<p><b>À esquerda:</b> <span class="mr">fumaça</span> (preto) em cima do <span class="mr">fogo</span> (vermelho).</p>
<p><b>No meio:</b> o <span class="mr">marrom</span> no peito.</p></div>
<h3 class="ht-t">Padrão europeu (IEC)</h3>
<div class="mon-fig">${torsoSvg('iec')}
<pre class="mon-esq"><span>R  ·  L
  C
N  ·  F</span></pre>
${leg([['#d62b2b','R','(<i>right</i>), vermelho: abaixo da clavícula direita.'],['#f2c200','L','(<i>left</i>), amarelo: abaixo da clavícula esquerda.'],['#222222','N','(<i>neutral</i>), preto: parte de baixo do tórax, à direita (é o "terra").'],['#2e9e4f','F','(<i>foot</i>), verde: parte de baixo do tórax, à esquerda.'],['#ffffff','C','(<i>chest</i>), branco: eletrodo do peito, na mesma posição do V.']])}</div>
<div class="macete"><p class="macete-t"><b>Macete do padrão europeu: o semáforo</b></p>
<p>Comece no ombro direito e siga em sentido horário: <span class="mr">vermelho</span> (R) → <span class="mr">amarelo</span> (L) → <span class="mr">verde</span> (F), como um <b>semáforo</b>.</p>
<p>O <b>preto</b> (N) fica embaixo à direita e o <b>branco</b> (C) no peito.</p></div>
<div class="cagada"><p><b>Os macetes são úteis para lembrar, mas o correto é sempre ler</b> a letra escrita no cabo ou no conector (RA, LA, RL, LL, V ou R, L, N, F, C): é ela que diz o local certo de cada eletrodo. As cores podem variar entre marcas e modelos.</p></div>
<div class="cagada"><p><b>Atenção:</b> os dois padrões usam as <b>mesmas posições</b>; o que muda são as <b>letras e as cores</b>. Antes de montar, veja qual padrão está escrito nos cabos do monitor do seu setor. Trocar as cores entre os padrões inverte as derivações e deixa o traçado errado.</p></div>
<h3 class="ht-t">Com 3 eletrodos</h3>
<p>Muitos monitores usam só 3 cabos: <b>RA</b> (branco), <b>LA</b> (preto) e <b>LL</b> (vermelho), nas mesmas posições do padrão americano (no europeu: R vermelho, L amarelo e F verde). Já dá para ver DI, DII e DIII.</p>
<h3 class="ht-t">Não precisa ser perfeccionista</h3>
<p>Na vida real, <b>nem sempre o tórax vai estar livre</b>: tem curativo, dreno, queimadura, cicatriz de cirurgia, marca-passo, pás do desfibrilador, mamas grandes, tórax muito peludo ou o paciente agitado. Tudo bem mover os eletrodos.</p>
<p><b>A intenção é sempre enquadrar o coração</b>: os eletrodos de cima ficam <b>acima</b> do coração, os de baixo ficam <b>abaixo</b>, os da direita no lado <b>direito</b> e os da esquerda no lado <b>esquerdo</b>. Mantendo esse "quadro" em volta do coração (a linha azul tracejada dos desenhos), o monitor mostra o ritmo corretamente.</p>
<div class="mon-fig">${torsoSvg('real')}
<p class="ecg-d" style="margin-top:8px!important">Exemplo: com um curativo embaixo da clavícula esquerda e um dreno à direita, os dois eletrodos de cima foram juntos mais para fora (perto dos ombros) e os dois de baixo desceram juntos, <b>sempre um paralelo ao outro</b> (na mesma altura). O coração continua <b>dentro do quadro</b>.</p></div>
<ul class="alg-list">
<li><b>Não cole</b> sobre ferida, curativo, osso, cicatriz recente ou local onde vão as pás do desfibrilador.</li>
<li>Mantenha <b>cada eletrodo no seu lado</b>: não passe um da direita para a esquerda.</li>
<li>Se precisar mudar um eletrodo de lugar, <b>mude também o par dele</b>, para que fiquem <b>paralelos</b> (os dois de cima na mesma altura e os dois de baixo na mesma altura). Fica mais organizado e o traçado fica melhor.</li>
<li>Monitor serve para <b>ver o ritmo</b>. Para diagnóstico (por exemplo, infarto), é preciso o <b>ECG de 12 derivações</b>, com as posições exatas.</li>
</ul>
<h3 class="ht-t">Cuidados de enfermagem</h3>
<ul class="alg-list">
<li>Traçado tremido ou "linha reta"? Antes de pensar em PCR, <b>olhe o paciente</b> e confira eletrodos e cabos: eletrodo solto também dá linha reta.</li>
<li>Troque os eletrodos conforme o protocolo da instituição (em geral a cada 24 horas, ou antes se descolarem ou perderem o gel) e observe a pele.</li>
<li><b>Nunca desligue os alarmes</b>; ajuste os limites ao paciente e responda a cada alarme.</li>
<li>Registre o ritmo e intercorrências; imprima ou salve o traçado quando houver alteração.</li>
</ul>`
+`<button class="btn full mani-cta" data-mani>Treinar no manequim (quiz interativo)</button>`
+fonte('Desenhos do EnfBase. Cores conforme os padrões AHA (Estados Unidos) e IEC (Europa) usados nos cabos de monitores; siga o manual do equipamento e o protocolo da instituição.');

/* tópicos: [título, descrição, conteúdo (vazio = em breve), aberto] */
const PCR_TOPICS=[
 ['Os 4 ritmos de PCR','Chocáveis e não chocáveis, com o macete para não esquecer.',PCR_INTRO+PCR_GRUPOS,true],
 ['Ritmos chocáveis','Fibrilação ventricular (FV) e taquicardia ventricular sem pulso (TVSP).',PCR_CHOC],
 ['Ritmos não chocáveis','Assistolia (com o Protocolo CAGADA) e atividade elétrica sem pulso (AESP).',PCR_NAOCHOC],
 ['5 Hs e 5 Ts','As causas reversíveis da parada cardíaca, com os macetes Vo Xi Te CaH e TEN TAMTO TROMBO TROMBO.',PCR_HT],
 ['Algoritmo da PCR no adulto','O passo a passo do atendimento, RCP de alta qualidade, papel da enfermagem e novidades da AHA 2025.',PCR_ALG],
 ['Bradiarritmias','Bradicardia sinusal e bloqueios atrioventriculares: sinais de instabilidade (4 Ds) e tratamento.',PCR_BRADI],
 ['Taquiarritmias','Taquicardia supraventricular, fibrilação e flutter atrial, taquicardia ventricular com pulso.',PCR_TAQUI],
 ['Medicamentos da PCR','Adrenalina, amiodarona, lidocaína e outros: doses e momentos de uso.',PCR_MEDS],
 ['Cuidados pós-PCR','O que fazer depois do retorno da circulação espontânea.',PCR_POS]
];

const ECG_RITMOS=[
 ['tv','Taquicardia Ventricular Sem Pulso (TVSP)','Chocável','Complexos QRS largos, regulares e muito rápidos, sem pulso palpável.'],
 ['fv','Fibrilação Ventricular (FV)','Chocável','Ondas caóticas e irregulares, sem QRS identificável.'],
 ['aesp','Atividade Elétrica Sem Pulso (AESP)','Não chocável','Ritmo organizado no monitor, mas SEM pulso palpável.'],
 ['assist','Assistolia','Não chocável','Linha reta: ausência de atividade elétrica. Confirme pelo Protocolo CAGADA.']
];
const PCR_ECG=`<p>Veja como cada ritmo aparece no monitor (traçados ilustrativos):</p>`+ECG_RITMOS.map(([k,n,t,d])=>`<figure class="ecg-fig"><figcaption><b>${n}</b> <span class="rtag ${t==='Chocável'?'shock':'noshock'}">${t}</span></figcaption>${ecgSvg(k)}<p class="ecg-d">${d}</p></figure>`).join('');
PCR_TOPICS.unshift(['Monitorização cardíaca','Como montar o monitor, posição dos eletrodos nos padrões americano e europeu, e como adaptar quando o tórax não é perfeito.',PCR_MON]);
PCR_TOPICS.splice(2,0,['Como os ritmos aparecem no monitor','Traçado de cada ritmo de PCR lado a lado, para reconhecer no monitor.',PCR_ECG]);

/* Quiz da aba PCR e Arritmias: [pergunta, certa, errada1, errada2, errada3, explicação, traçado opcional] */
const PCR_Q=[
['Quais são os ritmos CHOCÁVEIS da PCR?','Fibrilação ventricular e taquicardia ventricular sem pulso','Assistolia e atividade elétrica sem pulso','Fibrilação ventricular e assistolia','AESP e taquicardia ventricular sem pulso','TV sem pulso e FV são os ritmos tratados com desfibrilação.'],
['Quais são os ritmos NÃO chocáveis da PCR?','Assistolia e atividade elétrica sem pulso (AESP)','Fibrilação ventricular e TVSP','Somente a fibrilação ventricular','Taquicardia ventricular sem pulso e assistolia','Nesses ritmos o tratamento é RCP, adrenalina e busca da causa.'],
['Qual destes é um ritmo chocável na PCR?','Taquicardia ventricular sem pulso','Assistolia','Atividade elétrica sem pulso (AESP)','Bradicardia sinusal','TV sem pulso e FV são tratadas com desfibrilação.'],
['Na fibrilação ventricular (FV) durante a PCR, qual a conduta prioritária?','Desfibrilar o mais rápido possível, mantendo RCP de alta qualidade','Apenas adrenalina, sem choque','Marca-passo transcutâneo','Aguardar o ritmo voltar sozinho','FV é ritmo chocável: o choque precoce aumenta a sobrevida.'],
['A assistolia deve receber choque?','Não: é ritmo não chocável; faça RCP, adrenalina e busque a causa','Sim, sempre com a carga máxima','Sim, se durar mais de 2 minutos','Só se o paciente for jovem','O choque não trata assistolia nem AESP.'],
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
['Paciente com hemorragia grave evolui para PCR em AESP. Qual causa reversível é a mais provável?','Hipovolemia','Hipóxia','Tamponamento cardíaco','Hipotermia','Trate com reposição de volume e controle do sangramento.'],
['Qual causa reversível de PCR é corrigida garantindo via aérea, ventilação e oxigênio a 100%?','Hipóxia','Hipovolemia','Toxicidade','Acidose','Garanta ventilação e oxigenação adequadas durante a RCP.'],
['Paciente retirado de água gelada em PCR. Qual causa reversível deve ser tratada?','Hipotermia','Tamponamento cardíaco','Pneumotórax hipertensivo','Hipovolemia','Aqueça o paciente durante a reanimação.'],
['Paciente renal crônico, com T apiculada no ECG antes de parar. Qual causa reversível suspeitar?','Hipercalemia (alteração do potássio)','Hipotermia','Hipóxia','Tamponamento cardíaco','As alterações do potássio (hipo e hipercalemia) estão entre os 5 Hs.'],
['Qual destas é uma das causas reversíveis de PCR (5 Hs)?','Acidose (íons H+)','Hemorragia digestiva alta','Hipertensão arterial','Hiperglicemia','Os 5 Hs: hipovolemia, hipóxia, hipotermia, hipo/hipercalemia e acidose (H+).'],
['Qual destas NÃO é uma das 5 causas Hs da PCR?','Hipertensão arterial','Hipovolemia','Hipóxia','Hipotermia','Os 5 Hs: hipovolemia, hipóxia, hipotermia, hipo/hipercalemia e acidose (H+).'],
['Trauma de tórax, desvio de traqueia e murmúrio vesicular ausente de um lado antes da PCR sugerem qual causa reversível?','Pneumotórax hipertensivo (tensão no tórax)','Tamponamento cardíaco','Hipotermia','Tétano','O tratamento é a descompressão torácica.'],
['Quais destas são causas reversíveis de PCR (5 Ts)?','Tamponamento cardíaco e toxicidade (intoxicação)','Taquicardia e torsades','Tensão arterial e temperatura','Tamponamento e tétano','Os 5 Ts: tensão no tórax, tamponamento, toxicidade, trombose coronária e trombose pulmonar.'],
['Quais são as duas tromboses entre as causas reversíveis de PCR?','Trombose coronária (infarto) e trombose pulmonar (TEP)','Trombose venosa profunda e trombose cerebral','Trombose de cateter e de fístula','Trombose portal e mesentérica','Infarto e TEP podem causar parada cardíaca.'],
['Quais são os 5 Ts?','Tensão no tórax, tamponamento, toxicidade, trombose coronária e trombose pulmonar','Taquicardia, temperatura, tétano, tórax e trauma','Tosse, tremor, taquipneia, tontura e torpor','Tubo, traqueia, tórax, temperatura e tônus','Pneumotórax hipertensivo, tamponamento cardíaco, intoxicação, infarto e TEP.'],
['Quais são os 5 Hs?','Hipovolemia, hipóxia, temperatura (hipotermia), hipocalemia e acidose (H+)','Hipertensão, hiperglicemia, hipertermia, hemorragia e hepatite','Hipoglicemia, hipotensão, hérnia, hidrocefalia e herpes','Hemólise, hematúria, hemoptise, hematêmese e hipóxia','A alteração do potássio inclui hipo e hipercalemia.'],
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
['Ao analisar o ritmo, por quanto tempo as compressões podem parar?','O mínimo possível, menos de 10 segundos','1 minuto','Até o médico chegar','30 segundos','Cada pausa reduz o fluxo de sangue para o cérebro e o coração.'],
/* Bradiarritmias */
['Qual a primeira medicação na bradicardia sintomática (instável) do adulto?','Atropina 1 mg IV','Adrenalina 1 mg IV em bolus','Amiodarona 300 mg','Adenosina 6 mg','Repete a cada 3 a 5 min, até 3 mg.'],
['Qual a dose máxima total de atropina na bradicardia do adulto?','3 mg','1 mg','10 mg','0,5 mg','1 mg a cada 3 a 5 minutos, até 3 mg.'],
['Quais são os "4 Ds" de instabilidade?','Dor no peito, dispneia, diminuição da consciência e diminuição da pressão','Dor, desidratação, diarreia e delírio','Dispneia, diurese, dor e diaforese','Dor, dengue, diabetes e DPOC','Qualquer um deles indica que a arritmia está causando sintomas graves.'],
['Se a atropina não resolver a bradicardia instável, quais são as opções?','Marca-passo transcutâneo, dopamina ou adrenalina em infusão','Desfibrilação imediata','Adenosina 12 mg','Esperar a FC subir sozinha','Dopamina 5 a 20 mcg/kg/min ou adrenalina 2 a 10 mcg/min.'],
['Qual a dose de dopamina na bradicardia que não responde à atropina?','5 a 20 mcg/kg/min em bomba de infusão','1 mg em bolus','300 mg em bolus','50 mg/kg/min','É feita em infusão contínua, nunca em bolus.'],
['No BAV de 2º grau Mobitz I (Wenckebach), o que acontece?','O PR aumenta a cada batimento até uma onda P não conduzir','O PR é fixo e de repente uma P não conduz','P e QRS batem cada um no seu ritmo','Não existem ondas P','É o tipo mais benigno de BAV de 2º grau.'],
['Que ritmo é este? (P e QRS sem relação, QRS largo e lento)','BAV de 3º grau (BAV total)','Bradicardia sinusal','Fibrilação atrial','Taquicardia supraventricular','Átrios e ventrículos batem de forma independente; precisa de marca-passo.','bav3'],
['Por que o BAV Mobitz II e o BAV total são perigosos?','Podem evoluir para assistolia, e a atropina costuma não funcionar','Porque sempre causam febre','Porque não têm tratamento','Porque são iguais a FV','Não atrase o marca-passo esperando a atropina.'],
['No marca-passo transcutâneo, onde checar a captura mecânica (pulso)?','No pulso femoral','No pulso carotídeo apenas','Na pupila','Na temperatura da pele','A contração dos músculos do pescoço pode imitar pulso carotídeo.'],
['Que cuidado é importante com o paciente consciente em marca-passo transcutâneo?','Solicitar analgesia e sedação, porque o estímulo dói','Desligar o monitor','Retirar o oxigênio','Deixar o paciente em jejum de 24 h','O estímulo elétrico causa contração muscular dolorosa.'],
['Segundo a AHA 2025, quando a bradicardia não responde às medicações, é aceitável…','Marca-passo transvenoso','Desfibrilação','Massagem do seio carotídeo','Adenosina','Indicado pelo especialista quando os fármacos falham.'],
/* Taquiarritmias */
['Qual o tratamento da taquicardia com pulso e sinais de instabilidade?','Cardioversão elétrica sincronizada','Desfibrilação não sincronizada sempre','Só observar','Atropina','Com sedação, se o paciente estiver consciente.'],
['Por que a cardioversão precisa ser sincronizada (botão SINC)?','Para o choque sair junto com o QRS, e não na onda T','Para dar mais energia','Para não precisar de pás','Para o paciente não sentir dor','Choque na onda T pode causar FV.'],
['Qual a primeira conduta na TSV estável (QRS estreito e regular)?','Manobra vagal','Cardioversão com 360 J','Amiodarona 300 mg em bolus','Adrenalina 1 mg','Se não reverter, adenosina.'],
['Qual a dose inicial de adenosina na TSV do adulto?','6 mg IV rápido, seguido de flush de 20 mL de SF','1 mg IV lento','300 mg em 10 minutos','6 mg via oral','Se não reverter, 12 mg.'],
['Como a adenosina deve ser administrada?','Em bolus rápido, em veia calibrosa, seguida de flush de SF','Diluída em 500 mL, em 1 hora','Por via intramuscular','Em bomba de infusão contínua','Ela age e some da circulação em segundos.'],
['Que ritmo é este? (QRS estreito, irregularmente irregular, sem ondas P)','Fibrilação atrial','Flutter atrial','Taquicardia ventricular','BAV total','A linha de base treme e não há P.','fa'],
['Que ritmo é este? (ondas em dente de serra entre os QRS)','Flutter atrial','Fibrilação atrial','Assistolia','Torsades de pointes','O flutter tem ondas F em serrote.','flutter'],
['Que ritmo é este? (QRS estreito, regular, muito rápido)','Taquicardia supraventricular (TSV)','Bradicardia sinusal','Fibrilação ventricular','BAV de 3º grau','FC geralmente de 150 a 250 bpm.','tsv'],
['Segundo a AHA 2025, qual a energia inicial da cardioversão na fibrilação atrial (bifásico)?','200 J ou mais','10 J','50 J sempre','Não se faz cardioversão em FA','Mudança das diretrizes AHA 2025.'],
['Qual a conduta na TV polimórfica instável (como torsades)?','Desfibrilação (choque não sincronizado)','Cardioversão sincronizada com 50 J','Atropina','Manobra vagal','O aparelho não consegue sincronizar com QRS que mudam de forma.'],
['Que ritmo é este? (TV com QRS que "giram" em torno da linha)','Torsades de pointes','Flutter atrial','Bradicardia sinusal','TSV','Ligada a QT longo; trata com sulfato de magnésio.','tdp'],
['Qual medicação é indicada na torsades de pointes?','Sulfato de magnésio','Adenosina','Atropina','Digoxina','1 a 2 g IV e correção de potássio.'],
['Na taquicardia de QRS largo estável, qual antiarrítmico é citado?','Amiodarona 150 mg em 10 minutos','Atropina 1 mg','Adrenalina 1 mg em bolus','Bicarbonato','E chamar o especialista.'],
['O que avisar ao paciente antes da adenosina?','Que pode sentir aperto no peito e mal-estar intenso por alguns segundos','Que vai dormir por 2 horas','Que vai ficar com febre','Que não sentirá nada','O efeito passa rápido; deixe o monitor registrando.'],
/* Medicamentos */
['Qual a dose de adrenalina na PCR do adulto?','1 mg IV/IO a cada 3 a 5 minutos','0,5 mg a cada 10 minutos','5 mg dose única','1 mg só uma vez','Em todos os ritmos de PCR.'],
['Na AESP e na assistolia, quando fazer a adrenalina?','O mais cedo possível','Só depois do 3º choque','Nunca','Só após 20 minutos','Nos ritmos não chocáveis, não há choque para esperar.'],
['Qual a 1ª e a 2ª dose de amiodarona na FV/TV sem pulso?','300 mg e depois 150 mg','150 mg e depois 300 mg','1 mg e depois 1 mg','600 mg e depois 300 mg','Usada quando o ritmo continua chocável após os choques.'],
['Qual a dose inicial de lidocaína como alternativa à amiodarona na PCR?','1 a 1,5 mg/kg','10 mg/kg','1 mg no total','5 g','Depois 0,5 a 0,75 mg/kg, até 3 mg/kg.'],
['A atropina é usada na assistolia?','Não; ela é para bradicardia com pulso','Sim, 1 mg a cada 3 minutos','Sim, só na 1ª dose','Sim, junto com a adrenalina','Saiu do algoritmo de PCR.'],
['Quando o bicarbonato de sódio é considerado na PCR?','Em situações específicas, como hipercalemia ou intoxicação por tricíclico','Em toda PCR, na 1ª dose','A cada 5 minutos','Nunca, em nenhuma situação','Não é de rotina.'],
['A vasopressina deve ser usada no lugar da adrenalina na PCR?','Não; não traz vantagem e saiu do algoritmo','Sim, sempre','Sim, só na assistolia','Sim, 40 UI a cada 3 minutos','A adrenalina é o vasopressor do algoritmo.'],
['Para que serve a adrenalina na PCR?','Contrai os vasos e aumenta o fluxo de sangue para coração e cérebro durante a RCP','Diminui a frequência cardíaca','É um antiarrítmico para a FV','Serve para sedar o paciente','Melhora a pressão gerada pelas compressões.'],
['Na PCR, a amiodarona é indicada em quais ritmos?','FV e TV sem pulso que continuam após os choques','Assistolia','AESP','Em todos os ritmos','É antiarrítmico, só para os chocáveis.'],
['O que é comunicação em alça fechada na PCR?','Repetir em voz alta a ordem e confirmar quando foi feita','Falar baixo para não atrapalhar','Fechar a porta do quarto','Não falar durante a RCP','Ex.: "Adrenalina 1 mg feita às 10h32".'],
/* Pós-PCR */
['Qual a meta de PAM no pós-PCR?','Pelo menos 65 mmHg','Abaixo de 50 mmHg','Exatamente 120 mmHg','Não importa a PAM','Evitar hipotensão protege o cérebro e os órgãos.'],
['Qual a meta de SpO2 no pós-PCR?','Entre 92% e 98%','100% sempre','Entre 80% e 85%','Abaixo de 90%','Evitar a falta e o excesso de oxigênio.'],
['Qual a meta de PaCO2 no pós-PCR?','35 a 45 mmHg (ventilação normal)','20 mmHg (hiperventilar)','70 mmHg','Não se mede','Hiperventilar diminui o fluxo de sangue para o cérebro.'],
['Segundo a AHA 2025, como é o controle de temperatura no paciente que não obedece a comandos após o RCE?','Entre 32 °C e 37,5 °C por pelo menos 36 horas','Abaixo de 30 °C por 7 dias','Acima de 38 °C para combater infecção','Não se controla a temperatura','O principal é evitar a febre.'],
['O que fazer se o ECG pós-PCR mostrar supradesnivelamento do ST?','Cateterismo de urgência','Alta hospitalar','Só repetir o ECG no dia seguinte','Desfibrilação','O infarto é uma causa comum de PCR.'],
['Por que fazer EEG no paciente em coma após a PCR?','Para detectar convulsões, que podem ser silenciosas','Para medir a pressão','Para ver o ritmo cardíaco','Para medir a temperatura','Convulsões devem ser tratadas.'],
['Quando avaliar o prognóstico neurológico após a PCR?','Não antes de cerca de 72 horas após a normotermia, com vários exames','Na primeira hora','Logo após o RCE, pelas pupilas apenas','Nunca','Avaliar cedo demais pode levar a conclusões erradas.'],
['Qual cuidado de enfermagem é importante no controle de temperatura?','Observar e relatar tremores','Cobrir o paciente com vários cobertores','Suspender a monitorização','Desligar o termômetro','Tremores aumentam o consumo de oxigênio.'],
['Segundo a AHA 2025, o que o paciente deve receber antes da alta após uma PCR?','Avaliação física, cognitiva e emocional e reabilitação','Nenhuma orientação','Só uma receita','Alta sem consulta de retorno','Ansiedade, depressão e estresse pós-traumático são comuns.'],
['Por que o carrinho de emergência deve ficar próximo no pós-PCR?','O risco de nova parada é alto nas primeiras horas','Para guardar os pertences do paciente','Porque é obrigatório na enfermaria toda','Para servir de mesa de apoio','Pás e drogas devem estar prontas.'],
/* Monitorização */
['No padrão americano (AHA), qual a cor do eletrodo RA?','Branco','Preto','Vermelho','Verde','RA = braço direito, abaixo da clavícula direita.'],
['No padrão americano (AHA), onde vai o eletrodo preto (LA)?','Abaixo da clavícula esquerda','Abaixo da clavícula direita','Na parte de baixo do tórax, à direita','No centro do peito','LA = braço esquerdo, abaixo da clavícula esquerda.'],
['No padrão americano (AHA), quais eletrodos ficam do lado direito do paciente?','Branco (RA) em cima e verde (RL) embaixo','Preto (LA) em cima e vermelho (LL) embaixo','Marrom (V) e preto (LA)','Vermelho em cima e verde embaixo','À esquerda ficam o preto (LA) em cima e o vermelho (LL) embaixo; o marrom (V) vai no peito.'],
['No padrão europeu (IEC), qual a cor do eletrodo R?','Vermelho','Branco','Preto','Amarelo','R (right): abaixo da clavícula direita.'],
['No padrão europeu (IEC), qual a cor do eletrodo F (perna esquerda)?','Verde','Vermelho','Amarelo','Preto','R vermelho, L amarelo, F verde, N preto e C branco.'],
['O que é o eletrodo N do padrão europeu?','O neutro (terra), embaixo à direita, equivalente ao RL americano','O eletrodo do peito','O eletrodo do braço esquerdo','Um eletrodo que vai na perna esquerda','N = neutral; F = foot (perna esquerda).'],
['Qual a diferença entre o padrão americano e o europeu?','As posições são as mesmas; mudam as letras e as cores','As posições são totalmente diferentes','O europeu usa 12 eletrodos','O americano não tem eletrodo no peito','Veja qual padrão está escrito nos cabos do seu monitor.'],
['Qual a principal intenção ao posicionar os eletrodos quando o tórax não é "perfeito"?','Enquadrar o coração, mantendo cada eletrodo no seu lado','Colocar todos os eletrodos juntos no centro','Colar sobre o curativo mesmo assim','Desistir da monitorização','Os de cima acima do coração, os de baixo abaixo, direita na direita e esquerda na esquerda.'],
['O paciente tem um curativo exatamente onde iria o eletrodo LA. O que fazer?','Mover o LA para perto (por exemplo, o ombro esquerdo), mantendo o coração enquadrado','Colar o LA sobre o curativo','Colar o LA no lado direito','Não monitorizar','A monitorização não precisa ser perfeccionista.'],
['Qual derivação é a mais usada para acompanhar o ritmo no monitor?','DII','aVR','V6','DIII apenas em crianças','A DII mostra bem a onda P e o QRS.'],
['O monitor mostra linha reta. Qual a primeira atitude?','Olhar o paciente e checar pulso, eletrodos e cabos','Desfibrilar imediatamente','Desligar o alarme','Trocar o monitor sem olhar o paciente','Eletrodo solto também dá linha reta (ver Protocolo CAGADA).'],
['Por que secar bem a pele antes de colar os eletrodos?','Pele úmida ou oleosa faz o eletrodo descolar e gera interferência','Para o eletrodo esquentar','Porque o gel só funciona molhado','Não precisa secar','Se tiver muito pelo, faça tricotomia só no local.'],
['Com 3 eletrodos no padrão americano, quais são usados?','RA (branco), LA (preto) e LL (vermelho)','RL, V e LL','Só os eletrodos do peito','RA, RL e V','Já permite ver DI, DII e DIII.'],
['A monitorização cardíaca substitui o ECG de 12 derivações para diagnosticar infarto?','Não; o monitor serve para ver o ritmo','Sim, sempre','Sim, se usar 5 eletrodos','Sim, no padrão europeu','O diagnóstico precisa do ECG de 12 derivações.']
];
