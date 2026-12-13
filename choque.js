/* Tipos de choque (aba PCR e Arritmias). Texto próprio do EnfBase. */
const chq=(nome,tag,campos)=>`<div class="ritmo chq"><h4>${nome}${tag?` <span class="rtag noshock">${tag}</span>`:''}</h4>${campos.map(([k,v])=>`<p><b>${k}:</b> ${v}</p>`).join('')}</div>`;
const CHOQUE=`<p><b>Choque</b> é uma falha aguda da circulação: o sangue não leva oxigênio suficiente para os tecidos (<b>hipoperfusão</b>). Sem tratamento, as células passam a funcionar sem oxigênio, produzem <b>lactato</b> e os órgãos começam a falhar. A pressão baixa é comum, mas o choque pode começar <b>antes</b> da hipotensão.</p>
<div class="macete"><p class="macete-t"><b>Sinais de alerta de choque</b></p>
<p>• <b>Hipotensão:</b> PAS abaixo de 90 mmHg ou PAM abaixo de 65 mmHg</p>
<p>• <b>Taquicardia</b> e pulso fino</p>
<p>• <b>Pele fria, pálida e pegajosa</b>, com enchimento capilar acima de 3 segundos</p>
<p>• <b>Oligúria:</b> diurese abaixo de 0,5 mL/kg/h</p>
<p>• <b>Alteração da consciência:</b> agitação, confusão, sonolência</p>
<p>• <b>Lactato</b> acima de 2 mmol/L</p></div>
<p style="margin-top:14px">O choque é dividido em <b>4 tipos</b>, conforme o que falhou: o <b>volume</b> (o "líquido" do sistema), a <b>bomba</b> (o coração), os <b>vasos</b> (o "encanamento") ou um <b>obstáculo</b> no caminho do sangue.</p>
<div class="chq-wrap"><table class="chq-tab"><thead><tr><th>Tipo</th><th>O que falha</th><th>Débito cardíaco</th><th>Resistência vascular</th><th>Pré-carga (PVC)</th><th>Pele</th></tr></thead><tbody>
<tr><td><b>Hipovolêmico</b></td><td>Falta volume</td><td>↓</td><td>↑</td><td>↓</td><td>Fria</td></tr>
<tr><td><b>Cardiogênico</b></td><td>A bomba</td><td>↓</td><td>↑</td><td>↑</td><td>Fria</td></tr>
<tr><td><b>Distributivo</b></td><td>Os vasos dilatam</td><td>↑ ou normal</td><td>↓</td><td>↓ ou normal</td><td>Quente (no início)</td></tr>
<tr><td><b>Obstrutivo</b></td><td>Algo bloqueia o fluxo</td><td>↓</td><td>↑</td><td>↑</td><td>Fria</td></tr></tbody></table></div>
<p class="pcr-fonte">Na prática, o distributivo é o único com a resistência vascular baixa e a pele quente no início. Cardiogênico e obstrutivo costumam ter turgência jugular (pré-carga alta); o hipovolêmico tem as jugulares colabadas.</p>
${chq('Choque hipovolêmico','Falta volume',[
['O que é','Perda de volume de dentro dos vasos. Com menos sangue voltando ao coração, ele tem pouco para bombear e o débito cai.'],
['Causas','<b>Hemorrágico:</b> trauma, hemorragia digestiva, hemorragia pós-parto, ruptura de aneurisma. <b>Não hemorrágico:</b> diarreia e vômitos intensos, queimaduras extensas, poliúria (cetoacidose), perda para o "terceiro espaço" (pancreatite, obstrução intestinal).'],
['Como reconhecer','Taquicardia (geralmente o primeiro sinal), pele fria, pálida e úmida, sede, jugulares colabadas, enchimento capilar lento, oligúria e, mais tarde, hipotensão e confusão. No hemorrágico, a perda estimada vai de menos de 15% (classe I) a mais de 40% do volume (classe IV).'],
['Tratamento','Controlar a perda (compressão direta, torniquete, cirurgia, endoscopia). Dois acessos venosos calibrosos (14 ou 16 G). Repor volume com cristaloide aquecido e, no hemorrágico, priorizar hemocomponentes (protocolo de transfusão maciça quando indicado). No trauma, o ácido tranexâmico é feito nas primeiras 3 horas.'],
['Cuidados de enfermagem','Puncionar os acessos e colher exames (tipagem e prova cruzada). Aquecer o paciente e as soluções. Monitorizar sinais vitais, SpO2 e diurese (sonda vesical e balanço hídrico). Observar o nível de consciência. Lembrar da <b>tríade letal</b> do sangramento: hipotermia, acidose e coagulopatia.']])}
${chq('Choque cardiogênico','Falha da bomba',[
['O que é','O coração não consegue bombear o sangue, mesmo com volume suficiente. O sangue "represa" antes do coração e os pulmões ficam congestos.'],
['Causas','Infarto agudo do miocárdio (a principal), insuficiência cardíaca descompensada, arritmias graves, miocardite, complicações mecânicas do infarto (rotura de músculo papilar ou do septo) e valvopatias agudas.'],
['Como reconhecer','Hipotensão, pele fria e pegajosa, oligúria e sinais de congestão: falta de ar, crepitações pulmonares, ortopneia, turgência jugular, edema. Pode haver dor torácica e alterações no ECG.'],
['Tratamento','Tratar a causa (no infarto, reperfusão o quanto antes, de preferência por angioplastia). Inotrópico (dobutamina) para melhorar a contração e vasopressor (noradrenalina) se houver hipotensão. Volume só com muita cautela e se não houver congestão. Suporte ventilatório (VNI ou intubação) e, em casos graves, dispositivos de assistência (balão intra-aórtico, ECMO).'],
['Cuidados de enfermagem','ECG de 12 derivações em até 10 minutos da chegada. Oxigênio se SpO2 abaixo de 90%. Cabeceira elevada se a pressão permitir. Monitorização contínua, controle rigoroso de balanço hídrico e diurese, ausculta pulmonar frequente. Bomba de infusão para as drogas vasoativas.']])}
${chq('Choque distributivo','Vasos dilatados',[
['O que é','Os vasos se dilatam e o sangue se espalha num "recipiente" maior. A resistência vascular cai e, mesmo com o coração funcionando, a pressão não se sustenta e o sangue não chega bem aos tecidos.'],
['Tipos e causas','<b>Séptico</b> (o mais comum: infecção grave). <b>Anafilático</b> (reação alérgica grave). <b>Neurogênico</b> (lesão da medula, geralmente acima de T6, que tira o tônus dos vasos). Também a insuficiência adrenal.'],
['Como reconhecer','Hipotensão com pele quente e corada no início (no séptico, pode ficar fria depois), febre ou hipotermia. <b>Anafilático:</b> urticária, inchaço de lábios e língua, chiado, estridor. <b>Neurogênico:</b> hipotensão com <b>bradicardia</b> e pele quente, após trauma raquimedular.'],
['Tratamento','<b>Séptico:</b> medir o lactato, colher hemoculturas <b>antes</b> do antibiótico, iniciar o antibiótico na primeira hora, cristaloide (30 mL/kg) se hipotensão ou lactato alto e noradrenalina para manter PAM de 65 mmHg ou mais. <b>Anafilático:</b> adrenalina <b>intramuscular</b> na face lateral da coxa (0,5 mg em adultos, 0,01 mg/kg em crianças), podendo repetir a cada 5 a 15 minutos, além de oxigênio, volume e retirar o agente. <b>Neurogênico:</b> volume, vasopressor, atropina se bradicardia e imobilização da coluna.'],
['Cuidados de enfermagem','Colher culturas antes do antibiótico e registrar o horário da primeira dose. Monitorizar PAM, lactato, temperatura e diurese. Na anafilaxia, suspender imediatamente a infusão suspeita e manter material de via aérea pronto. No neurogênico, manter a coluna alinhada.']])}
${chq('Choque obstrutivo','Bloqueio do fluxo',[
['O que é','Um obstáculo mecânico impede o coração de se encher ou de ejetar o sangue. O coração em si pode estar bom, mas o sangue não passa.'],
['Causas','<b>Tromboembolismo pulmonar (TEP) maciço</b>, <b>pneumotórax hipertensivo</b> e <b>tamponamento cardíaco</b>. São também causas reversíveis de PCR (os "Ts").'],
['Como reconhecer','Hipotensão com turgência jugular e falta de ar. <b>Pneumotórax hipertensivo:</b> murmúrio vesicular abolido de um lado, hipertimpanismo, desvio da traqueia (sinal tardio). <b>Tamponamento:</b> tríade de Beck (hipotensão, turgência jugular e bulhas abafadas) e pulso paradoxal. <b>TEP:</b> dispneia súbita, dor torácica, taquicardia, hipoxemia e, às vezes, sinais de trombose na perna.'],
['Tratamento','Remover o obstáculo: descompressão com agulha e drenagem do tórax no pneumotórax hipertensivo; pericardiocentese ou drenagem no tamponamento; trombólise (como a alteplase) ou retirada do trombo no TEP maciço. O volume ajuda pouco e só enquanto se prepara o procedimento.'],
['Cuidados de enfermagem','Reconhecer cedo e chamar a equipe médica. Oxigênio e monitorização contínua. Separar o material de punção, drenagem torácica ou pericardiocentese. No TEP com trombólise, observar sangramentos e controlar a pressão.']])}
<p class="pcr-fonte">Em todos os tipos: acesso venoso, monitorização, oxigênio quando a SpO2 estiver baixa, controle da diurese e reavaliação frequente. Se o paciente evoluir para PCR, siga o algoritmo e procure as causas reversíveis (5 Hs e 5 Ts).</p>`;
PCR_TOPICS.push(['Tipos de choque','Hipovolêmico, cardiogênico, distributivo e obstrutivo: causas, sinais, tratamento e cuidados de enfermagem.',CHOQUE]);
PCR_Q.push(
['O que define o choque?','Falha da circulação com oferta insuficiente de oxigênio aos tecidos','Qualquer pressão arterial acima de 140 mmHg','Apenas a perda de sangue','Uma arritmia sem pulso','O choque é hipoperfusão tecidual; a hipotensão é comum, mas pode vir depois.'],
['Qual valor de diurese sugere hipoperfusão no choque?','Abaixo de 0,5 mL/kg/h','Acima de 2 mL/kg/h','Exatamente 1 litro por hora','Diurese não muda no choque','A oligúria mostra que os rins estão recebendo pouco sangue.'],
['Qual tipo de choque é causado pela perda de volume, como hemorragia ou diarreia intensa?','Hipovolêmico','Cardiogênico','Obstrutivo','Neurogênico','Falta volume dentro dos vasos.'],
['No choque hipovolêmico, como costumam estar as veias jugulares?','Colabadas (vazias)','Muito túrgidas','Pulsando acima do normal','Não há relação','Com pouco volume, a pré-carga e a PVC ficam baixas.'],
['Qual a causa mais comum de choque cardiogênico?','Infarto agudo do miocárdio','Pneumotórax hipertensivo','Anafilaxia','Diarreia','O infarto extenso prejudica a força de bombeamento.'],
['No choque cardiogênico, qual cuidado com a reposição de volume?','Fazer com muita cautela, pois o paciente pode estar congesto','Infundir grandes volumes rapidamente','Nunca monitorar a ausculta','Repor só com soro glicosado','Volume em excesso piora a congestão pulmonar.'],
['Qual droga inotrópica é usada para melhorar a contração no choque cardiogênico?','Dobutamina','Atropina','Furosemida em bolus como primeira escolha','Adrenalina intramuscular','A dobutamina aumenta a força de contração.'],
['Qual tipo de choque tem resistência vascular baixa e pele quente no início?','Distributivo','Hipovolêmico','Cardiogênico','Obstrutivo','A vasodilatação aquece a pele e derruba a resistência.'],
['São exemplos de choque distributivo:','Séptico, anafilático e neurogênico','Hemorrágico e por queimadura','Infarto e miocardite','TEP e tamponamento','Todos têm vasodilatação.'],
['No choque séptico, quando colher as hemoculturas?','Antes de iniciar o antibiótico','Depois de 3 dias de antibiótico','Não é necessário colher','Só se o paciente tiver febre acima de 40 °C','Assim o antibiótico não interfere no resultado.'],
['No choque séptico, qual a meta de PAM com noradrenalina?','65 mmHg ou mais','40 mmHg','120 mmHg ou mais','Não há meta','PAM de 65 mmHg ou mais é a meta inicial.'],
['Qual a via e o local da adrenalina no choque anafilático em adulto?','Intramuscular, na face lateral da coxa','Subcutânea, no abdome','Intravenosa em bolus de 1 mg como primeira escolha','Via oral','0,5 mg IM no vasto lateral, podendo repetir a cada 5 a 15 minutos.'],
['Hipotensão com bradicardia e pele quente após trauma de medula sugere:','Choque neurogênico','Choque hipovolêmico','Choque cardiogênico','Tamponamento cardíaco','A lesão medular tira o tônus simpático dos vasos e do coração.'],
['São causas de choque obstrutivo:','TEP maciço, pneumotórax hipertensivo e tamponamento cardíaco','Sepse, anafilaxia e lesão medular','Hemorragia e queimadura','Infarto e arritmia','Um obstáculo mecânico impede o fluxo do sangue.'],
['Hipotensão, turgência jugular e bulhas abafadas (tríade de Beck) sugerem:','Tamponamento cardíaco','Choque hipovolêmico','Choque séptico','Anafilaxia','O líquido no pericárdio impede o coração de se encher.'],
['Qual o tratamento principal do choque obstrutivo?','Remover o obstáculo (drenar, puncionar ou desfazer o trombo)','Apenas grandes volumes de soro','Só antibiótico','Apenas antitérmico','Sem tirar a obstrução, o choque não melhora.']
);
