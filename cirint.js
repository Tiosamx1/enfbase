/* Interativo de instrumentos (Quiz > Interativo). Usa os desenhos do instrumental cirúrgico. Texto próprio do EnfBase. */
/* Pedido do cirurgião: [pedido, ids aceitos, explicação] */
const PED=[
['Preciso cortar o fio da sutura.',['mayor','tesreta'],'Fio se corta com a Mayo reta (ou uma tesoura reta comum), nunca com a Metzenbaum.'],
['Vou dissecar este tecido delicado.',['metzenbaum'],'A Metzenbaum tem lâminas longas e finas, para tecido delicado.'],
['Vou abrir a aponeurose: tesoura forte e curva.',['mayoc'],'Tecido firme e espesso pede a Mayo curva.'],
['Monte uma lâmina para uma incisão grande de pele.',['lam10'],'A lâmina 10 é a de incisões grandes, no cabo nº 3.'],
['Vou drenar este abscesso: lâmina de ponta.',['lam11'],'A lâmina 11 é triangular e entra pela ponta.'],
['Incisão pequena e precisa no rosto.',['lam15'],'A lâmina 15 é pequena, para incisões curtas e precisas.'],
['Me passa o cabo para a lâmina 23.',['cabo4'],'Lâminas de 20 a 25 vão no cabo nº 4.'],
['Cabo fino, tipo caneta, para trabalho delicado.',['cabo7'],'O cabo nº 7 é longo e fino.'],
['Pinça esse vaso que está sangrando.',['kellyc','kellyr','crile','halstedc','halstedr','pean'],'Hemostasia: Kelly, Crile, Halsted (mosquito) ou Péan.'],
['Vaso bem pequeno, no subcutâneo: pinça delicada.',['halstedc','halstedr'],'A Halsted (mosquito) é a menor pinça hemostática.'],
['Preciso passar o fio por trás deste vaso.',['mixter'],'A Mixter tem ponta em ângulo reto: passa por trás e traz o fio.'],
['Pedículo da histerectomia: pinça robusta com dente.',['heaney','kocher'],'Pinça robusta com dente na ponta, como a Heaney.'],
['Fecha esse ducto com clipe.',['clipador'],'O aplicador deixa um clipe metálico no ducto.'],
['Oclusão parcial da aorta, sem parar todo o fluxo.',['satinsky'],'A Satinsky "abraça" só parte do vaso.'],
['Clamp pequeno de mola para esta artéria.',['bulldog'],'A bulldog fecha por mola e é atraumática.'],
['Segura a borda da pele para eu suturar.',['rato','adsond'],'Pele é tecido firme: pinça com dente.'],
['Segura essa alça intestinal sem machucar.',['babcock','debakeyp','anat','duval','collin'],'Víscera pede pinça atraumática, como a Babcock.'],
['Traciona a borda da aponeurose.',['allis','kocher'],'A Allis tem dentes e segura tecido firme.'],
['Prende os campos.',['backhaus'],'A Backhaus é a pinça de campo.'],
['Pinça para a antissepsia da pele.',['cheron','foerster'],'A Cheron segura a gaze com antisséptico.'],
['Pega o colo do útero.',['pozzi','museux'],'Pozzi (ganchos finos) ou Museux (garras fortes).'],
['Retira essa pedra do rim.',['randall'],'A Randall tem concha curva para cálculos.'],
['Vou guiar o tubo na intubação nasotraqueal.',['magill'],'A Magill é angulada para não tapar a visão do laringoscópio.'],
['Segura o pulmão com delicadeza.',['duval','collin'],'Duval (triângulo) e Collin (coração) seguram o pulmão.'],
['Afasta a pele e o subcutâneo aqui, um de cada lado.',['farabeuf','armynavy','sennmiller'],'Farabeuf, usado aos pares, nos planos superficiais.'],
['Afasta o fígado.',['deaver','maleavel'],'O Deaver, em forma de "?", afasta vísceras grandes.'],
['Protege a bexiga embaixo, na cesárea.',['doyen'],'O Doyen é o afastador suprapúbico.'],
['Protege as alças enquanto eu fecho a parede.',['maleavel'],'O maleável é moldado para proteger as vísceras.'],
['Quero um afastador que fique aberto sozinho, com várias garras.',['weitlaner','beckman'],'O Weitlaner é autoestático e tem garras múltiplas.'],
['Afastador autoestático com uma ponta só de cada lado.',['gelpi'],'O Gelpi tem uma ponta afiada de cada lado.'],
['Afastador abdominal com valva central.',['balfour'],'O Balfour tem três valvas.'],
['Vou abrir as costelas.',['finochietto'],'O Finochietto abre as costelas com manivela.'],
['Afastador para apoiar no osso do quadril.',['hohmann'],'O Hohmann tem bico que se apoia no osso.'],
['Garras para afastar a pele da mão.',['volkmann','sennmiller'],'Afastador de garras, como o Volkmann.'],
['Porta-agulha, por favor.',['mayohegar','crilewood','mathieu'],'O Mayo-Hegar é o porta-agulha mais usado.'],
['Sutura de microcirurgia: porta-agulha fino.',['castroviejo'],'O Castroviejo é segurado como caneta.'],
['Agulha para suturar o intestino.',['agcil'],'Víscera pede agulha cilíndrica, que não corta.'],
['Agulha para a pele.',['agcort'],'Pele pede agulha cortante (triangular).'],
['Vou fechar a pele com grampos.',['grampele'],'Grampeador de pele.'],
['Vamos tirar os grampos da ferida.',['remgrampo'],'O removedor dobra o grampo e as pontas saem.'],
['Anastomose colorretal com grampos em anel.',['circular'],'O grampeador circular faz um anel de grampos.'],
['Cortar e grampear o intestino em linha.',['linear'],'O linear cortante grampeia e corta ao mesmo tempo.'],
['Aspira a boca do paciente.',['yankauer'],'A Yankauer é a cânula de aspiração da orofaringe.'],
['Aspiração delicada na neurocirurgia.',['frazier'],'A Frazier é fina e tem furo de controle.'],
['Aspirar muita ascite da cavidade.',['poole'],'A Poole tem bainha cheia de furos e não entope.'],
['Vou dilatar o colo do útero.',['hegar'],'Velas de Hegar, em ordem crescente.'],
['Mede a cavidade uterina antes do DIU.',['histero'],'O histerômetro tem marcas em centímetros.'],
['Curetagem uterina.',['sims'],'A cureta uterina tem alça vazada e cortante.'],
['Coloca o antisséptico num recipiente na mesa.',['cupula'],'A cúpula é para soluções.'],
['Me dá algo para o paciente vomitar.',['cubarim'],'A cuba rim encaixa junto ao corpo.'],
['Vou retirar um enxerto de pele.',['dermatomo'],'O dermátomo regula a espessura do enxerto.'],
['Vou cortar o osso com fio.',['gigli'],'A serra de Gigli é um fio serrilhado.'],
['Cortar o osso com golpes: bisel duplo.',['osteotomo'],'O osteótomo tem bisel dos dois lados.'],
['Tirar lascas do osso: bisel de um lado.',['cinzel'],'O cinzel tem bisel único.'],
['Me passa o martelo.',['martelo'],'Martelo cirúrgico, para osteótomo e cinzel.'],
['Laminectomia: tirar osso aos pouquinhos.',['kerrison'],'A Kerrison tem forma de pistola.'],
['Remover fragmentos de osso, com a boca em concha.',['goiva'],'A goiva "morde" o osso.'],
['Raspar o osso.',['curetaos'],'A cureta óssea tem concha cortante.'],
['Descolar o periósteo.',['rugina'],'A rugina descola o periósteo.'],
['Vamos fazer o pneumoperitônio.',['veress'],'A agulha de Veress insufla o CO2.'],
['Portal de 10 mm para a óptica.',['trocarte'],'O trocarte é a porta de entrada na parede.'],
['Dissecar o triângulo de Calot por vídeo.',['maryland'],'A Maryland disseca.'],
['Segurar o fundo da vesícula por vídeo.',['grasper'],'A pinça de apreensão segura e traciona.'],
['Clipar o ducto cístico por vídeo.',['cliplap'],'Clipador laparoscópico.'],
['Cortar por vídeo.',['tesouralap'],'Tesoura laparoscópica.'],
['Lavar e aspirar a cavidade por vídeo.',['aspirlap'],'Cânula de aspiração e irrigação.'],
['Liga a câmera: precisamos ver a cavidade.',['otica'],'A óptica leva luz e imagem.'],
['Corta esse curativo sem ferir a pele.',['lister'],'A Lister tem ponta romba achatada.'],
['Vamos retirar os pontos.',['spencer','iris'],'A Spencer tem gancho para passar por baixo do fio.'],
['Coagula esse vaso com corrente.',['eletro'],'Bisturi elétrico: botão azul coagula.'],
['Vou abrir a artéria.',['potts','lam11'],'A tesoura de Potts amplia a arteriotomia.'],
['Explora o trajeto dessa fístula.',['estilete','tenta'],'O estilete tem ponta em oliva e não perfura.'],
['Pinça para segurar tecido no nariz, sem tapar a visão.',['baioneta'],'A baioneta tira a mão da linha de visão.'],
['Afasta a língua para a amigdalectomia.',['abaixador'],'Abaixador de língua.'],
['Abre a vagina para ver o colo.',['especvag'],'Espéculo vaginal.'],
['Abre a narina para eu ver o sangramento.',['especnasal'],'Espéculo nasal.']
];
const CI={mode:'ped',r:null,score:0,n:0,streak:0,best:0,mesa:null};
const ciPick=(a,k)=>shuffle(a.slice()).slice(0,k);
const ciIt=id=>CIR.find(x=>x.id===id);
function ciStat(ok){const st=S.stats.ins||(S.stats.ins=[0,0]);st[1]++;if(ok)st[0]++;CI.n++;if(ok){CI.score++;CI.streak++;CI.best=Math.max(CI.best,CI.streak)}else CI.streak=0;save()}
const ciScore=()=>`<p class="ci-sc"><span>${CI.score} de ${CI.n} acertos</span>${CI.streak>1?`<span class="ci-streak">🔥 ${CI.streak} seguidos</span>`:''}</p>`;
const ciNc=it=>`<div class="ci-nc"><p><b>Não confunda:</b> ${esc(it.nc.a[0])} × ${esc(it.nc.b[0])}</p><div class="cf-pair">${[it.nc.a,it.nc.b].map(([n,z])=>`<figure>${cirZoomSvg(z)}<figcaption><b>${esc(n)}:</b> ${ZT(z).toLowerCase()}</figcaption></figure>`).join('')}</div><p>${esc(it.nc.t)}</p></div>`;
const ciSee=id=>`<button class="link" data-cir-open="${id}">Ver ficha de ${esc(ciIt(id).n)}</button>`;

