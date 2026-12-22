/* Mais escalas clínicas (entram em ESC, de escalas.js). Texto e desenhos próprios do EnfBase.
   ELPO conferida em Lopes et al., 2016 (doi 10.1590/1518-8345.0644.2704) e Nascimento et al., 2020 (doi 10.1590/1518-8345.2912.3261). */
const sn=(a,b)=>[['Não',a],['Sim',b]];
/* desenhos das fezes (Bristol) */
const brs=n=>{const f='#8a5a34',d='#6b4324',S=x=>`<svg viewBox="0 0 90 34" class="es-br" aria-hidden="true">${x}</svg>`;
  if(n===1)return S([12,28,44,60,76].map((x,i)=>`<circle cx="${x}" cy="${i%2?20:15}" r="7" fill="${f}" stroke="${d}"/>`).join(''));
  if(n===2)return S(`<path d="M8 17q0-9 9-9 5-5 11 0 6-5 12 0 6-5 12 0 6-5 12 0 6-4 10 1 8 1 8 8t-8 9q-5 4-11 0-6 5-12 0-6 5-12 0-6 5-12 0-5 4-10 0-9 0-9-9z" fill="${f}" stroke="${d}"/>`);
  if(n===3)return S(`<rect x="6" y="8" width="78" height="18" rx="9" fill="${f}" stroke="${d}"/><path d="M22 9l4 7-3 5M42 9l-3 6 5 5M62 9l3 7-4 4" stroke="${d}" stroke-width="1.6" fill="none"/>`);
  if(n===4)return S(`<path d="M8 20C20 6 32 30 46 16S72 8 84 16" stroke="${d}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M8 20C20 6 32 30 46 16S72 8 84 16" stroke="${f}" stroke-width="12.5" fill="none" stroke-linecap="round"/>`);
  if(n===5)return S(`<ellipse cx="18" cy="17" rx="11" ry="8" fill="${f}" stroke="${d}"/><ellipse cx="45" cy="19" rx="12" ry="8" fill="${f}" stroke="${d}"/><ellipse cx="73" cy="16" rx="11" ry="8" fill="${f}" stroke="${d}"/>`);
  if(n===6)return S(`<path d="M6 22q2-9 10-7 2-8 11-5 5-6 12 0 8-5 13 1 9-4 13 4 12-1 17 8-8 8-20 5-12 5-24 1-16 4-32-7z" fill="${f}" stroke="${d}" stroke-dasharray="3 2"/>`);
  return S(`<path d="M4 22q12-8 26-4 14-6 28-1 14-5 28 4-6 9-24 8-20 3-36 0Q8 30 4 22z" fill="${f}" opacity=".65"/><circle cx="20" cy="9" r="2.5" fill="${f}" opacity=".65"/><circle cx="62" cy="8" r="2" fill="${f}" opacity=".65"/>`)};
const dot=c=>`<i class="es-dot" style="background:${c}"></i>`;

