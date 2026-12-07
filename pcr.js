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