/* 1. Pedido do cirurgião */
function ciPedNew(){const p=PED[Math.floor(Math.random()*PED.length)];const ok=p[1].filter(ciIt);const right=ok[Math.floor(Math.random()*ok.length)];
  const others=ciPick(CIR.filter(x=>!p[1].includes(x.id)),7).map(x=>x.id);
  CI.r={p,right,tiles:shuffle([right,...others]),done:false,pick:null}}
function ciPedHtml(){if(!CI.r)ciPedNew();const r=CI.r;
  return `<div class="ci-ask"><span class="ci-ico" aria-hidden="true">🩺</span><div><p class="fld-label">O cirurgião pede:</p><p class="ci-q">"${esc(r.p[0])}"</p></div></div>
<div class="ci-grid">${r.tiles.map(id=>{const it=ciIt(id),st=!r.done?'':r.p[1].includes(id)&&(id===r.pick||id===r.right)?' ok':id===r.pick?' no':' dim';
  return `<button class="ci-tile${st}" data-t="${id}" ${r.done?'disabled':''} aria-label="${r.done?esc(it.n):'Instrumento sem nome'}">${cirMini(it.d)}<span>${r.done?esc(it.n):'?'}</span></button>`}).join('')}</div>
${r.done?ciPedFb():''}`}
function ciPedFb(){const r=CI.r,ok=r.p[1].includes(r.pick),it=ciIt(r.right),w=ciIt(r.pick);
  return `<div class="fb ${ok?'ok':'no'}"><h3>${ok?'Correto!':'Não era esse'}</h3><p>${ok?'':`Você pegou <b>${esc(w.n)}</b>. O certo era <b>${esc(it.n)}</b>. `}${esc(r.p[2])}</p>${ok?'':ciNc(it)}<div class="ci-act">${ciSee(r.right)}<button class="btn" id="ci-next">Próximo pedido</button></div></div>`}
