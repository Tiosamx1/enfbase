/* Exercícios de prescrição e tabela de unidades (aba Cálculos e Quiz > Interativo). Texto próprio do EnfBase.
   Os casos são para treino de cálculo; apresentações comuns no Brasil, mas confira sempre o rótulo da sua unidade. */
const nf=(v,d=2)=>Number(v).toLocaleString('pt-BR',{maximumFractionDigits:d});
const pnum=x=>{x=String(x).trim();if(x.includes(','))return parseFloat(x.replace(/\./g,'').replace(',','.'));if(/^\d{1,3}(\.\d{3})+$/.test(x))return parseFloat(x.replace(/\./g,''));return parseFloat(x)};
const pk=a=>a[Math.floor(Math.random()*a.length)];
const R3=(q,u,v,p)=>`<div class="rule"><span>${nf(q,3)} ${u}</span><span>—</span><span>${nf(v,3)} mL</span><span>${nf(p,3)} ${u}</span><span>—</span><span>x mL</span></div>`;
const PX=[
/* 1. frascos/ampolas necessários */
()=>{const [n,u,F,P,V]=pk([['Penicilina G benzatina','UI',600000,1200000,2],['Penicilina G benzatina','UI',1200000,2400000,4],['Penicilina G benzatina','UI',600000,2400000,2],['Ceftriaxona','mg',1000,2000,10],['Oxacilina','mg',500,2000,5],['Vancomicina','mg',500,1000,10],['Ampicilina','mg',1000,2000,5]]);
  const f=P/F;return {tipo:'Frascos necessários',txt:`Prescrição: <b>${n} ${nf(P)} ${u}</b>. Na unidade só há frascos de <b>${nf(F)} ${u}</b>. Considere que cada frasco, depois de reconstituído, fica com <b>${V} mL</b>.`,
  asks:[['Quantos frascos usar?',f,'frascos'],['Quantos mL aspirar no total?',f*V,'mL']],
  steps:`<p>Frascos: ${nf(P)} ÷ ${nf(F)} = <b>${f} frascos</b>.</p><p>Cada frasco tem ${V} mL, e a dose usa o conteúdo inteiro de cada um: ${f} × ${V} = <b>${nf(f*V)} mL</b> no total.</p>`}},
/* 2. mL a aspirar da ampola */
()=>{const [n,q,v,ps]=pk([['Dipirona',1000,2,[500,1000]],['Furosemida',20,2,[10,20,40]],['Dexametasona',10,2.5,[4,8]],['Ondansetrona',8,4,[4,8]],['Metoclopramida',10,2,[5,10]],['Tramadol',100,2,[50,100]],['Morfina',10,1,[2,4,5]],['Diclofenaco',75,3,[50,75]]]);
  const p=pk(ps),u='mg',ml=p*v/q,amp=Math.ceil(p/q-1e-9);
  return {tipo:'Quantos mL aspirar',txt:`Prescrição: <b>${n} ${nf(p)} mg</b>. Disponível: ampola de <b>${nf(q)} mg em ${nf(v)} mL</b>.`,
  asks:[['Quantos mL aspirar?',ml,'mL']].concat(amp>1?[['Quantas ampolas usar?',amp,'ampolas']]:[]),
  steps:`<p>Regra de três:</p>${R3(q,u,v,p)}<p>x = ${nf(p)} × ${nf(v)} ÷ ${nf(q)} = <b>${nf(ml)} mL</b>${amp>1?` (${amp} ampolas)`:''}.</p>`}},
/* 3. reconstituição */
()=>{const [n,q,v,ps]=pk([['Ceftriaxona',1000,10,[500,750]],['Cefazolina',1000,10,[500,250]],['Oxacilina',500,5,[250,400]],['Ampicilina',1000,5,[500,250]],['Cefalotina',1000,10,[500,750]]]);
  const p=pk(ps),ml=p*v/q;return {tipo:'Reconstituição',txt:`Prescrição: <b>${n} ${nf(p)} mg</b>. Disponível: frasco-ampola de <b>${q>=1000?nf(q/1000)+' g':nf(q)+' mg'}</b> em pó, reconstituído com <b>${v} mL</b> de diluente.`,
  asks:[['Quantos mL aspirar?',ml,'mL']],
  steps:`${q>=1000?`<p>Mesma unidade: ${nf(q/1000)} g = <b>${nf(q)} mg</b>.</p>`:''}<p>Regra de três:</p>${R3(q,'mg',v,p)}<p>x = ${nf(p)} × ${v} ÷ ${nf(q)} = <b>${nf(ml)} mL</b>.</p>`}},
/* 4. conversão mcg/mg */
()=>{const [n,qmg,v,pmc]=pk([['Adrenalina',1,1,[300,500]],['Fentanil',0.5,10,[50,100]],['Atropina',0.5,1,[500,1000]],['Naloxona',0.4,1,[200,400]],['Digoxina',0.5,2,[250]]]);
  const p=pk(pmc),pm=p/1000,ml=pm*v/qmg;return {tipo:'Conversão de unidades',txt:`Prescrição: <b>${n} ${nf(p)} mcg</b>. Disponível: ampola de <b>${nf(qmg)} mg em ${v} mL</b>.`,
  asks:[['Quantos mL aspirar?',ml,'mL']],
  steps:`<p>Primeiro, mesma unidade: ${nf(p)} mcg ÷ 1.000 = <b>${nf(pm,3)} mg</b>.</p>${R3(qmg,'mg',v,pm)}<p>x = ${nf(pm,3)} × ${v} ÷ ${nf(qmg)} = <b>${nf(ml)} mL</b>.</p>`}},
/* 5. insulina */
()=>{const p=pk([4,6,8,10,12,15,20,24,30]),t=pk(['regular','NPH']);return {tipo:'Insulina',txt:`Prescrição: <b>Insulina ${t} ${p} UI</b> via subcutânea. Disponível: frasco de <b>100 UI/mL</b> (U-100).`,
  asks:[['Quantos mL aspirar?',p/100,'mL']],
  steps:`<p>100 UI — 1 mL; ${p} UI — x.</p><p>x = ${p} × 1 ÷ 100 = <b>${nf(p/100)} mL</b>.</p><p class="tip">Na seringa de insulina U-100, cada marca é 1 UI: aspire até a marca <b>${p}</b>.</p>`}},
/* 6. heparina */
()=>{const p=pk([2500,5000,7500,10000]);return {tipo:'Heparina',txt:`Prescrição: <b>Heparina ${nf(p)} UI</b>. Disponível: frasco de <b>25.000 UI em 5 mL</b>.`,
  asks:[['Quantos mL aspirar?',p*5/25000,'mL']],
  steps:`${R3(25000,'UI',5,p)}<p>x = ${nf(p)} × 5 ÷ 25.000 = <b>${nf(p*5/25000)} mL</b>.</p><p class="tip">Heparina é de alta vigilância: faça dupla checagem.</p>`}},
/* 7. gotejamento */
()=>{const [V,T]=pk([[500,6],[500,8],[1000,8],[1000,12],[1500,24],[1000,24],[500,4],[250,2]]);const g=V/(T*3),mg=V/T;
  return {tipo:'Gotejamento',txt:`Prescrição: <b>Soro fisiológico 0,9% ${V} mL</b> para correr em <b>${T} horas</b>.`,
  asks:[['Quantas gotas por minuto?',Math.round(g),'gotas/min',1],['Quantas microgotas por minuto?',Math.round(mg),'microgotas/min',1]],
  steps:`<p>Gotas/min = volume ÷ (tempo em horas × 3) = ${V} ÷ (${T} × 3) = ${nf(g,1)} ≈ <b>${Math.round(g)} gotas/min</b>.</p><p>Microgotas/min = volume ÷ tempo em horas = ${V} ÷ ${T} = ${nf(mg,1)} ≈ <b>${Math.round(mg)} microgotas/min</b> (igual aos mL/h na bomba).</p>`}},
/* 8. soluções em % */
()=>{const [n,pc,V,sol]=pk([['Soro glicosado 5%',5,500,'glicose'],['Soro glicosado 5%',5,1000,'glicose'],['Soro glicosado 10%',10,500,'glicose'],['Soro fisiológico 0,9%',0.9,1000,'cloreto de sódio'],['Soro fisiológico 0,9%',0.9,500,'cloreto de sódio'],['Glicose 50%',50,10,'glicose']]);
  const g=pc*V/100;return {tipo:'Soluções em %',txt:`Quantos gramas de <b>${sol}</b> há em <b>${V} mL de ${n}</b>?`,
  asks:[['Gramas de '+sol,g,'g']],
  steps:`<p>${nf(pc)}% quer dizer ${nf(pc)} g em cada 100 mL.</p><div class="rule"><span>${nf(pc)} g</span><span>—</span><span>100 mL</span><span>x g</span><span>—</span><span>${V} mL</span></div><p>x = ${nf(pc)} × ${V} ÷ 100 = <b>${nf(g)} g</b>.</p>`}}
];
const PS={c:null,ans:[],done:false,n:0,ok:0,stat:'calc'};
const pnear=(a,b,t)=>Math.abs(a-b)<=(t!=null?t:Math.max(0.011,Math.abs(b)*0.02));
function prescHtml(){if(!PS.c)PS.c=pk(PX)();const c=PS.c;
  const right=PS.done&&c.asks.every((a,i)=>pnear(PS.ans[i],a[1],a[3]));
  return `${PS.n?`<p class="ci-sc"><span>${PS.ok} de ${PS.n} acertos</span></p>`:''}<div class="ci-ask"><span class="ci-ico" aria-hidden="true">📋</span><div><p class="fld-label">${c.tipo}</p><p class="ci-q" style="font-size:16px;font-weight:500">${c.txt}</p></div></div>
<div class="calc">${c.asks.map((a,i)=>{const ok=PS.done?pnear(PS.ans[i],a[1],a[3]):null;return `<div class="field full"><label for="px-${i}">${a[0]} <small>(${a[2]})</small></label><input id="px-${i}" type="text" inputmode="decimal" autocomplete="off" value="${PS.ans[i]!=null&&!isNaN(PS.ans[i])?nf(PS.ans[i],3):''}" ${PS.done?'disabled':''} class="${ok===true?'in-ok':ok===false?'in-no':''}">${ok===false?`<small class="px-r">Certo: ${nf(a[1])} ${a[2]}</small>`:''}</div>`}).join('')}</div>
<div class="mani-btns" style="margin-top:12px"><button class="btn" id="px-ok" ${PS.done?'disabled':''}>Conferir</button><button class="btn ghost" id="px-new">${PS.done?'Próximo exercício':'Pular'}</button></div>
${PS.done?`<div class="fb ${right?'ok':'no'}"><h3>${right?'Correto!':'Veja a resolução'}</h3><div class="dz-steps">${c.steps}</div></div>`:''}`}
function prescBind(box,rer){const ok=box.querySelector('#px-ok');
  if(ok)ok.onclick=()=>{const c=PS.c;PS.ans=c.asks.map((a,i)=>pnum(box.querySelector('#px-'+i).value));
    if(PS.ans.some(isNaN)){toast('Preencha todas as respostas com números');return}
    PS.done=true;const r=c.asks.every((a,i)=>pnear(PS.ans[i],a[1],a[3]));PS.n++;if(r)PS.ok++;const st=S.stats[PS.stat]||(S.stats[PS.stat]=[0,0]);st[1]++;if(r)st[0]++;save();rer()};
  box.querySelector('#px-new').onclick=()=>{PS.c=pk(PX)();PS.ans=[];PS.done=false;rer()};
  box.querySelectorAll('input').forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter'&&ok)ok.click()}))}
function renderPresc(id){const box=document.getElementById(id);if(!box)return;box.innerHTML=prescHtml();prescBind(box,()=>renderPresc(id))}

/* tabela e conversor de unidades */
const UW=[['kg','quilograma',1e6],['g','grama',1e3],['mg','miligrama',1],['mcg','micrograma (µg)',1e-3],['ng','nanograma',1e-6]];
const UNIT_HTML=`<div class="panel" id="un-tab"><h2>Unidades de peso</h2><p class="sub">Cada degrau vale 1.000 vezes o de baixo.</p>
<div class="un-stair">${UW.map(([u,n],i)=>`<div class="un-step" style="--i:${i}"><b>${u}</b><span>${n}</span></div>${i<UW.length-1?'<div class="un-arr"><span>× 1.000 ↓</span><span>↑ ÷ 1.000</span></div>':''}`).join('')}</div>
<p class="dz-tip-b"><b>Descer</b> (unidade maior para menor): <b>multiplica</b> por 1.000. <b>Subir</b> (menor para maior): <b>divide</b> por 1.000.</p>
<div class="chq-wrap"><table class="chq-tab un-t"><thead><tr><th>Equivale</th><th>a</th></tr></thead><tbody>
<tr><td>1 kg</td><td>1.000 g</td></tr><tr><td>1 g</td><td>1.000 mg</td></tr><tr><td>1 mg</td><td>1.000 mcg</td></tr><tr><td>1 mcg</td><td>1.000 ng</td></tr>
<tr><td>1.000 mg</td><td>1 g</td></tr><tr><td>500 mg</td><td>0,5 g</td></tr><tr><td>1.000 mcg</td><td>1 mg</td></tr><tr><td>500 mcg</td><td>0,5 mg</td></tr><tr><td>1 g</td><td>1.000.000 mcg</td></tr><tr><td>0,1 mg</td><td>100 mcg</td></tr></tbody></table></div>
<p class="fld-label" style="margin-top:14px">Converter</p><div class="calc dz"><div class="field full"><label for="un-v">Valor</label><div class="dz-u"><input id="un-v" type="text" inputmode="decimal" value="1000" autocomplete="off"><select id="un-u" aria-label="Unidade">${UW.map(([u])=>`<option${u==='mg'?' selected':''}>${u}</option>`).join('')}</select></div></div></div>
<div class="out" id="un-out"></div>
<p class="fld-label" style="margin-top:14px">Volume e gotas</p><div class="chq-wrap"><table class="chq-tab un-t"><tbody><tr><td>1 L</td><td>1.000 mL</td></tr><tr><td>1 mL</td><td>20 gotas</td></tr><tr><td>1 mL</td><td>60 microgotas</td></tr><tr><td>1 gota</td><td>3 microgotas</td></tr><tr><td>1 mL</td><td>1 cc (centímetro cúbico)</td></tr></tbody></table></div>
<p class="pcr-fonte"><b>UI</b> (unidades internacionais) e <b>mEq</b> (miliequivalentes) não são unidades de peso: não dá para converter em mg. Use sempre a unidade que está no rótulo. Escreva "mcg" por extenso ou "micrograma" para não confundir com "mg".</p></div>`;
function unitCalc(){const v=pnum($('#un-v').value),u=$('#un-u').value,f=UW.find(x=>x[0]===u)[2];
  $('#un-out').innerHTML=isFinite(v)&&v>=0?UW.filter(x=>x[0]!==u).map(([uu,,ff])=>`<div><span>${uu}</span><strong>${(v*f/ff).toLocaleString('pt-BR',{maximumFractionDigits:6})}</strong></div>`).join(''):''}
function initCalcExtras(){const a=$('#calc-units');if(a&&!a.innerHTML){a.innerHTML=UNIT_HTML;$('#un-v').addEventListener('input',unitCalc);$('#un-u').addEventListener('change',unitCalc);unitCalc()}renderPresc('presc-calc')}
document.addEventListener('DOMContentLoaded',()=>{if($('#calc-units'))initCalcExtras()});
