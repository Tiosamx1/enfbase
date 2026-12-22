/* Aba Sugestões: envia ideias para a plataforma (guardadas em "sugestoes/" pela função /api/erro). Anônimo. */
const SUG_T=['Conteúdo novo','Medicamento que falta','Quiz e simulado','Exercício interativo','Visual e facilidade de uso','Outro'];
const SUG={t:'',busy:false,done:false};
function renderSug(){const b=$('#sug-body');if(!b||(b.innerHTML&&!SUG.done))return;SUG.done=false;SUG.t='';
  b.innerHTML=`<form class="panel" id="sug-f" novalidate><h2>O que podemos melhorar?</h2><p class="sub">Peça um conteúdo, um medicamento, um exercício ou conte o que atrapalha seu estudo.</p>
<p class="fld-label" id="sug-tl">Sobre o quê?</p><div class="opt-group" id="sug-t" role="group" aria-labelledby="sug-tl">${SUG_T.map(t=>`<button type="button" class="chip" aria-pressed="false" data-t="${t}">${t}</button>`).join('')}</div>
<label class="fld-label" for="sug-x" style="display:block;margin-top:14px">Sua sugestão</label><textarea id="sug-x" class="sug-x" rows="6" maxlength="1500" aria-describedby="sug-h sug-e" placeholder="Ex.: queria uma parte sobre vacinas, com calendário e vias."></textarea>
<input id="sug-site" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">
<p class="hint" id="sug-h">A sugestão é anônima: não enviamos seu usuário, por isso não dá para responder. Não escreva dados de pacientes.</p><p class="err" id="sug-e" role="alert"></p>
<button class="btn full" type="submit" id="sug-ok" style="margin-top:8px">Enviar sugestão</button></form>
<p class="note">Achou um erro em um medicamento? Abra a ficha dele e toque em "Encontrou um erro? Avise".</p>`;
  $('#sug-t').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;SUG.t=SUG.t===c.dataset.t?'':c.dataset.t;document.querySelectorAll('#sug-t .chip').forEach(x=>x.setAttribute('aria-pressed',x.dataset.t===SUG.t))};
  $('#sug-x').oninput=()=>{$('#sug-e').textContent=''};
  $('#sug-f').onsubmit=async e=>{e.preventDefault();if(SUG.busy)return;const t=$('#sug-x').value.trim(),er=$('#sug-e'),ok=$('#sug-ok');
    if(t.length<5){er.textContent='Escreva sua sugestão com um pouco mais de detalhe.';$('#sug-x').focus();return}
    SUG.busy=true;ok.disabled=true;ok.textContent='Enviando…';er.textContent='';
    try{const r=await fetch('/api/erro',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({tipo:'sugestao',item:SUG.t||'Sem tema',texto:t,site:$('#sug-site').value})});if(!r.ok)throw 0;
      SUG.done=true;$('#sug-body').innerHTML=`<div class="panel sug-ok" role="status"><h2 tabindex="-1" id="sug-tk">Sugestão enviada</h2><p>Obrigado por ajudar a melhorar o EnfBase!</p><button type="button" class="btn ghost full" id="sug-n">Enviar outra sugestão</button></div>`;$('#sug-tk').focus();$('#sug-n').onclick=renderSug}
    catch(x){ok.disabled=false;ok.textContent='Enviar sugestão';er.textContent='Não foi possível enviar agora. Seu texto continua aqui: verifique a internet e tente de novo.'}
    SUG.busy=false}}
