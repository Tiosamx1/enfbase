/* Conteúdo da aba PCR e Arritmias. Base: resumo de Thiago Moreira Chaves. */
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

const ritmo=(nome,tag,campos)=>`<div class="ritmo"><h4>${nome}${tag?` <span class="rtag ${tag==='Chocável'?'shock':'noshock'}">${tag}</span>`:''}</h4>${campos.map(([k,v])=>`<p><b>${k}:</b> ${v}</p>`).join('')}</div>`;

const PCR_CHOC=ritmo('Fibrilação Ventricular (FV)','Chocável',[
 ['O que é','é o ritmo mais comum na parada súbita em adultos. Ocorre uma atividade elétrica totalmente caótica e desorganizada nos ventrículos.'],
 ['Mecanismo','o músculo cardíaco apenas "treme" (fibrila) em vez de contrair, resultando em débito cardíaco nulo.'],
 ['No Monitor','linha ondulada, irregular, sem complexos QRS identificáveis.'],
 ['Conduta','desfibrilação imediata + RCP + Adrenalina + Amiodarona.']])
+ritmo('Taquicardia Ventricular Sem Pulso (TVSP)','Chocável',[
 ['O que é','o coração bate de forma organizada, mas excessivamente rápida (geralmente >180 batimentos por minuto).'],
 ['Mecanismo','os ventrículos contraem tão rápido que não têm tempo de se encher de sangue antes da próxima batida. Consequentemente, não há sangue sendo bombeado para o corpo (por isso, "sem pulso").'],
 ['No Monitor','complexos QRS largos e regulares, em alta frequência.'],
 ['Conduta','desfibrilação imediata + RCP + Adrenalina + Amiodarona.']]);

const PCR_NAOCHOC=ritmo('Assistolia','Não chocável',[
 ['O que é','é a ausência total de atividade elétrica ventricular. É popularmente conhecida como "linha reta".'],
 ['Mecanismo','o coração está parado elétrica e mecanicamente. Geralmente representa um prognóstico mais reservado, pois indica que o miocárdio está exausto ou sofreu hipóxia prolongada.'],
 ['No Monitor','uma linha reta (isodifásica).'],
 ['Conduta','NÃO desfibrilar. Iniciar RCP e administrar Adrenalina. Deve-se confirmar a assistolia em duas derivações diferentes para garantir que não é um erro técnico (cabo solto).']])
+`<div class="cagada"><p>O <b>"Protocolo CAGADA"</b> ou <b>"Protocolo Linha Reta"</b> é um mnemônico na enfermagem e medicina para confirmar se uma linha reta no monitor cardíaco é uma verdadeira assistolia (ausência de batimento) ou um erro técnico, evitando assim dar um choque desnecessário e perder tempo.</p>
<ol><li><b>CA</b> (Cabos): verifique se os cabos do eletrodo estão bem conectados à pele do paciente e ao aparelho.</li>
<li><b>GA</b> (Ganho): aumente o ganho do monitor (zoom) para ver se o "traçado" não é, na verdade, uma Fibrilação Ventricular (FV) fina que parecia uma linha reta.</li>
<li><b>DA</b> (Derivações): mude a derivação (posição dos eletrodos) no monitor para outra, como D1, D2, D3, para confirmar se há atividade elétrica em outro ponto.</li></ol></div>`
+ritmo('Atividade Elétrica Sem Pulso (AESP)','Não chocável',[
 ['O que é','qualquer ritmo elétrico organizado observado no monitor que não gera pulso palpável (exceto FV e TV).'],
 ['Mecanismo','o sistema elétrico do coração está funcionando e enviando sinais, mas o músculo cardíaco não responde mecanicamente (não contrai) ou não há sangue suficiente para bombear (ex: hemorragia grave).'],
 ['Causas','é fundamental investigar as causas reversíveis (conhecidas como 5Hs e 5Ts), como hipovolemia, hipóxia ou tamponamento cardíaco.'],
 ['Ação','NÃO chocar. RCP, Adrenalina e tratar a causa base.']]);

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
