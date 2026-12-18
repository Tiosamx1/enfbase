/* Compatibilidade em Y: conteúdo educativo próprio do EnfBase (sem tabela de pares). */
const YEX=[
['Fenitoína','Só com soro fisiológico 0,9%','Em soro glicosado e com a maioria dos medicamentos ela forma cristais. Use via própria ou lave a via com SF antes e depois, e infunda devagar.'],
['Ceftriaxona e cálcio','Não correr junto com soluções que têm cálcio','Com gluconato de cálcio ou Ringer lactato forma um precipitado. Em recém-nascidos, não se usa ceftriaxona com cálcio IV, nem em vias diferentes, nas 48 horas seguintes. Em adultos, não infundir ao mesmo tempo na mesma via e lavar bem entre um e outro.'],
['Bicarbonato de sódio','Incompatível com cálcio e com catecolaminas','Com cálcio forma precipitado. Junto com adrenalina, noradrenalina ou dopamina, o meio alcalino inativa a droga. Na PCR, lave a via com SF depois do bicarbonato.'],
['Hemocomponentes','Nada junto, só soro fisiológico 0,9%','Soro glicosado causa hemólise e soluções com cálcio (como o Ringer lactato) fazem o sangue coagular no equipo. Nunca adicione medicamentos à bolsa de sangue.'],
['Nutrição parenteral','Via exclusiva','É uma mistura complexa e instável. Outros medicamentos na mesma via podem quebrar a emulsão ou contaminar a solução.'],
['Diazepam','Precipita quando diluído','Costuma ser feito sem diluir, lentamente, em via própria ou com a via lavada antes e depois. Também gruda no plástico dos equipos.'],
['Anfotericina B (convencional)','Só com soro glicosado 5%','Em soro fisiológico ela precipita. Lave a via com SG 5% antes e depois.'],
['Furosemida','Costuma precipitar com medicamentos ácidos','É alcalina: com midazolam, dobutamina e outros, pode formar precipitado. Confira sempre antes de correr junto.'],
['Drogas vasoativas','Preferir via exclusiva','Noradrenalina, adrenalina, dobutamina e nitroprussiato em via própria evitam que um bolus de outro medicamento empurre a droga e mude a pressão de repente.']
];
const COMPAT_HTML=`<header class="top"><h1 class="h1p">Compatibilidade em Y</h1><p class="subp">O que é, por que importa e como evitar problemas na infusão</p></header>
<div class="panel"><h2>O que é a administração em Y</h2>
<p>É quando dois ou mais medicamentos correm <b>ao mesmo tempo na mesma via</b>, encontrando-se numa conexão do equipo (o "Y"), numa torneirinha ou num extensor de várias vias. Eles ficam em contato só por pouco tempo, no trecho final do equipo e do cateter.</p>
<p><b>Compatível em Y</b> não quer dizer que pode misturar na mesma seringa ou na mesma bolsa: são situações diferentes, e cada uma precisa ser conferida.</p></div>
<div class="panel"><h2>Por que a incompatibilidade é perigosa</h2>
<ul class="gz-ul"><li><b>Precipitado:</b> partículas que podem entupir o cateter ou ir para a circulação (risco de embolia).</li><li><b>Perda de efeito:</b> um medicamento inativa o outro, mesmo sem nada visível.</li><li><b>Reações</b> e irritação da veia (flebite).</li></ul>
<p>O resultado depende do <b>pH</b> de cada medicamento, da <b>concentração</b>, do <b>diluente</b> (SF ou SG), do <b>tempo de contato</b>, da temperatura e da luz. Por isso a mesma dupla pode ser compatível numa concentração e incompatível em outra.</p></div>
<div class="panel"><h2>Como reconhecer</h2>
<ul class="gz-ul"><li>Turvação ou "nuvem" no equipo</li><li>Cristais, grumos ou precipitado</li><li>Mudança de cor</li><li>Formação de gás ou bolhas</li><li>Cateter que para de fluir (oclusão)</li></ul>
<p class="pcr-fonte">Atenção: <b>muitas incompatibilidades são invisíveis.</b> Não ver nada não garante que a mistura é segura.</p></div>
<div class="panel"><h2>Cuidados de enfermagem</h2>
<ol class="gz-ol"><li><b>Confira antes</b> de correr dois medicamentos juntos: farmácia do hospital, guia de diluição da instituição ou base de dados (como Micromedex ou Lexicomp).</li>
<li><b>Lave a via</b> com SF 0,9% (flush) antes e depois de cada medicamento, quando a via é compartilhada.</li>
<li><b>Use via exclusiva</b> quando houver dúvida e sempre para hemocomponentes e nutrição parenteral; prefira via própria para drogas vasoativas.</li>
<li>Em cateter de <b>vários lúmens</b>, distribua os medicamentos e <b>identifique</b> cada via.</li>
<li><b>Não misture</b> medicamentos na mesma seringa ou bolsa sem orientação.</li>
<li><b>Observe o equipo</b> durante a infusão.</li>
<li>Se aparecer precipitado: <b>pare a infusão</b>, não "empurre" o cateter, troque o equipo e comunique a equipe.</li></ol></div>
<div class="panel"><h2>Exemplos clássicos</h2><p class="sub">Incompatibilidades conhecidas que todo profissional deve lembrar. A lista não é completa: confira sempre.</p>
${YEX.map(([n,t,d])=>`<div class="ritmo"><h4>${n} <span class="rtag shock">${t}</span></h4><p>${d}</p></div>`).join('')}</div>
<div class="panel"><div class="macete"><p class="macete-t"><b>Na dúvida</b></p><p>Via exclusiva, flush com SF antes e depois, e pergunte à farmácia. Nenhum aplicativo substitui a conferência com a fonte do seu hospital.</p></div></div>
<button class="btn full" id="yq-go" style="margin-top:6px">Fazer o quiz de antídotos e compatibilidade</button>
<p class="note">Conteúdo educacional. Compatibilidade varia com a concentração, o diluente e o fabricante.</p>`;
const YQ=[
['O que é a administração em Y?','Dois ou mais medicamentos correndo ao mesmo tempo na mesma via, encontrando-se no equipo','Misturar os medicamentos na mesma seringa','Dar um medicamento por via oral e outro venoso','Infundir em dois braços diferentes','O contato acontece no trecho final do equipo e do cateter.'],
['Ser compatível em Y significa que pode misturar na mesma seringa?','Não, são situações diferentes e cada uma precisa ser conferida','Sim, sempre','Sim, desde que seja rápido','Só se for soro fisiológico','Em Y o contato é curto; na seringa ou na bolsa é prolongado.'],
['Qual destes é um sinal de incompatibilidade no equipo?','Turvação ou precipitado','Gotejamento regular','Solução transparente','Equipo bem identificado','Também: cristais, mudança de cor, gás e oclusão.'],
['Não ver nada no equipo garante que a mistura é segura?','Não, muitas incompatibilidades são invisíveis','Sim, sempre','Sim, se passar 1 minuto','Só garante para antibióticos','Um medicamento pode inativar o outro sem mudar a aparência.'],
['O que fazer entre dois medicamentos na mesma via compartilhada?','Lavar a via com SF 0,9% antes e depois','Nada','Lavar com soro glicosado sempre','Aspirar o sangue do cateter','O flush evita o contato entre eles.'],
['Hemocomponentes podem correr junto com qual solução?','Somente soro fisiológico 0,9%','Soro glicosado 5%','Ringer lactato','Qualquer antibiótico','SG causa hemólise e o cálcio do Ringer coagula o sangue.'],
['A fenitoína IV deve ser diluída em:','Soro fisiológico 0,9%','Soro glicosado 5%','Ringer lactato','Água destilada com glicose','Em SG ela forma cristais.'],
['Por que não correr ceftriaxona junto com Ringer lactato ou gluconato de cálcio?','Forma precipitado de ceftriaxona com cálcio','Porque a ceftriaxona fica mais forte','Porque causa hipoglicemia','Não há problema','No recém-nascido, a combinação com cálcio IV é contraindicada.'],
['O bicarbonato de sódio junto com adrenalina na mesma via pode:','Inativar a adrenalina','Potencializar a adrenalina','Formar glicose','Não muda nada','O meio alcalino inativa as catecolaminas.'],
['A anfotericina B convencional deve ser diluída em:','Soro glicosado 5%','Soro fisiológico 0,9%','Ringer lactato','Bicarbonato','Em SF ela precipita.'],
['Ao ver precipitado no equipo durante a infusão, o que fazer?','Parar a infusão, trocar o equipo e comunicar','Aumentar a velocidade','Empurrar o cateter com a seringa','Agitar o equipo','Empurrar pode mandar partículas para a circulação.'],
['Qual infusão deve ter via exclusiva?','Nutrição parenteral','Soro fisiológico de manutenção','Dipirona em bolus','Água para flush','A NPT é instável e tem alto risco de contaminação.']
];
function renderCompat(){const b=$('#ytab');if(!b||b.innerHTML)return;b.innerHTML=COMPAT_HTML;
  $('#yq-go').onclick=()=>{QZ.tab='play';QZ.cat='ant';startQuiz({cat:'ant',n:10});show('quiz');window.scrollTo(0,0)}}
