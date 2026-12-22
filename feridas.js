/* Aba Feridas e curativos. Texto e desenhos próprios do EnfBase (os temas seguem o roteiro de estudo do autor). */
const FSK={ep:'#f3c9b6',de:'#e79d93',hi:'#f6e2a6',mu:'#c96b6b',os:'#ece6d8',li:'#7a5148'};
/* corte da pele: g = 0 (íntegra) ... define o desenho de cada estágio */
function pelSvg(kind,lbl){const W=220,H=150;let s=`<svg viewBox="0 0 ${W} ${H}" class="fe-svg" role="img" aria-label="${lbl}">`;
  const layer=(y,h,c,n)=>`<rect x="0" y="${y}" width="${W}" height="${h}" fill="${c}"/>`+(n?`<text x="${W-6}" y="${y+h/2+4}" text-anchor="end" font-size="10" font-weight="700" fill="${FSK.li}">${n}</text>`:'');
  s+=layer(10,22,FSK.ep,'Epiderme')+layer(32,40,FSK.de,'Derme')+layer(72,38,FSK.hi,'Hipoderme')+layer(110,24,FSK.mu,'Músculo')+`<rect x="70" y="134" width="80" height="16" rx="6" fill="${FSK.os}" stroke="#bdb39b"/><text x="110" y="146" text-anchor="middle" font-size="9" font-weight="700" fill="${FSK.li}">osso</text>`;
  const cut=d=>`<path d="${d}" fill="#fff" stroke="${FSK.li}" stroke-width="1.5"/>`;
  if(kind==='e1')s+=`<ellipse cx="80" cy="20" rx="34" ry="9" fill="#d9534f" opacity=".55"/><text x="80" y="8" text-anchor="middle" font-size="9" font-weight="700" fill="${FSK.li}">vermelhidão que não clareia</text>`;
  if(kind==='e2')s+=cut('M50 10 Q80 46 110 10Z')+`<path d="M50 10 Q80 40 110 10" fill="#f4a3a3"/>`;
  if(kind==='e3')s+=cut('M40 10 L52 90 Q80 102 108 90 L120 10Z')+`<path d="M52 88 Q80 100 108 88 L106 76 Q80 86 54 76Z" fill="${FSK.hi}"/>`;
  if(kind==='e4')s+=cut('M36 10 L56 128 Q80 138 104 128 L124 10Z')+`<rect x="66" y="128" width="28" height="8" fill="${FSK.os}"/>`;
  if(kind==='nc')s+=cut('M40 10 L50 96 Q80 108 110 96 L120 10Z')+`<path d="M40 10 L120 10 L116 40 Q80 52 44 40Z" fill="#3a2a22"/><text x="80" y="30" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">necrose</text>`;
  if(kind==='tp')s+=`<ellipse cx="80" cy="44" rx="40" ry="26" fill="#6b2e5e" opacity=".55"/><text x="80" y="8" text-anchor="middle" font-size="9" font-weight="700" fill="${FSK.li}">pele íntegra, cor púrpura</text>`;
  return s+'</svg>'}