ESC.push(
/* ---------- neurológicas ---------- */
{id:'gped',g:'neu',n:'Escala de Coma de Glasgow pediátrica',ab:'Glasgow pediátrica',sub:'Adaptação para crianças que ainda não falam ou falam pouco.',
 items:[['Abertura ocular',[['Espontânea',4],['Ao estímulo verbal',3],['Ao estímulo doloroso',2],['Ausente',1]]],
 ['Resposta verbal (lactente)',[['Balbucia, murmura',5],['Choro irritado',4],['Choro em resposta à dor',3],['Gemido em resposta à dor',2],['Ausente',1],['Não testável (ex.: intubado)','NT']]],
 ['Resposta motora',[['Movimentos espontâneos e intencionais / obedece',6],['Retira ao toque / localiza a dor',5],['Retira à dor',4],['Flexão anormal (decorticação)',3],['Extensão anormal (descerebração)',2],['Ausente',1]]]],
 res:t=>t<=8?['Grave',`Glasgow ${t}: comprometimento grave. Risco para a via aérea: chamar a equipe.`,'bad']:t<=12?['Moderado',`Glasgow ${t}: comprometimento moderado.`,'mid']:['Leve',`Glasgow ${t}: comprometimento leve ou ausente.`,'ok'],
 info:`<p>Vai de <b>3 a 15</b>, como no adulto. O que muda é principalmente a <b>resposta verbal</b>, porque o bebê não fala. Em crianças maiores que já conversam, use a escala do adulto com palavras adequadas à idade.</p>`},
{id:'cinc',g:'neu',n:'Escala de Cincinnati (suspeita de AVC)',ab:'Cincinnati',sub:'Triagem rápida de AVC fora do hospital, com três testes.',
 items:[['Queda facial: peça para sorrir ou mostrar os dentes',[['Normal: os dois lados se movem igual',0],['Alterado: um lado não se move ou cai',1]]],
 ['Queda do braço: olhos fechados, braços estendidos por 10 s',[['Normal: os dois se mantêm ou caem igual',0],['Alterado: um braço cai ou não sobe',1]]],
 ['Fala: peça para repetir uma frase',[['Normal: fala clara',0],['Alterada: enrolada, trocada ou não consegue falar',1]]]],
 tot:t=>`${t} de 3 sinais alterados`,
 res:t=>t>0?['Suspeita de AVC',`${t} sinal(is) alterado(s). Basta 1 para suspeitar: acionar o protocolo de AVC (fora do hospital, SAMU 192).`,'bad']:['Sem alteração nos 3 testes','Isso não exclui AVC: considere a história e outros sinais, como perda de visão, tontura súbita e desequilíbrio.','ok'],
 info:`<p><b>Um único sinal alterado</b> já levanta a suspeita (probabilidade em torno de 70%).</p><p><b>O que fazer:</b> anotar o <b>horário em que o paciente foi visto bem pela última vez</b>, medir a <b>glicemia capilar</b> (a hipoglicemia imita AVC), verificar sinais vitais, manter em jejum e agilizar a tomografia. O horário define se a trombólise ainda é possível.</p>`},
{id:'nihss',g:'neu',n:'NIHSS (gravidade do AVC)',ab:'NIHSS',sub:'Mede o déficit neurológico no AVC. Aplicada por profissional treinado.',
 items:[['1a. Nível de consciência',[['Alerta',0],['Sonolento, desperta com estímulo leve',1],['Desperta só com estímulo forte ou repetido',2],['Coma ou só respostas reflexas',3]]],
 ['1b. Perguntas (mês e idade)',[['Acerta as duas',0],['Acerta uma',1],['Não acerta nenhuma',2]]],
 ['1c. Comandos (abrir/fechar olhos e mão)',[['Faz os dois',0],['Faz um',1],['Não faz nenhum',2]]],
 ['2. Olhar',[['Normal',0],['Paralisia parcial',1],['Desvio forçado',2]]],
 ['3. Campo visual',[['Normal',0],['Hemianopsia parcial',1],['Hemianopsia completa',2],['Cegueira dos dois lados',3]]],
 ['4. Face',[['Normal',0],['Paralisia leve',1],['Paralisia parcial (parte de baixo)',2],['Paralisia completa',3]]],
 ['5a. Braço esquerdo (10 s)',[['Não cai',0],['Cai um pouco, sem tocar o leito',1],['Vence parte da gravidade',2],['Não vence a gravidade',3],['Sem movimento',4]]],
 ['5b. Braço direito (10 s)',[['Não cai',0],['Cai um pouco, sem tocar o leito',1],['Vence parte da gravidade',2],['Não vence a gravidade',3],['Sem movimento',4]]],
 ['6a. Perna esquerda (5 s)',[['Não cai',0],['Cai um pouco, sem tocar o leito',1],['Vence parte da gravidade',2],['Não vence a gravidade',3],['Sem movimento',4]]],
 ['6b. Perna direita (5 s)',[['Não cai',0],['Cai um pouco, sem tocar o leito',1],['Vence parte da gravidade',2],['Não vence a gravidade',3],['Sem movimento',4]]],
 ['7. Ataxia (coordenação)',[['Ausente',0],['Em um membro',1],['Em dois membros',2]]],
 ['8. Sensibilidade',[['Normal',0],['Perda leve a moderada',1],['Perda grave ou total',2]]],
 ['9. Linguagem',[['Normal',0],['Afasia leve a moderada',1],['Afasia grave',2],['Mudo ou afasia global',3]]],
 ['10. Articulação da fala (disartria)',[['Normal',0],['Leve a moderada',1],['Grave, não se entende',2]]],
 ['11. Extinção / desatenção',[['Normal',0],['Em uma modalidade',1],['Grave ou em mais de uma modalidade',2]]]],
 res:t=>t===0?['Sem déficit',`NIHSS ${t}.`,'ok']:t<=4?['AVC leve',`NIHSS ${t}: déficit leve. Pode ser incapacitante mesmo assim: avaliar o caso.`,'ok']:t<=15?['AVC moderado',`NIHSS ${t}: déficit moderado.`,'mid']:t<=20?['AVC moderado a grave',`NIHSS ${t}: déficit moderado a grave.`,'bad']:['AVC grave',`NIHSS ${t}: déficit grave.`,'bad'],
 info:`<p>Vai de <b>0 a 42</b>: quanto maior, mais grave. Faixas usuais: 1 a 4 leve · 5 a 15 moderado · 16 a 20 moderado a grave · 21 a 42 grave.</p><p>Aplicar na ordem, registrar o que o paciente faz na <b>primeira tentativa</b> e não treinar com ele. Repetir conforme o protocolo, principalmente durante e após a trombólise: aumento de 4 pontos ou mais é sinal de piora.</p>`},
{id:'rankin',g:'neu',single:true,n:'Escala de Rankin modificada',ab:'Rankin',sub:'Mede a incapacidade depois de um AVC.',
 items:[['Situação do paciente',[['0 · Sem sintomas',0],['1 · Sintomas, mas faz todas as atividades habituais',1],['2 · Incapacidade leve: não faz tudo que fazia, mas cuida de si sozinho',2],['3 · Incapacidade moderada: precisa de alguma ajuda, anda sozinho',3],['4 · Moderada a grave: não anda nem cuida de si sem ajuda',4],['5 · Grave: acamado, incontinente, cuidado constante',5],['6 · Óbito',6]]]],
 res:t=>t<=2?['Independente',`Rankin ${t}: consegue viver sem ajuda de outra pessoa.`,'ok']:t<=3?['Dependência parcial',`Rankin ${t}.`,'mid']:t<=5?['Dependente',`Rankin ${t}.`,'bad']:['Óbito','Rankin 6.','bad'],
 info:`<p>É usada na alta e no acompanhamento (geralmente aos 90 dias). De <b>0 a 2</b> é considerado bom resultado funcional. Pergunte também como o paciente era <b>antes</b> do AVC.</p>`},
{id:'mrc',g:'neu',single:true,n:'Força muscular (escala de 0 a 5)',ab:'Força muscular',sub:'Avalia a força de cada grupo muscular.',
 items:[['Grau de força',[['0 · Nenhuma contração',0],['1 · Contração visível ou palpável, sem movimento',1],['2 · Movimento só sem a gravidade (deslizando no leito)',2],['3 · Vence a gravidade, mas não a resistência',3],['4 · Vence resistência leve a moderada',4],['5 · Força normal',5]]]],
 res:t=>t===5?['Força normal','Grau 5.','ok']:t>=3?['Força diminuída',`Grau ${t}.`,'mid']:['Fraqueza importante',`Grau ${t}. Se for novo ou de um lado só, comunicar imediatamente.`,'bad'],
 info:`<p>Conhecida como escala do MRC (Medical Research Council). Compare <b>sempre os dois lados</b> e registre por membro. <b>Paresia</b> é a perda parcial da força; <b>plegia</b>, a perda total.</p>`},
/* ---------- dor e sedação ---------- */
{id:'flacc',g:'dor',n:'FLACC (dor em crianças)',ab:'FLACC',sub:'Escala comportamental para crianças de 2 meses a 7 anos ou que não conseguem falar.',
 items:[['Face',[['Sem expressão particular ou sorriso',0],['Careta ou testa franzida às vezes, desinteressada',1],['Queixo tremendo, mandíbula cerrada com frequência',2]]],
 ['Pernas',[['Posição normal ou relaxadas',0],['Inquietas, tensas',1],['Chutando ou encolhidas',2]]],
 ['Atividade',[['Quieta, move-se com facilidade',0],['Contorce-se, tensa',1],['Arqueada, rígida ou com espasmos',2]]],
 ['Choro',[['Sem choro',0],['Geme ou choraminga, queixa ocasional',1],['Choro contínuo, gritos ou soluços',2]]],
 ['Consolabilidade',[['Tranquila, relaxada',0],['Acalma com toque, abraço ou conversa',1],['Difícil de consolar',2]]]],
 res:t=>t===0?['Sem dor','Relaxada e confortável.','ok']:t<=3?['Desconforto leve',`FLACC ${t}.`,'ok']:t<=6?['Dor moderada',`FLACC ${t}.`,'mid']:['Dor intensa',`FLACC ${t}. Comunicar, tratar conforme prescrição e reavaliar.`,'bad'],
 info:`<p>O nome vem do inglês: face, legs, activity, cry e consolability. Observe a criança por alguns minutos, acordada, e reposicione para avaliar a tensão do corpo.</p>`},
{id:'bps',g:'dor',n:'BPS (dor no paciente intubado)',ab:'BPS',sub:'Escala comportamental para quem está sedado e em ventilação mecânica.',
 items:[['Expressão facial',[['Relaxada',1],['Parcialmente contraída (ex.: sobrancelha)',2],['Totalmente contraída (olhos fechados)',3],['Careta',4]]],
 ['Membros superiores',[['Sem movimento',1],['Parcialmente fletidos',2],['Muito fletidos, com dedos fletidos',3],['Permanentemente retraídos',4]]],
 ['Adaptação ao ventilador',[['Tolera a ventilação',1],['Tosse, mas tolera na maior parte do tempo',2],['Briga com o ventilador',3],['Não é possível ventilar',4]]]],
 res:t=>t===3?['Sem dor','BPS 3: sem sinais de dor.','ok']:t<=5?['Dor leve possível',`BPS ${t}. Reavaliar.`,'mid']:['Dor significativa',`BPS ${t}. Comunicar e tratar conforme prescrição.`,'bad'],
 info:`<p>Vai de <b>3 a 12</b>. Muitos protocolos consideram dor a tratar quando a pontuação é <b>acima de 5</b>. Avalie em repouso e durante procedimentos, como aspiração e mudança de decúbito. Não serve para paciente com bloqueio neuromuscular ou tetraplegia.</p>`},
{id:'ramsay',g:'dor',single:true,n:'Escala de Ramsay (sedação)',ab:'Ramsay',sub:'Avalia o nível de sedação em 6 graus.',
 items:[['Nível de sedação',[['1 · Ansioso, agitado ou inquieto',1],['2 · Cooperativo, orientado e tranquilo',2],['3 · Sonolento, responde só a comandos',3],['4 · Dormindo, resposta rápida ao toque na glabela ou ao som alto',4],['5 · Dormindo, resposta lenta ao mesmo estímulo',5],['6 · Sem resposta',6]]]],
 res:t=>t===1?['Agitado','Ramsay 1: investigar dor, falta de ar e delirium.','bad']:t<=3?['Acordado ou sedação leve',`Ramsay ${t}.`,'ok']:t<=4?['Sedação moderada',`Ramsay ${t}.`,'mid']:['Sedação profunda',`Ramsay ${t}. Confirmar se é a meta prescrita.`,'bad'],
 info:`<p>É mais antiga que a RASS e avalia pouco a agitação (só um grau). Por isso, muitas UTIs preferem a <b>RASS</b>. A glabela é a região entre as sobrancelhas.</p>`},
{id:'cam',g:'dor',n:'CAM-ICU (delirium na UTI)',ab:'CAM-ICU',sub:'Detecta delirium, inclusive em paciente intubado.',
 items:[['1. Mudança aguda ou flutuação do estado mental',sn(0,1)],['2. Desatenção (mais de 2 erros no teste da letra A)',sn(0,1)],['3. Nível de consciência alterado (RASS diferente de 0)',sn(0,1)],['4. Pensamento desorganizado (mais de 1 erro)',sn(0,1)]],
 tot:()=>'Resultado',
 res:(t,v)=>v[0]&&v[1]&&(v[2]||v[3])?['CAM-ICU positivo','Delirium presente. Procurar causas: dor, infecção, hipóxia, medicamentos, retenção urinária, privação de sono.','bad']:['CAM-ICU negativo','Sem delirium neste momento. Reavaliar a cada turno.','ok'],
 info:`<p>É positivo quando estão presentes os itens <b>1 e 2, mais o 3 ou o 4</b>. Só aplicar se o RASS for <b>−3 ou mais</b>: com −4 ou −5 o paciente não pode ser avaliado.</p><p><b>Teste da atenção:</b> diga uma sequência de 10 letras e peça para apertar a mão quando ouvir a letra A.</p><p><b>Prevenção:</b> orientar no tempo e espaço, óculos e aparelho auditivo, luz do dia, sono à noite, mobilização precoce e presença da família.</p>`},
/* ---------- recém-nascido ---------- */
{id:'apgar',g:'neo',n:'Escala de Apgar',ab:'Apgar',sub:'Avalia a vitalidade do recém-nascido no 1º e no 5º minuto de vida.',
 items:[['Frequência cardíaca',[['Ausente',0],['Menor que 100 bpm',1],['100 bpm ou mais',2]]],
 ['Respiração',[['Ausente',0],['Fraca, irregular',1],['Forte, choro vigoroso',2]]],
 ['Tônus muscular',[['Flácido',0],['Alguma flexão dos braços e pernas',1],['Movimentos ativos, boa flexão',2]]],
 ['Irritabilidade reflexa',[['Sem resposta',0],['Careta',1],['Choro, tosse ou espirro',2]]],
 ['Cor da pele',[['Pálido ou todo cianótico',0],['Corpo rosado, extremidades azuladas',1],['Todo rosado',2]]]],
 res:t=>t>=7?['Boa vitalidade',`Apgar ${t}: boa adaptação.`,'ok']:t>=4?['Dificuldade moderada',`Apgar ${t}: precisa de assistência e observação.`,'mid']:['Dificuldade grave',`Apgar ${t}: comprometimento grave.`,'bad'],
 info:`<p>Vai de <b>0 a 10</b>. Avaliado no <b>1º e no 5º minuto</b>. Se o do 5º minuto for menor que 7, repetir a cada 5 minutos, até 20 minutos de vida.</p><p><b>Importante:</b> o Apgar <b>não decide o início da reanimação</b>. Ela começa logo após o nascimento, conforme respiração, tônus e frequência cardíaca, sem esperar o 1º minuto.</p>`},
{id:'silv',g:'neo',n:'Boletim de Silverman-Andersen',ab:'Silverman-Andersen',sub:'Avalia o esforço respiratório do recém-nascido.',
 items:[['Movimento do tórax e abdome',[['Sincronizado',0],['Tórax fica para trás na inspiração',1],['Em gangorra (balancim)',2]]],
 ['Tiragem intercostal',[['Ausente',0],['Discreta',1],['Acentuada',2]]],['Retração xifoide',[['Ausente',0],['Discreta',1],['Acentuada',2]]],
 ['Batimento de asa nasal',[['Ausente',0],['Discreto',1],['Acentuado',2]]],['Gemido expiratório',[['Ausente',0],['Audível só com estetoscópio',1],['Audível sem estetoscópio',2]]]],
 res:t=>t===0?['Sem desconforto','Silverman 0.','ok']:t<=3?['Desconforto leve',`Silverman ${t}.`,'ok']:t<=6?['Desconforto moderado',`Silverman ${t}.`,'mid']:['Desconforto grave',`Silverman ${t}: chamar a equipe imediatamente.`,'bad'],
 info:`<p>Vai de <b>0 a 10</b>, e a lógica é <b>contrária à do Apgar</b>: aqui, quanto <b>maior</b> a nota, <b>pior</b> o bebê está.</p>`},
/* ---------- centro cirúrgico ---------- */
{id:'aldrete',g:'cir',n:'Escala de Aldrete e Kroulik',ab:'Aldrete',sub:'Avalia a recuperação da anestesia na sala de recuperação (SRPA).',
 items:[['Atividade muscular',[['Move os 4 membros',2],['Move 2 membros',1],['Não move nenhum membro',0]]],
 ['Respiração',[['Respira fundo e tosse',2],['Dispneia ou respiração limitada',1],['Apneia',0]]],
 ['Circulação (PA em relação ao pré-anestésico)',[['Variação de até 20%',2],['Variação de 20 a 49%',1],['Variação de 50% ou mais',0]]],
 ['Consciência',[['Lúcido e orientado',2],['Desperta quando chamado',1],['Não responde',0]]],
 ['Saturação de O2',[['Acima de 92% em ar ambiente',2],['Precisa de O2 para manter acima de 90%',1],['Abaixo de 90% mesmo com O2',0]]]],
 res:t=>t>=9?['Critério de alta atingido',`Aldrete ${t}: na maioria dos serviços, permite a alta da SRPA, com avaliação do anestesista.`,'ok']:t>=7?['Manter em observação',`Aldrete ${t}: ainda não atingiu o critério usual de alta.`,'mid']:['Cuidado intensivo na SRPA',`Aldrete ${t}: monitorização próxima.`,'bad'],
 info:`<p>Vai de <b>0 a 10</b>. A alta da SRPA costuma exigir <b>9 ou 10</b> (alguns serviços aceitam 8). Aplicar na chegada e, em geral, a cada 15 minutos na primeira hora.</p><p>Além da nota, conferir dor, sangramento, náusea, temperatura, diurese e o bloqueio motor, em caso de raqui ou peridural.</p>`},
{id:'elpo',g:'cir',n:'ELPO (posicionamento cirúrgico)',ab:'ELPO',sub:'Risco de lesão causada pela posição na mesa de cirurgia, em adultos.',
 items:[['Tipo de posição cirúrgica',[['Supina',1],['Lateral',2],['Trendelenburg',3],['Prona',4],['Litotômica',5]]],
 ['Tempo de cirurgia',[['Até 1 hora',1],['Mais de 1 até 2 horas',2],['Mais de 2 até 4 horas',3],['Mais de 4 até 6 horas',4],['Mais de 6 horas',5]]],
 ['Tipo de anestesia',[['Local',1],['Sedação',2],['Regional',3],['Geral',4],['Geral + regional',5]]],
 ['Superfície de suporte',[['Colchão de viscoelástico + coxins de viscoelástico',1],['Colchão de espuma + coxins de viscoelástico',2],['Colchão de espuma + coxins de espuma',3],['Colchão de espuma + coxins de campos de algodão',4],['Sem superfície de suporte, suporte rígido sem acolchoamento ou perneiras estreitas',5]]],
 ['Posição dos membros',[['Posição anatômica',1],['Abertura dos braços menor que 90°',2],['Joelhos elevados menos de 90° e pernas abertas menos de 90°, ou pescoço desalinhado',3],['Joelhos elevados mais de 90° ou pernas abertas mais de 90°',4],['Joelhos elevados mais de 90° e pernas abertas mais de 90°, ou braços abertos mais de 90°',5]]],
 ['Comorbidades',[['Nenhuma',1],['Doença vascular',2],['Diabetes mellitus',3],['Obesidade ou desnutrição',4],['Lesão por pressão, neuropatia ou trombose venosa profunda',5]]],
 ['Idade',[['18 a 39 anos',1],['40 a 59 anos',2],['60 a 69 anos',3],['70 a 79 anos',4],['80 anos ou mais',5]]]],
 res:t=>t>=20?['Maior risco',`ELPO ${t}: maior risco de lesão. Reforçar as medidas de proteção.`,'bad']:['Menor risco',`ELPO ${t}: menor risco. Manter as medidas de rotina.`,'ok'],
 info:`<p>Criada por enfermeiras brasileiras, vai de <b>7 a 35</b>. Ponto de corte: <b>até 19 menor risco · 20 ou mais, maior risco</b>.</p><p><b>Como aplicar:</b> com o paciente já posicionado. Em cada item, vale a opção de <b>maior pontuação</b> que se aplica. O tempo é estimado no começo e corrigido no fim. Se mudar a posição, aplique de novo.</p><p><b>Cuidados:</b> proteger proeminências ósseas, manter calcanhares livres, braços abertos a menos de 90°, alinhar a cabeça e o pescoço, evitar dobras no lençol e inspecionar a pele antes e depois.</p>`},
/* ---------- gravidade ---------- */
{id:'sofa',g:'uti',n:'SOFA (disfunção de órgãos)',ab:'SOFA',sub:'Soma a disfunção de 6 sistemas no paciente grave. Muito usada na sepse.',
 items:[['Respiratório: PaO2/FiO2 (mmHg)',[['400 ou mais',0],['Menor que 400',1],['Menor que 300',2],['Menor que 200, com suporte ventilatório',3],['Menor que 100, com suporte ventilatório',4]]],
 ['Coagulação: plaquetas (por mm³)',[['150.000 ou mais',0],['Menor que 150.000',1],['Menor que 100.000',2],['Menor que 50.000',3],['Menor que 20.000',4]]],
 ['Fígado: bilirrubina (mg/dL)',[['Menor que 1,2',0],['1,2 a 1,9',1],['2,0 a 5,9',2],['6,0 a 11,9',3],['12,0 ou mais',4]]],
 ['Cardiovascular (drogas em mcg/kg/min)',[['PAM de 70 mmHg ou mais',0],['PAM menor que 70 mmHg',1],['Dopamina até 5 ou dobutamina em qualquer dose',2],['Dopamina acima de 5, ou nora/adrenalina até 0,1',3],['Dopamina acima de 15, ou nora/adrenalina acima de 0,1',4]]],
 ['Neurológico: Glasgow',[['15',0],['13 a 14',1],['10 a 12',2],['6 a 9',3],['Menor que 6',4]]],
 ['Renal: creatinina (mg/dL) ou diurese',[['Menor que 1,2',0],['1,2 a 1,9',1],['2,0 a 3,4',2],['3,5 a 4,9 ou diurese menor que 500 mL/dia',3],['5,0 ou mais, ou diurese menor que 200 mL/dia',4]]]],
 res:t=>{const m=t<=6?'menor que 10%':t<=9?'15 a 20%':t<=12?'40 a 50%':t<=14?'50 a 60%':t===15?'maior que 80%':'maior que 90%';return [t<=6?'Menor gravidade':t<=9?'Gravidade moderada':'Gravidade alta',`SOFA ${t}: mortalidade estimada ${m}. É uma estimativa de grupo, não uma previsão para este paciente.`,t<=6?'ok':t<=9?'mid':'bad']},
 info:`<p>Vai de <b>0 a 24</b>. Na sepse, um <b>aumento de 2 pontos ou mais</b> em relação ao valor de base, por causa de uma infecção, indica disfunção de órgão.</p>
<div class="chq-wrap"><table class="chq-tab gz-tab"><thead><tr><th>Pontos</th><th>Mortalidade estimada</th></tr></thead><tbody><tr><td>0 a 6</td><td>&lt; 10%</td></tr><tr><td>7 a 9</td><td>15 a 20%</td></tr><tr><td>10 a 12</td><td>40 a 50%</td></tr><tr><td>13 a 14</td><td>50 a 60%</td></tr><tr><td>15</td><td>&gt; 80%</td></tr><tr><td>16 a 24</td><td>&gt; 90%</td></tr></tbody></table></div>
<p style="margin-top:10px"><b>A tendência importa mais que um valor isolado.</b> Nas primeiras 48 horas:</p>
<div class="chq-wrap"><table class="chq-tab gz-tab"><thead><tr><th>SOFA em 48 h</th><th>Mortalidade</th></tr></thead><tbody><tr><td>Aumentou</td><td>&gt; 50%</td></tr><tr><td>Ficou igual</td><td>27 a 35%</td></tr><tr><td>Diminuiu</td><td>&lt; 27%</td></tr></tbody></table></div>
<p class="pcr-fonte">Esta é a versão clássica. Em 2025 foi publicada uma atualização, o SOFA-2, com outros valores de corte: confira qual a sua instituição usa.</p>`},
{id:'qsofa',g:'uti',n:'qSOFA (SOFA rápido)',ab:'qSOFA',sub:'Avaliação rápida à beira do leito em paciente com suspeita de infecção.',
 items:[['Frequência respiratória de 22 irpm ou mais',sn(0,1)],['Alteração do nível de consciência (Glasgow menor que 15)',sn(0,1)],['Pressão sistólica de 100 mmHg ou menos',sn(0,1)]],
 res:t=>t>=2?['Risco alto',`qSOFA ${t}: maior risco de evolução ruim. Avaliar disfunção de órgãos e acionar o protocolo de sepse.`,'bad']:['Risco menor',`qSOFA ${t}: não exclui sepse. Continuar avaliando.`,t===1?'mid':'ok'],
 info:`<p>Vai de <b>0 a 3</b>. É positivo com <b>2 ou mais</b>. Não precisa de exames. Como deixa passar casos, <b>não deve ser usado sozinho</b> para triagem de sepse: use junto com outra escala, como o NEWS2.</p>`},
{id:'manch',g:'uti',single:true,n:'Classificação de risco de Manchester',ab:'Manchester',sub:'Define a prioridade de atendimento na emergência pela cor.',
 items:[['Prioridade',[[dot('#d62828')+'Vermelho · Emergência',0],[dot('#f77f00')+'Laranja · Muito urgente',10],[dot('#f4c20d')+'Amarelo · Urgente',60],[dot('#2a9d4a')+'Verde · Pouco urgente',120],[dot('#2f6fd6')+'Azul · Não urgente',240]]]],
 res:t=>[t===0?'Atendimento imediato':`Até ${t} minutos`,t===0?'Risco de morte: atender na hora.':'Tempo máximo recomendado para o atendimento médico.',t<=10?'bad':t<=60?'mid':'ok'],
 info:`<p>O enfermeiro treinado parte da <b>queixa principal</b>, segue o fluxograma e procura sinais de alerta (discriminadores), do mais grave para o menos grave. A cor define a <b>ordem</b>, não o diagnóstico.</p><p>O paciente que espera deve ser <b>reavaliado</b>: a classificação pode mudar.</p>`},
/* ---------- risco e dependência ---------- */
{id:'fug',g:'ris',n:'Escala de Fugulin',ab:'Fugulin',sub:'Classifica o grau de dependência da enfermagem. Ajuda a dimensionar a equipe.',
 items:[['Estado mental',[['Orientado no tempo e no espaço',1],['Períodos de desorientação',2],['Períodos de inconsciência',3],['Inconsciente',4]]],
 ['Oxigenação',[['Não depende de oxigênio',1],['Uso intermitente de máscara ou cateter',2],['Uso contínuo de máscara ou cateter',3],['Ventilação mecânica',4]]],
 ['Sinais vitais',[['Rotina (8 horas)',1],['A cada 6 horas',2],['A cada 4 horas',3],['A cada 2 horas ou menos',4]]],
 ['Motilidade',[['Movimenta todos os segmentos',1],['Limitação de movimentos',2],['Dificuldade; mudança de decúbito com auxílio',3],['Não movimenta; mudança de decúbito feita pela enfermagem',4]]],
 ['Deambulação',[['Ambulante',1],['Precisa de auxílio',2],['Cadeira de rodas',3],['Restrito ao leito',4]]],
 ['Alimentação',[['Autossuficiente',1],['Por boca, com auxílio',2],['Por sonda',3],['Por cateter central (parenteral)',4]]],
 ['Cuidado corporal',[['Autossuficiente',1],['Auxílio no banho de chuveiro ou higiene oral',2],['Banho de chuveiro e higiene oral pela enfermagem',3],['Banho no leito e higiene oral pela enfermagem',4]]],
 ['Eliminação',[['Autossuficiente',1],['Vaso sanitário com auxílio',2],['Comadre ou eliminações no leito',3],['Evacuação no leito e sonda vesical',4]]],
 ['Terapêutica',[['VO ou IM',1],['IV intermitente',2],['IV contínua ou por sonda',3],['Drogas vasoativas para manter a pressão',4]]]],
 res:t=>t<=14?['Cuidados mínimos',`Fugulin ${t}.`,'ok']:t<=20?['Cuidados intermediários',`Fugulin ${t}.`,'ok']:t<=26?['Alta dependência',`Fugulin ${t}.`,'mid']:t<=31?['Cuidados semi-intensivos',`Fugulin ${t}.`,'mid']:['Cuidados intensivos',`Fugulin ${t}.`,'bad'],
 info:`<p>Nesta versão, de <b>9 itens</b>, a soma vai de 9 a 36: 9 a 14 mínimos · 15 a 20 intermediários · 21 a 26 alta dependência · 27 a 31 semi-intensivos · acima de 31 intensivos.</p><p>Existe outra versão, com <b>12 itens</b> (inclui cuidados com feridas), que usa outras faixas (12 a 17, 18 a 22, 23 a 28, 29 a 34 e acima de 34). Confira qual a sua instituição adota.</p>`},
{id:'katz',g:'ris',n:'Índice de Katz (atividades diárias)',ab:'Katz',sub:'Avalia a independência do idoso para cuidar de si.',
 items:['Tomar banho','Vestir-se','Usar o vaso sanitário','Sair da cama e da cadeira','Controlar urina e fezes','Alimentar-se'].map(x=>[x,[['Independente',1],['Precisa de ajuda',0]]]),
 res:t=>t===6?['Independente','Katz 6: faz todas as atividades sozinho.','ok']:t>=3?['Dependência parcial',`Katz ${t}.`,'mid']:['Muito dependente',`Katz ${t}.`,'bad'],
 info:`<p>Vai de <b>0 a 6</b>: aqui, quanto <b>maior</b>, <b>mais independente</b>. Avalia as atividades <b>básicas</b> da vida diária. Atividades mais complexas, como fazer compras e cuidar do dinheiro, são avaliadas pela escala de Lawton.</p>`},
/* ---------- avaliação clínica ---------- */
{id:'bristol',g:'ava',single:true,cls:'br',n:'Escala de Bristol (fezes)',ab:'Bristol',sub:'Classifica as fezes pela forma e consistência.',
 items:[['Tipo de fezes',['Bolinhas duras e separadas, difíceis de sair','Em forma de salsicha, mas com caroços','Como salsicha, com rachaduras na superfície','Como salsicha ou cobra, lisa e macia','Pedaços macios, com bordas bem definidas','Pedaços moles, com bordas irregulares, pastosas','Líquidas, sem pedaços sólidos'].map((t,i)=>[`${brs(i+1)}<b class="es-bt">Tipo ${i+1}</b> ${t}`,i+1])]],
 res:t=>t<=2?['Sugere constipação',`Tipo ${t}: fezes que ficaram muito tempo no intestino. Avaliar líquidos, fibras, mobilidade e medicamentos (como opioides).`,'mid']:t<=4?['Normal',`Tipo ${t}: consistência ideal.`,'ok']:t===5?['Tendência a fezes moles','Tipo 5: pode ser normal, principalmente após as refeições. Observar.','ok']:['Sugere diarreia',`Tipo ${t}: observar frequência, hidratação, sangue ou muco e cuidar da pele.`,'bad'],
 info:`<p>Vai do <b>tipo 1 ao 7</b>. Registre também <b>frequência, quantidade, cor, odor</b> e presença de sangue ou muco.</p><p>Fezes <b>pretas e com odor forte</b> (melena) sugerem sangramento digestivo alto. Comunique a equipe.</p>`},
{id:'cacifo',g:'ava',single:true,n:'Edema: sinal de cacifo (Godet)',ab:'Edema (cacifo)',sub:'Pressione a pele com o dedo por alguns segundos, sobre um osso, e observe a marca.',
 items:[['Grau',[['Sem edema',0],['+1 · Marca de cerca de 2 mm, some rápido',1],['+2 · Cerca de 4 mm, some em 10 a 15 segundos',2],['+3 · Cerca de 6 mm, demora cerca de 1 minuto',3],['+4 · Cerca de 8 mm, demora 2 minutos ou mais',4]]]],
 res:t=>t===0?['Sem edema','Não há cacifo.','ok']:[`Edema +${t}`,t<=2?'Edema leve a moderado.':'Edema importante. Avaliar causa cardíaca, renal, hepática ou venosa.',t<=2?'mid':'bad'],
 info:`<p>Registre em <b>cruzes</b>, por exemplo "+2/+4 em membros inferiores". Compare os dois lados: edema em <b>uma perna só</b>, com dor e calor, pode ser trombose. Acompanhe também o <b>peso diário</b> e o balanço hídrico.</p>`},
{id:'flebite',g:'ava',single:true,n:'Escala de flebite (INS)',ab:'Flebite',sub:'Avalia a inflamação da veia no local do acesso.',
 items:[['Sinais no local',[['Grau 0 · Sem sinais',0],['Grau 1 · Vermelhidão, com ou sem dor',1],['Grau 2 · Dor com vermelhidão e/ou edema',2],['Grau 3 · Dor, vermelhidão, endurecimento e cordão palpável',3],['Grau 4 · Tudo do grau 3, cordão com mais de 2,5 cm e saída de pus',4]]]],
 res:t=>t===0?['Sem flebite','Manter a observação do acesso.','ok']:[`Flebite grau ${t}`,'Retirar o acesso, puncionar em outro local, registrar e tratar conforme o protocolo.'+(t===4?' Comunicar o médico: pode haver infecção.':''),t<=2?'mid':'bad'],
 info:`<p>Inspecione e palpe o local <b>a cada turno</b> e antes de cada medicação. A partir do grau 1, o acesso deve ser retirado.</p><p><b>Prevenção:</b> técnica asséptica, menor calibre possível, boa fixação, diluição e velocidade corretas e evitar puncionar em dobras.</p>`}
);
/* complementos das escalas que já existiam */
(()=>{const g=id=>ESC.find(x=>x.id===id),set=(id,o)=>Object.assign(g(id),o);
 const eye=(r,cx)=>`<path d="M${cx-34} 26Q${cx} -2 ${cx+34} 26Q${cx} 54 ${cx-34} 26z" fill="#fff" stroke="#5b6b7a" stroke-width="2"/><circle cx="${cx}" cy="26" r="13.5" fill="#7fa8c9" stroke="#4d738f"/><circle cx="${cx}" cy="26" r="${r}" fill="#111"/>`;
 const par=(a,b,l)=>`<svg viewBox="0 0 170 54" role="img" aria-label="${l}">${eye(a,42)}${eye(b,128)}</svg>`;
 const PUP=`<div class="es-pup"><h3>Avaliação pupilar</h3><p>Faça junto com o Glasgow. Olhe <b>tamanho, simetria e reação à luz</b>.</p>
<div class="es-pg">${[[5,5,'Isocóricas','Iguais. Normal: 2 a 6 mm (média de 3,5 mm)'],[11,5,'Anisocoria','Tamanhos diferentes'],[2,2,'Miose','Contraídas (menos de 2 mm)'],[11.5,11.5,'Midríase','Dilatadas']].map(([a,b,n,t])=>`<figure>${par(a,b,n)}<figcaption><b>${n}</b>${t}</figcaption></figure>`).join('')}</div>
<svg class="es-rule" viewBox="0 0 330 46" role="img" aria-label="Régua de tamanho das pupilas de 1 a 9 milímetros">${[1,2,3,4,5,6,7,8,9].map(m=>`<circle cx="${m*35-10}" cy="16" r="${m*1.55}" fill="currentColor"/><text x="${m*35-10}" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${m}</text>`).join('')}</svg><p class="es-rl">Tamanho em mm (proporcional, fora de escala)</p>
<ol class="gz-ol"><li>Em ambiente com pouca luz, observe o tamanho e compare os dois lados.</li><li>Ilumine um olho, vindo da lateral: a pupila deve contrair (<b>reflexo direto</b>).</li><li>Observe o outro olho: ele também deve contrair (<b>reflexo consensual</b>).</li><li>Repita do outro lado e marque o resultado no item <b>Reatividade pupilar</b>, acima.</li></ol>
<div class="chq-wrap"><table class="chq-tab gz-tab es-pt"><thead><tr><th>Alteração</th><th>Causas possíveis</th></tr></thead><tbody><tr><td><b>Midríase</b></td><td>Compressão do 3º nervo craniano (hipertensão intracraniana), atropina, adrenalina, cocaína, dor</td></tr><tr><td><b>Miose</b></td><td>Opioides, organofosforados, lesão na ponte, síndrome de Horner</td></tr></tbody></table></div>
<p style="margin-top:10px"><b>Para lembrar:</b> <b>midríase</b> é a palavra maior, pupila maior. <b>Miose</b> é a palavra menor, pupila menor.</p>
<p class="es-al"><b>Alerta:</b> pupila que dilata e para de reagir em um paciente grave é emergência. Comunique na hora.</p></div>`;
 set('glasgow',{g:'neu',extra:PUP,tot:(t,v)=>`Glasgow: ${v[0]+v[1]+v[2]} · com pupilas (Glasgow-P): ${t}`,
  res:(t,v)=>{const e=v[0]+v[1]+v[2];return e<=8?['Grave',`Glasgow ${e}: TCE grave. Com 8 ou menos, a via aérea está em risco: avaliar intubação.`,'bad']:e<=12?['Moderado',`Glasgow ${e}: TCE moderado. Monitorar de perto.`,'mid']:['Leve',`Glasgow ${e}: TCE leve.`,'ok']}});
 set('braden',{g:'ris'});set('morse',{g:'ris'});set('news',{g:'uti'});
 set('rass',{g:'dor',res:t=>t>=1?[t===1?'Inquieto':'Agitado',`RASS +${t}: avaliar dor, delirium e segurança dos dispositivos.`,t===1?'mid':'bad']:t>=-2?['Alerta ou sedação leve',`RASS ${t}: dentro da meta mais comum (0 a −2).`,'ok']:['Sedação moderada a profunda',`RASS ${t}: confirmar se é a meta prescrita.`,'mid']});
 set('dor',{g:'dor',n:'EVA e escala numérica de dor',ab:'EVA / dor',cls:'eva',sub:'O paciente dá uma nota de 0 a 10 para a dor que sente agora.'});
 const face=(m,c)=>`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="${c}" stroke="#00000033"/><circle cx="14" cy="16" r="2" fill="#222"/><circle cx="26" cy="16" r="2" fill="#222"/><path d="M12 ${27-m*.2}Q20 ${27+m} 28 ${27-m*.2}" stroke="#222" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`;
 g('dor').items[0][1]=[...Array(11)].map((_,i)=>[String(i),i]);
 g('dor').pre=`<div class="es-faces">${[[7,'#8fd19e'],[4,'#b9dc8a'],[0,'#f3e07a'],[-3,'#f7c26b'],[-6,'#f39a63'],[-9,'#ea6a5e']].map(([m,c])=>face(m,c)).join('')}</div><div class="es-evl"><span>Sem dor</span><span>Pior dor possível</span></div>`;
 g('dor').info+=`<p><b>EVA (escala visual analógica):</b> é uma linha de 10 cm sem números, com "sem dor" em uma ponta e "pior dor possível" na outra. O paciente marca um ponto e o profissional mede em centímetros. Na <b>escala numérica</b>, ele diz a nota. Na prática, muitos serviços chamam as duas de EVA.</p>`;
})();
ESC_Q.push(
['Na escala de Glasgow pediátrica, o lactente que balbucia recebe quantos pontos na resposta verbal?','5','3','1','4','Balbuciar equivale a "orientado" no adulto.'],
['O que mais muda na escala de Glasgow pediátrica em relação à do adulto?','A resposta verbal','A pontuação máxima','A abertura ocular vale mais','Não há resposta motora','O bebê ainda não fala, então se avaliam balbucio, choro e gemido.'],
['Quais são os três itens da escala de Cincinnati?','Queda facial, queda do braço e alteração da fala','Pupilas, força da perna e pressão','Dor, febre e confusão','Marcha, equilíbrio e visão','Serve para a triagem rápida de AVC.'],
['Quantos sinais alterados na escala de Cincinnati já levantam suspeita de AVC?','Um','Três','Dois, no mínimo','Nenhum','Um único sinal alterado já deve acionar o protocolo.'],
['Na suspeita de AVC, qual exame rápido ajuda a afastar uma condição que imita o AVC?','Glicemia capilar','Teste de urina','Radiografia de tórax','Temperatura axilar','A hipoglicemia pode causar sinais parecidos.'],
['Para que serve a escala NIHSS?','Medir a gravidade do déficit neurológico no AVC','Avaliar o risco de queda','Avaliar a dor em crianças','Classificar as fezes','Vai de 0 a 42.'],
['Na escala NIHSS, uma pontuação maior indica:','Déficit neurológico mais grave','Paciente mais independente','Menor risco','AVC descartado','Zero é sem déficit.'],
['Rankin 0 a 2 após um AVC indica:','Bom resultado, paciente independente','Óbito','Paciente acamado','Dependência total','De 3 a 5 há dependência crescente.'],
['Paciente vence a gravidade, mas não vence a resistência. Qual o grau de força?','3','5','1','4','Vencer resistência leve a moderada é grau 4.'],
['A perda total da força de um membro é chamada de:','Plegia','Paresia','Ataxia','Afasia','Paresia é a perda parcial.'],
['A escala FLACC é usada para avaliar:','Dor em crianças pequenas ou que não falam','Risco de lesão por pressão','Nível de sedação','Gravidade do AVC','Avalia face, pernas, atividade, choro e consolabilidade.'],
['Uma FLACC de 8 pontos indica:','Dor intensa','Sem dor','Desconforto leve','Sedação profunda','De 7 a 10 é dor intensa.'],
['Qual escala avalia a dor no paciente intubado e sedado?','BPS','Escala numérica','Bristol','Katz','Observa face, membros superiores e adaptação ao ventilador.'],
['Qual a pontuação mínima da escala BPS?','3','0','1','12','Cada um dos três itens vale no mínimo 1 ponto.'],
['Na escala de Ramsay, o paciente cooperativo, orientado e tranquilo recebe:','2','1','6','4','Ramsay 1 é ansioso ou agitado; 6 é sem resposta.'],
['O que o CAM-ICU detecta?','Delirium','Dor','Choque','AVC','É aplicado na UTI, inclusive em pacientes intubados.'],
['Com qual RASS NÃO é possível aplicar o CAM-ICU?','−4 ou −5','0','+1','−1','Nesses níveis o paciente não responde o suficiente.'],
['Quando o Apgar é avaliado de rotina?','No 1º e no 5º minuto de vida','Só após 1 hora','No 10º dia de vida','Antes do nascimento','Se for menor que 7 no 5º minuto, repete-se a cada 5 minutos até os 20.'],
['Quais são os itens do Apgar?','Frequência cardíaca, respiração, tônus, irritabilidade reflexa e cor','Peso, altura, perímetro cefálico e temperatura','Pressão, glicemia, saturação e dor','Abertura ocular, verbal e motora','Cada item vale de 0 a 2.'],
['RN com FC de 120, choro forte, movimentos ativos, espirra ao estímulo e tem extremidades azuladas. Qual o Apgar?','9','7','10','5','Só a cor perde 1 ponto: 2 + 2 + 2 + 2 + 1 = 9.'],
['A reanimação do recém-nascido deve esperar o Apgar do 1º minuto?','Não, ela começa logo que for necessária','Sim, sempre','Sim, se o bebê for prematuro','Só se o Apgar for 10','O Apgar não decide o início da reanimação.'],
['No boletim de Silverman-Andersen, uma nota alta significa:','Maior desconforto respiratório','Bebê com ótima vitalidade','Alta para casa','Ausência de gemido','A lógica é contrária à do Apgar.'],
['A escala de Aldrete e Kroulik é usada em qual local?','Sala de recuperação pós-anestésica','Consultório de pré-natal','Triagem da emergência','Sala de parto','Avalia a recuperação da anestesia.'],
['Qual pontuação de Aldrete costuma ser exigida para a alta da SRPA?','9 ou 10','3 ou 4','0','5 ou 6','Alguns serviços aceitam 8. A alta depende também do anestesista.'],
['Quais itens a escala de Aldrete avalia?','Atividade muscular, respiração, circulação, consciência e saturação','Dor, fome, sede e sono','Pupilas, fala e força','Peso, altura e idade','Cada item vale de 0 a 2.'],
['O que a escala ELPO avalia?','Risco de lesão pelo posicionamento cirúrgico','Risco de queda','Gravidade da sepse','Recuperação da anestesia','É aplicada com o paciente posicionado na mesa.'],
['A partir de qual pontuação a ELPO indica maior risco?','20','7','10','35','Até 19 é menor risco. A escala vai de 7 a 35.'],
['Na ELPO, qual posição cirúrgica recebe a maior pontuação?','Litotômica','Supina','Lateral','Trendelenburg','Litotômica vale 5 pontos; supina, 1.'],
['O escore SOFA avalia:','Disfunção de seis sistemas do corpo','Apenas a função renal','Risco de queda','Independência do idoso','Respiratório, coagulação, fígado, cardiovascular, neurológico e renal.'],
['Na sepse, qual variação do SOFA indica disfunção de órgão?','Aumento de 2 pontos ou mais','Queda de 2 pontos','Qualquer valor estável','Aumento de 10 pontos, no mínimo','Em relação ao valor de base do paciente e por causa da infecção.'],
['O que significa o SOFA aumentar nas primeiras 48 horas de UTI?','Pior prognóstico','Melhora do paciente','Alta próxima','Erro no cálculo','O aumento está associado a mortalidade acima de 50%.'],
['Quais são os critérios do qSOFA?','FR ≥ 22, alteração da consciência e PAS ≤ 100 mmHg','Febre, tosse e dor','Creatinina, bilirrubina e plaquetas','Glicemia, peso e idade','É positivo com 2 ou mais.'],
['Na classificação de Manchester, a cor amarela significa atendimento em até:','60 minutos','10 minutos','240 minutos','Imediato','Vermelho imediato, laranja 10, amarelo 60, verde 120 e azul 240 minutos.'],
['Qual cor de Manchester indica atendimento imediato?','Vermelho','Laranja','Azul','Verde','Indica risco de morte.'],
['Para que serve a escala de Fugulin?','Classificar o grau de dependência da enfermagem','Avaliar a dor','Avaliar as pupilas','Diagnosticar AVC','Ajuda no dimensionamento da equipe.'],
['No índice de Katz, pontuação 6 significa:','Idoso independente nas atividades básicas','Dependência total','Risco alto de queda','Delirium','Quanto maior, mais independente.'],
['Na escala de Bristol, os tipos 1 e 2 sugerem:','Constipação','Diarreia','Fezes normais','Sangramento','São fezes duras.'],
['Na escala de Bristol, quais tipos são considerados normais?','3 e 4','1 e 2','6 e 7','Só o 7','Fezes em forma de salsicha, macias.'],
['Fezes líquidas, sem pedaços sólidos, são o tipo:','7','1','4','3','Os tipos 6 e 7 sugerem diarreia.'],
['O sinal de cacifo (Godet) avalia:','Edema','Força muscular','Dor','Consciência','Pressiona-se a pele e observa-se a marca.'],
['Acesso venoso com dor, vermelhidão, endurecimento e cordão palpável é flebite grau:','3','1','0','2','O grau 4 tem ainda cordão maior que 2,5 cm e pus.'],
['Qual a conduta com o acesso venoso que apresenta flebite?','Retirar e puncionar em outro local','Manter e aumentar a velocidade','Só cobrir com gaze','Massagear o local','Registrar o grau e tratar conforme o protocolo.'],
['Pupilas de tamanhos diferentes são chamadas de:','Anisocoria','Isocoria','Miose','Midríase','Se for nova em paciente grave, comunicar imediatamente.'],
['Quais medicamentos costumam causar miose?','Opioides','Atropina','Adrenalina','Dipirona','Atropina e adrenalina causam midríase.']
);
