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

/* tópicos: [título, descrição, conteúdo (vazio = em breve), aberto] */
const PCR_TOPICS=[
 ['Os 4 ritmos de PCR','Chocáveis e não chocáveis, com o macete para não esquecer.',PCR_INTRO+PCR_GRUPOS,true],
 ['Ritmos chocáveis','Fibrilação ventricular (FV) e taquicardia ventricular sem pulso (TVSP).',PCR_CHOC],
 ['Ritmos não chocáveis','Assistolia (com o Protocolo CAGADA) e atividade elétrica sem pulso (AESP).',PCR_NAOCHOC],
 ['Algoritmo da PCR no adulto','Sequência do atendimento: reconhecimento, RCP de alta qualidade, desfibrilação e medicamentos.',''],
 ['5 Hs e 5 Ts','As causas reversíveis da parada cardíaca e como tratar cada uma.',''],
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
['Paciente sem pulso com este traçado no monitor. Qual a conduta?','Desfibrilação imediata + RCP + adrenalina + amiodarona','RCP e adrenalina, sem choque','Atropina','Aguardar o ritmo melhorar','É TV sem pulso: ritmo chocável.','tv']
];