function ciPedBind(){document.querySelectorAll('.ci-tile[data-t]').forEach(b=>b.onclick=()=>{const r=CI.r;if(r.done)return;r.pick=b.dataset.t;r.done=true;
  const ok=r.p[1].includes(r.pick);if(ok)r.right=r.pick;ciStat(ok);renderCirInt();const f=$('#cirint .fb');if(f)f.scrollIntoView({block:'nearest',behavior:'smooth'})});
  const n=$('#ci-next');if(n)n.onclick=()=>{ciPedNew();renderCirInt();$('#cirint').scrollIntoView({block:'start'})}}

/* 2. Monte a mesa */
const MG=[['die','Diérese'],['hem','Hemostasia'],['pre','Preensão'],['afa','Afastamento'],['sin','Síntese'],['esp','Especiais e vídeo']];
const mgOf=it=>it.g==='lap'?'esp':it.g;
function ciMesaNew(){const items=[];MG.forEach(([g])=>items.push(...ciPick(CIR.filter(x=>mgOf(x)===g),2).map(x=>x.id)));CI.mesa={items:shuffle(items),place:{},sel:null,done:false}}
function ciMesaHtml(){if(!CI.mesa)ciMesaNew();const m=CI.mesa;
  const tile=id=>{const it=ciIt(id),st=m.done?(m.place[id]===mgOf(it)?' ok':' no'):'';
    return `<button class="ci-tile sm${st}${m.sel===id?' sel':''}" data-m="${id}" draggable="${!m.done}" ${m.done?'disabled':''}>${cirMini(it.d)}<span>${esc(it.n)}</span>${m.done&&m.place[id]!==mgOf(it)?`<em>Certo: ${CIR_G[it.g]}</em>`:''}</button>`};
  const free=m.items.filter(id=>!m.place[id]);const all=!free.length;
  const hits=m.items.filter(id=>m.place[id]===mgOf(ciIt(id))).length;
  return `<p class="mani-how"><b>Como jogar:</b> toque em um instrumento e depois no grupo (ou arraste). Para trocar, toque nele de novo.</p>
<div class="ci-pool" data-bin="">${free.map(tile).join('')||(m.done?'<p class="ci-empty">Toque em <b>Nova mesa</b> para jogar de novo.</p>':'<p class="ci-empty">Todos na mesa. Toque em <b>Conferir</b>.</p>')}</div>
<div class="ci-bins">${MG.map(([g,l])=>`<div class="ci-bin${m.sel&&!m.done?' tgt':''}" data-bin="${g}"><h4>${l}</h4><div>${m.items.filter(id=>m.place[id]===g).map(tile).join('')}</div></div>`).join('')}</div>
<div class="mani-btns"><button class="btn" id="ci-mok" ${all&&!m.done?'':'disabled'}>Conferir</button><button class="btn ghost" id="ci-mnew">Nova mesa</button></div>
${m.done?`<div class="fb ${hits===m.items.length?'ok':'no'}"><h3>${hits} de ${m.items.length} no lugar certo</h3><p>${hits===m.items.length?'Mesa montada sem erros!':'Os que estão em vermelho mostram o grupo certo.'}</p></div>`:''}`}
function ciMesaBind(){const m=CI.mesa;
  const put=(id,g)=>{if(m.done)return;if(g)m.place[id]=g;else delete m.place[id];m.sel=null;renderCirInt()};
  document.querySelectorAll('[data-m]').forEach(b=>{b.onclick=e=>{e.stopPropagation();if(m.done)return;
      const id=b.dataset.m;if(m.sel&&m.sel!==id){put(m.sel,m.place[id]||'');return}
      m.sel=m.sel===id?null:id;renderCirInt()};
    b.ondragstart=e=>{e.dataTransfer.setData('text/plain',b.dataset.m)}});
  document.querySelectorAll('[data-bin]').forEach(z=>{z.onclick=()=>{if(m.sel)put(m.sel,z.dataset.bin)};
    z.ondragover=e=>e.preventDefault();z.ondrop=e=>{e.preventDefault();put(e.dataTransfer.getData('text/plain'),z.dataset.bin)}});
  $('#ci-mok').onclick=()=>{m.done=true;m.items.forEach(id=>ciStat(m.place[id]===mgOf(ciIt(id))));renderCirInt()};
  $('#ci-mnew').onclick=()=>{ciMesaNew();renderCirInt()}}