const LPP=[['e1','Estágio 1','Pele íntegra com vermelhidão que <b>não clareia</b> ao pressionar com o dedo. Em pele negra, pode aparecer como mancha mais escura, calor ou endurecimento.'],
['e2','Estágio 2','Perda <b>parcial</b> da pele, com a derme exposta: leito rosa ou vermelho, úmido, ou bolha (flictena) íntegra ou rompida. Não tem esfacelo nem necrose.'],
['e3','Estágio 3','Perda <b>total</b> da pele: a gordura (hipoderme) aparece. Pode ter esfacelo, bordas enroladas e túneis, mas não expõe músculo, tendão ou osso.'],
['e4','Estágio 4','Perda total da pele e dos tecidos, com <b>exposição de músculo, tendão, cartilagem ou osso</b>. Risco de osteomielite.'],
['nc','Não classificável','A base está coberta por <b>esfacelo ou necrose</b>, e não dá para ver a profundidade. Só se classifica depois do desbridamento.'],
['tp','Tissular profunda','Pele íntegra (ou bolha com sangue) com cor <b>vermelho-escura, marrom ou púrpura</b> que não clareia. Indica dano nos tecidos profundos; pode piorar rápido.']];
const COB=[
['Ácidos graxos essenciais (AGE)','Hidrata e protege a pele.','Prevenção de lesão por pressão, pele ressecada, feridas limpas em granulação.','Não é desbridante; aplicar em camada fina.'],
['Filme transparente','Protege e deixa ver a pele.','Lesão estágio 1, proteção de proeminências, fixação de cateteres.','Não absorve exsudato: não usar em ferida que drena.'],
['Hidrocoloide','Mantém a umidade e estimula a granulação.','Feridas limpas com pouco exsudato, lesão estágio 2.','Não usar em ferida infectada. Pode ficar até 7 dias; trocar se descolar ou vazar.'],
['Hidrogel','Hidrata o leito e amolece tecido morto (desbridamento autolítico).','Necrose seca e esfacelo; feridas secas.','Precisa de cobertura secundária. Proteger a pele ao redor para não macerar.'],
['Alginato de cálcio','Absorve muito exsudato e ajuda a parar pequenos sangramentos.','Feridas muito exsudativas, cavidades, sangramento leve.','Não usar em ferida seca. Em cavidade, preencher sem compactar.'],
['Espuma de poliuretano','Absorve exsudato e amortece.','Exsudato moderado a alto; proteção de proeminências.','Existem versões com prata e com borda adesiva.'],
['Carvão ativado com prata','Controla o odor e reduz bactérias.','Feridas infectadas, com odor e muito exsudato.','Não cortar a placa (o carvão se solta). Precisa de cobertura secundária.'],
['Prata e PHMB','Antimicrobianos que reduzem a carga bacteriana e o biofilme.','Feridas com sinais de infecção ou que não evoluem (estagnadas).','Usar por tempo limitado e reavaliar; o PHMB também existe em solução para limpeza.'],
['Papaína','Desbrida tecido morto (desbridamento químico/enzimático).','Esfacelo e necrose; concentração maior quanto mais tecido morto.','É inativada por calor e por contato com metal: preparar na hora, sem material metálico.'],
['Colagenase','Enzima que desbrida tecido morto.','Necrose e esfacelo.','Não usar junto com prata ou antissépticos, que inativam a enzima.'],
['Sulfadiazina de prata 1%','Antimicrobiano em creme.','Queimaduras.','Trocar diariamente, retirando o creme anterior.'],
['Terapia por pressão negativa','Aspira o exsudato e estimula a granulação com pressão controlada.','Feridas complexas, grandes e profundas, com indicação especializada.','Não usar sobre necrose, em ferida com câncer ou sangramento ativo.']];
const FER_HTML=`<div class="panel"><h2>A pele</h2>${pelSvg('','Camadas da pele')}
<p>A pele é o maior órgão do corpo. Tem três camadas:</p>
<ul class="gz-ul"><li><b>Epiderme:</b> a camada de fora, sem vasos sanguíneos. Suas camadas, de dentro para fora, são basal (onde as células nascem), espinhosa, granulosa, lúcida (só nas palmas e plantas) e córnea (células mortas que protegem).</li>
<li><b>Derme:</b> tem colágeno, vasos, nervos, pelos e glândulas. Dá força e nutre a epiderme.</li>
<li><b>Hipoderme (tecido subcutâneo):</b> gordura que isola o calor, guarda energia e amortece impactos.</li></ul>
<p><b>Funções:</b> proteção contra micro-organismos e traumas, controle da temperatura, sensibilidade (dor, calor, tato), produção de vitamina D e controle da perda de água.</p></div>
<div class="panel"><h2>Cicatrização</h2>
<p><b>Fases:</b></p><ol class="gz-ol"><li><b>Inflamatória</b> (primeiros dias): o sangramento para, chegam células de defesa que limpam a ferida. Há calor, vermelhidão e inchaço leves.</li><li><b>Proliferativa</b> (até cerca de 3 semanas): forma-se o tecido de granulação, a ferida contrai e a pele começa a fechar pelas bordas.</li><li><b>Maturação ou remodelação</b> (meses a até 2 anos): o colágeno se reorganiza e a cicatriz fica mais forte e clara.</li></ol>
<p><b>Tipos (intenção):</b></p>
<div class="ritmo"><h4>Primeira intenção</h4><p>Bordas aproximadas (sutura, grampo, adesivo). Cicatriza rápido e com cicatriz fina. Ex.: incisão cirúrgica.</p></div>
<div class="ritmo"><h4>Segunda intenção</h4><p>A ferida fica aberta e se fecha de baixo para cima, por granulação e contração. Mais lenta. Ex.: lesão por pressão, úlcera, ferida infectada.</p></div>
<div class="ritmo"><h4>Terceira intenção</h4><p>A ferida fica aberta por um tempo (para limpar ou tratar infecção) e depois é fechada. Ex.: ferida contaminada fechada após alguns dias.</p></div>
<p><b>O que atrapalha:</b> idade avançada, diabetes descontrolado, desnutrição, tabagismo, infecção, pouca circulação, pressão e umidade sobre a ferida, uso de corticoide e quimioterapia, anemia.</p></div>
<div class="panel"><h2>Tecidos do leito da ferida</h2>
<div class="fe-tis">${[['#d93b3b','Granulação','Vermelho vivo, úmido e granuloso. Tecido saudável: proteger.'],['#f2a9b8','Epitelização','Rosa claro, nas bordas. A pele está fechando.'],['#e8d27a','Esfacelo','Amarelo ou branco, mole e aderido. É tecido morto: precisa ser removido.'],['#3a2a22','Necrose','Preta ou marrom, seca e dura (escara). Tecido morto: precisa ser removido, com avaliação.'],['#b7232f','Hipergranulação','Granulação que passa do nível da pele, friável. Atrapalha o fechamento.']].map(([c,n,t])=>`<div class="fe-t"><span style="background:${c}"></span><div><b>${n}</b><p>${t}</p></div></div>`).join('')}</div>
<p><b>Exsudato</b> (o que a ferida drena): seroso (claro), sanguinolento, serossanguinolento ou purulento (pus). Registre o tipo e a quantidade (pouco, moderado, muito).</p>
<p class="pcr-fonte">Atenção: necrose seca e estável no calcanhar de paciente com má circulação nas pernas pode não ser desbridada: depende da avaliação da equipe.</p></div>
<div class="panel"><h2>Biofilme</h2><p>É uma comunidade de bactérias que gruda no leito e se protege com uma camada própria, ficando resistente a antibióticos e à defesa do corpo.</p>
<p><b>Desconfie quando:</b> a ferida para de evoluir por semanas, tem uma camada brilhante ou gelatinosa que volta logo depois da limpeza, odor, exsudato aumentado ou infecções repetidas.</p>
<p><b>Como combater:</b> limpeza vigorosa a cada troca, remoção do tecido morto (desbridamento), antissépticos próprios para feridas (como PHMB) e coberturas antimicrobianas (prata), sempre reavaliando.</p></div>
<div class="panel"><h2>Limpeza da ferida</h2><ol class="gz-ol">
<li>Higienize as mãos, use luvas e separe o material.</li>
<li>Retire o curativo antigo e observe o que ele mostra (exsudato, odor).</li>
<li>Limpe com <b>soro fisiológico 0,9% morno, em jato</b>. Um jeito comum é usar seringa de 20 mL com agulha 40×12, que dá pressão suficiente para limpar sem machucar.</li>
<li>Limpe da área <b>menos contaminada para a mais contaminada</b>.</li>
<li><b>Não esfregue</b> o tecido de granulação com gaze: isso destrói o tecido novo.</li>
<li>Limpe e seque a <b>pele ao redor</b>; o leito fica úmido.</li>
<li>Aplique a cobertura escolhida e registre tudo.</li></ol></div>
<div class="panel"><h2>Avaliação e registro</h2>
<ul class="gz-ul"><li><b>Localização e tipo</b> da ferida.</li><li><b>Medidas:</b> comprimento × largura (maior medida no sentido cabeça-pés e a perpendicular) e profundidade; túneis e descolamentos descritos como horas de um relógio (12 h = cabeça).</li><li><b>Leito:</b> porcentagem de cada tecido.</li><li><b>Exsudato:</b> tipo, quantidade e odor.</li><li><b>Bordas e pele ao redor:</b> maceração, vermelhidão, calor, endurecimento.</li><li><b>Dor</b> antes, durante e depois do curativo.</li></ul>
<p><b>Mnemônico TIME</b>, usado para planejar o tratamento: <b>T</b>ecido (remover o que está morto), <b>I</b>nfecção/inflamação (controlar), <b>M</b>oisture/umidade (equilibrar) e <b>E</b>dge/bordas (estimular o fechamento).</p>
<p>Fotos da ferida só com autorização do paciente e conforme a política da instituição.</p></div>
<div class="panel"><h2>Coberturas e tecnologias</h2><p class="sub">A escolha depende do tecido, do exsudato e de infecção. Siga a prescrição e o protocolo da comissão de curativos.</p>
${COB.map(([n,o,q,c])=>`<div class="ritmo"><h4>${n}</h4><p><b>O que faz:</b> ${o}</p><p><b>Quando usar:</b> ${q}</p><p><b>Atenção:</b> ${c}</p></div>`).join('')}</div>
<div class="panel"><h2>Lesão por pressão</h2><p>É um dano na pele e nos tecidos abaixo, geralmente sobre uma proeminência óssea (sacro, calcâneo, trocânter, occipital) ou causado por um dispositivo, por pressão prolongada ou pressão com cisalhamento.</p>
<div class="fe-lpp">${LPP.map(([k,n,t])=>`<figure>${pelSvg(k,n)}<figcaption><strong>${n}</strong>${t}</figcaption></figure>`).join('')}</div>
<p>Também existem a <b>lesão por pressão relacionada a dispositivo médico</b> (sonda, máscara, tubo, cateter), que recebe estágio igual às outras, e a <b>lesão em mucosa</b>, que não é estadiada.</p>
<p><b>Prevenção:</b></p><ul class="gz-ul"><li>Avaliar o risco com a <button class="link" data-go="escalas">Escala de Braden</button> na admissão e diariamente.</li><li>Mudança de posição programada (a cada 2 horas é o mais comum, ajustando ao risco e ao colchão).</li><li>Colchão de redistribuição de pressão; elevar os calcanhares, deixando-os sem apoio.</li><li>Pele limpa e seca; proteger de urina e fezes; hidratar.</li><li>Não massagear áreas vermelhas sobre proeminências.</li><li>Cabeceira até 30°, quando possível, para reduzir o cisalhamento.</li><li>Nutrição e hidratação adequadas.</li><li>Reposicionar e proteger a pele sob dispositivos.</li></ul></div>
<div class="panel"><h2>Outras feridas crônicas</h2>
<div class="ritmo"><h4>Úlcera venosa</h4><p>Na parte de baixo da perna, perto do tornozelo (lado de dentro). Bordas irregulares, leito avermelhado, muito exsudato, perna inchada e pele escurecida (manchas ocre). <b>Tratamento base:</b> compressão (só depois de confirmar boa circulação arterial) e elevar as pernas.</p></div>
<div class="ritmo"><h4>Úlcera arterial</h4><p>Nos pés e dedos. Bordas regulares ("como recortada"), leito pálido, pouco exsudato, muita dor (piora com as pernas elevadas), pés frios e pulsos fracos. <b>Não</b> fazer compressão; encaminhar para avaliação vascular.</p></div>
<div class="ritmo"><h4>Pé diabético</h4><p>Ferida em áreas de apoio do pé, muitas vezes sem dor (neuropatia), com calo ao redor. Examinar os pés todo dia, usar calçado adequado e controlar a glicemia. Infecção no pé diabético é urgência.</p></div>
<div class="ritmo"><h4>Deiscência</h4><p>Abertura de uma ferida cirúrgica que estava fechada. Comunicar a equipe; proteger com compressa úmida estéril se houver exposição de órgãos (evisceração) e deixar o paciente em repouso.</p></div></div>
<button class="btn full" id="feq-go" style="margin-top:6px">Fazer o quiz de feridas e curativos</button>
<p class="note">Conteúdo educacional. A escolha da cobertura segue a avaliação da ferida, a prescrição e o protocolo da instituição.</p>`;
function renderFer(){const b=$('#fer-body');if(!b||b.innerHTML)return;b.innerHTML=FER_HTML;$('#feq-go').onclick=()=>{QZ.tab='play';QZ.cat='fer';startQuiz({cat:'fer',n:10});show('quiz');window.scrollTo(0,0)}}
const FER_Q=[
['Qual camada da pele não tem vasos sanguíneos?','Epiderme','Derme','Hipoderme','Músculo','A epiderme é nutrida pela derme.'],
['Em qual camada ficam a gordura e o isolamento térmico?','Hipoderme','Epiderme','Camada córnea','Camada basal','Também chamada de tecido subcutâneo.'],
['Uma incisão cirúrgica fechada com sutura cicatriza por:','Primeira intenção','Segunda intenção','Terceira intenção','Não cicatriza','As bordas estão aproximadas.'],
['Uma lesão por pressão aberta que fecha por granulação cicatriza por:','Segunda intenção','Primeira intenção','Terceira intenção','Sutura','Fecha de baixo para cima.'],
['Qual a fase da cicatrização em que se forma o tecido de granulação?','Proliferativa','Inflamatória','Maturação','Hemostasia','Dura até cerca de 3 semanas.'],
['Tecido vermelho vivo, úmido e granuloso no leito é:','Granulação','Esfacelo','Necrose','Biofilme','É tecido saudável.'],
['Tecido amarelo, mole e aderido no leito da ferida é:','Esfacelo','Granulação','Epitelização','Hipergranulação','É tecido morto que precisa ser removido.'],
['Qual a solução mais usada para limpar feridas?','Soro fisiológico 0,9% morno, em jato','Álcool 70%','Água oxigenada pura','Iodo concentrado','Limpa sem agredir o tecido novo.'],
['Por que não se deve esfregar a granulação com gaze?','Destrói o tecido novo','Porque espalha o soro','Porque esfria a ferida','Não há problema','A limpeza deve ser em jato.'],
['A limpeza da ferida deve seguir qual sentido?','Da área menos contaminada para a mais contaminada','Da mais contaminada para a menos','Qualquer sentido','Só nas bordas','Evita levar micro-organismos para o leito limpo.'],
['Qual cobertura é indicada para hidratar necrose seca (desbridamento autolítico)?','Hidrogel','Alginato de cálcio','Carvão ativado','Filme transparente','Precisa de cobertura secundária.'],
['Qual cobertura absorve muito exsudato e ajuda em pequenos sangramentos?','Alginato de cálcio','Hidrogel','Filme transparente','AGE','Não usar em ferida seca.'],
['Qual cobertura controla o odor de feridas infectadas?','Carvão ativado com prata','Hidrocoloide','AGE','Filme transparente','Não se deve cortar a placa.'],
['O hidrocoloide é contraindicado em:','Feridas infectadas','Feridas limpas com pouco exsudato','Lesão estágio 2','Prevenção em proeminências','Mantém um meio fechado que favorece a infecção.'],
['O que inativa a papaína?','Calor e contato com metal','Soro fisiológico','Luvas estéreis','Gaze','Preparar na hora, sem material metálico.'],
['Lesão por pressão com pele íntegra e vermelhidão que não clareia é estágio:','1','2','3','4','Teste do dedo: pressione e veja se clareia.'],
['Lesão por pressão com exposição de osso ou tendão é estágio:','4','1','2','Tissular profunda','Perda total da pele e dos tecidos.'],
['Lesão coberta por necrose, sem ver a profundidade, é classificada como:','Não classificável','Estágio 1','Estágio 2','Lesão de mucosa','Só se estadia depois do desbridamento.'],
['Pele íntegra com cor púrpura ou vermelho-escura que não clareia indica:','Lesão tissular profunda','Estágio 1 sem gravidade','Úlcera venosa','Queimadura de 1º grau','Pode piorar rapidamente.'],
['Qual cuidado NÃO é recomendado na prevenção de lesão por pressão?','Massagear áreas avermelhadas sobre ossos','Mudar de posição regularmente','Elevar os calcanhares','Manter a pele limpa e seca','A massagem pode piorar o dano.'],
['Qual o tratamento base da úlcera venosa, após confirmar boa circulação arterial?','Compressão','Calor local','Repouso com as pernas pendentes','Gelo','A compressão melhora o retorno venoso.'],
['Úlcera com bordas regulares, leito pálido, dor intensa e pulsos fracos sugere:','Úlcera arterial','Úlcera venosa','Lesão estágio 1','Pé diabético sem neuropatia','Não fazer compressão.'],
['Quais aspectos o método TIME avalia na ferida?','Tecido, infecção/inflamação, umidade e bordas','Temperatura, idade, medicação e exames','Tempo, insulina, mobilidade e exsudato','Apenas o tamanho','Ajuda a planejar o tratamento local.']
];