/* 3. Aponte a parte */
function ciPartNew(){let it,b,t;do{it=CIR[Math.floor(Math.random()*CIR.length)];b=cirBody(it)}while(b.parts.length<3);
  t=b.parts[Math.floor(Math.random()*b.parts.length)];CI.r={id:it.id,b,t,done:false,tap:null,ok:false}}
function ciPartHtml(){if(!CI.r)ciPartNew();const r=CI.r,b=r.b,it=ciIt(r.id);
  const xs=b.parts.map(p=>p[1]),x0=Math.max(0,Math.min(...xs,95)-40),x1=Math.min(340,Math.max(...xs,235)+40);
  const lab=r.done?b.parts.map(([t,x,y])=>{const hit=t===r.t[0];return `<circle cx="${x}" cy="${y}" r="${hit?7:4}" fill="${hit?'var(--ok)':'#0f766e'}" stroke="#fff" stroke-width="2"/><text x="${x+10}" y="${y+4}" font-size="${hit?14:12}" font-weight="700" fill="${hit?'var(--ok)':'currentColor'}" paint-order="stroke" stroke="var(--surface)" stroke-width="4">${esc(t)}</text>`}).join('')+(r.tap?`<path d="M${r.tap[0]-7} ${r.tap[1]-7}l14 14M${r.tap[0]+7} ${r.tap[1]-7}l-14 14" stroke="${r.ok?'var(--ok)':'var(--bad)'}" stroke-width="3"/>`:''):'';
  return `<div class="ci-ask"><span class="ci-ico" aria-hidden="true">👆</span><div><p class="fld-label">${esc(it.n)}</p><p class="ci-q">Toque em: <b>${esc(r.t[0])}</b></p></div></div>
<div class="ci-part"><svg id="ci-svg" viewBox="${x0} 0 ${x1-x0} ${b.Hh}" role="img" aria-label="Desenho de ${esc(it.n)} sem os nomes das partes">${b.body}${lab}</svg></div>
${r.done?`<div class="fb ${r.ok?'ok':'no'}"><h3>${r.ok?'Correto!':'Não foi aí'}</h3><p>${r.ok?'':`A parte <b>${esc(r.t[0])}</b> está marcada em verde. `}Veja todas as partes no desenho.</p><div class="ci-act">${ciSee(r.id)}<button class="btn" id="ci-next">Próximo</button></div></div>`:''}`}
function ciPartBind(){const sv=$('#ci-svg'),r=CI.r;
  if(!r.done)sv.onclick=e=>{const pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(sv.getScreenCTM().inverse());
    const d=p=>Math.hypot(p[1]-q.x,p[2]-q.y);const near=r.b.parts.reduce((a,p)=>d(p)<d(a)?p:a);
    r.tap=[q.x,q.y];r.ok=d(r.t)<22||(near[0]===r.t[0]&&d(r.t)<70);r.done=true;ciStat(r.ok);renderCirInt()};
  const n=$('#ci-next');if(n)n.onclick=()=>{ciPartNew();renderCirInt()}}

/* 4. Adivinhe pela ponta */
function ciTipNew(){const it=CIR[Math.floor(Math.random()*CIR.length)],z=it.d.zoom;
  const others=ciPick(CIR.filter(x=>x.d.zoom!==z&&x.id!==it.id),3);CI.r={id:it.id,z,opts:shuffle([it.id,...others.map(x=>x.id)]),done:false,pick:null}}
function ciTipHtml(){if(!CI.r)ciTipNew();const r=CI.r,it=ciIt(r.id);
  return `<div class="ci-ask"><span class="ci-ico" aria-hidden="true">🔍</span><div><p class="ci-q">De qual instrumento é esta ponta?</p></div></div>
<div class="ci-tip">${cirZoomSvg(r.z,'Detalhe da ponta')}${r.done?`<p>${ZT(r.z)}</p>`:''}</div>
<div class="opts">${r.opts.map((id,i)=>{const st=!r.done?'':id===r.id?' right':id===r.pick?' wrong':' dim';return `<button class="opt${st}" data-o="${id}" ${r.done?'disabled':''}><b>${'ABCD'[i]}</b><span>${esc(ciIt(id).n)}</span></button>`}).join('')}</div>
${r.done?`<div class="fb ${r.pick===r.id?'ok':'no'}"><h3>${r.pick===r.id?'Correto!':'Resposta incorreta'}</h3><p>${esc(it.n)}: ${esc(it.rec)}</p>${r.pick===r.id?'':ciNc(it)}<div class="ci-act">${ciSee(r.id)}<button class="btn" id="ci-next">Próxima</button></div></div>`:''}`}
function ciTipBind(){document.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const r=CI.r;r.pick=b.dataset.o;r.done=true;ciStat(r.pick===r.id);renderCirInt()});
  const n=$('#ci-next');if(n)n.onclick=()=>{ciTipNew();renderCirInt();$('#cirint').scrollIntoView({block:'start'})}}

const CI_MODES=[['ped','Pedido do cirurgião',ciPedHtml,ciPedBind],['mesa','Monte a mesa',ciMesaHtml,ciMesaBind],['part','Aponte a parte',ciPartHtml,ciPartBind],['tip','Adivinhe pela ponta',ciTipHtml,ciTipBind]];
function renderCirInt(){const box=$('#cirint');if(!box)return;const m=CI_MODES.find(x=>x[0]===CI.mode);
  box.innerHTML=`<div class="opt-group ci-modes">${CI_MODES.map(([k,l])=>`<button class="chip" data-cm="${k}" aria-pressed="${CI.mode===k}">${l}</button>`).join('')}</div>${CI.n?ciScore():''}<div class="panel ci-box">${m[2]()}</div>`;
  box.querySelectorAll('[data-cm]').forEach(b=>b.onclick=()=>{if(CI.mode===b.dataset.cm)return;CI.mode=b.dataset.cm;CI.r=null;renderCirInt()});
  m[3]()}
