const G={atb:'Antimicrobianos',cv:'Cardiovascular',dor:'Dor e sedação',anest:'Anestesia e intubação',gi:'Digestivo',resp:'Respiratório',ele:'Eletrólitos e soluções',coag:'Coagulação',neuro:'Neuro e psiquiatria',hor:'Hormônios e corticoides',ant:'Antídotos',out:'Outros'};
const CAT={cls:'Identificação de classe do fármaco',ind:'Indicação (para que serve)',dil:'Diluição e reconstituição',pos:'Posologia',ae:'Efeitos adversos',ant:'Antídotos e compatibilidade',ins:'Instrumentos e instrumental cirúrgico',calc:'Cálculo de dose',gaso:'Gasometria',esc:'Escalas clínicas',fer:'Feridas e curativos',ris:'Classificação de risco',pcr:'PCR e Arritmias'};
const CATS={cls:'Classe',ind:'Indicação',dil:'Diluição',pos:'Posologia',ae:'Efeitos adversos',ant:'Antídotos',ins:'Instrumentos',calc:'Cálculo',gaso:'Gasometria',esc:'Escalas',fer:'Feridas',ris:'Risco',pcr:'PCR'};
const CLS_IDS=['Cefazolina#1','Cefepima#1','Meropenem#0'];
const ROLES=['Estudante de enfermagem','Técnico(a) de enfermagem','Enfermeiro(a)','Estudante de medicina','Médico(a)','Estudante de farmácia','Farmacêutico(a)','Professor(a)','Outro'];
const $=s=>document.querySelector(s);
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
D.forEach(d=>{if(d.n==='Aminofilina')d.g='resp'});
if(typeof FORMAS!=='undefined')D.forEach(d=>{const f=FORMAS[d.n];if(!f){d.formas=[[d.via.split(/,\s*/).join('/'),d.apr,d.pos[0]]];return}d.formas=f;
  d.via=[...new Set(f.map(x=>x[0]).filter(l=>!/^Associa/.test(l)).flatMap(l=>l.replace(/\s*\(.*\)/,'').split('/')))].join(', ')});
D.sort((a,b)=>a.n.localeCompare(b.n,'pt',{sensitivity:'base'}));
D.forEach((d,i)=>d.id=i);

/* ---------- armazenamento ---------- */
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const SS={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}},del(k){try{sessionStorage.removeItem(k)}catch(e){}}};
const AK='guiadil.contas',SK='guiadil.sessao',LK='guiadil.ultimo';
let USER=null,S=null;
const blank=()=>({fav:[],stats:{},hist:[],drug:{}});
const dataKey=u=>'guiadil.dados.'+u;
const save=()=>{if(!USER)return;S.updated=Date.now();LS.set(dataKey(USER),S);schedulePush()};
const accounts=()=>LS.get(AK,{});
const GUEST='__visitante';
const isGuest=()=>USER===GUEST;
const acct=()=>isGuest()?{name:'Visitante',role:'',guest:true}:accounts()[USER];
const roleText=a=>a.guest?'sem login':!a.role?'Complete seu perfil':a.role==='Outro'?(a.other||'Outro'):a.role;
const isFav=d=>S.fav.includes(d.n);

async function hashPw(pw,salt){
  const txt=salt+':'+pw;
  if(window.crypto&&crypto.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(txt));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
  let h=5381;for(let i=0;i<txt.length;i++)h=((h<<5)+h+txt.charCodeAt(i))|0;return 'f'+(h>>>0).toString(16);
}
const newSalt=()=>Array.from({length:16},()=>Math.floor(Math.random()*16).toString(16)).join('');

/* ---------- login ---------- */
function fillRoles(sel){sel.innerHTML='<option value="">Escolha uma opção</option>'+ROLES.map(r=>`<option>${r}</option>`).join('')}
fillRoles($('#s-role'));fillRoles($('#p-role'));
$('#s-role').addEventListener('change',()=>{$('#s-other-f').hidden=$('#s-role').value!=='Outro'});
$('#p-role').addEventListener('change',()=>{$('#p-other-f').hidden=$('#p-role').value!=='Outro'});
function authTab(t){
  $('#t-login').setAttribute('aria-selected',t==='login');$('#t-signup').setAttribute('aria-selected',t==='signup');
  $('#f-login').hidden=t!=='login';$('#f-signup').hidden=t!=='signup';$('#l-err').textContent='';$('#s-err').textContent='';
}
const EYE='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',EYE_OFF='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.6 5.1A9.8 9.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7c1.9 0 3.6-.6 5-1.5M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18"/></svg>';
document.querySelectorAll('input[type=password]').forEach(i=>{
  const w=document.createElement('div');w.className='pw';i.parentNode.insertBefore(w,i);w.appendChild(i);
  const b=document.createElement('button');b.type='button';b.className='pw-eye';b.innerHTML=EYE;b.setAttribute('aria-label','Mostrar senha');
  b.onclick=()=>{const show=i.type==='password';i.type=show?'text':'password';b.innerHTML=show?EYE_OFF:EYE;b.setAttribute('aria-label',show?'Esconder senha':'Mostrar senha')};
  w.appendChild(b);
});
$('#t-login').onclick=()=>authTab('login');
$('#guest-go').onclick=()=>startSession(GUEST,true);$('#t-signup').onclick=()=>authTab('signup');
const REDUCED=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function countUp(el,to,suffix=''){
  if(!el)return;if(to==null){el.textContent='—';return}
  if(REDUCED){el.textContent=to+suffix;return}
  const t0=performance.now(),dur=900;
  const step=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=Math.round(to*e)+suffix;if(k<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
}
function confetti(){
  if(REDUCED)return;
  const c=document.createElement('canvas');c.className='confetti';document.body.appendChild(c);
  const dpr=Math.min(2,window.devicePixelRatio||1),W=innerWidth,H=innerHeight;c.width=W*dpr;c.height=H*dpr;
  const x=c.getContext('2d');x.scale(dpr,dpr);
  const cs=getComputedStyle(document.documentElement),cols=['--accent','--ok','--alert','--hero2'].map(v=>cs.getPropertyValue(v).trim()||'#1D5FC4');
  const P=Array.from({length:110},()=>({x:W/2+(Math.random()-.5)*60,y:H*.35,vx:(Math.random()-.5)*11,vy:-Math.random()*11-4,w:6+Math.random()*6,h:4+Math.random()*4,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[Math.floor(Math.random()*cols.length)]}));
  const t0=performance.now();
  (function f(t){x.clearRect(0,0,W,H);P.forEach(p=>{p.vy+=.32;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()});
    if(t-t0<2200)requestAnimationFrame(f);else c.remove()})(t0);
}
function showAuth(){
  ['#v-welcome','#v-exit','#v-doc','#app'].forEach(s=>$(s).hidden=true);$('#v-auth').hidden=false;$('#auth-bg').hidden=false;
  const last=LS.get(LK,'');if(last)$('#l-user').value=last;
  authTab(Object.keys(accounts()).length?'login':'signup');window.scrollTo(0,0);
}
function startSession(u,remember){
  USER=u;
  if(remember){LS.set(SK,u);SS.del(SK)}else{LS.del(SK);SS.set(SK,u)}
  if(u!==GUEST)LS.set(LK,u);
  S=Object.assign(blank(),LS.get(dataKey(u),{}));
  ['#v-welcome','#v-exit','#v-doc','#v-auth','#auth-bg'].forEach(s=>$(s).hidden=true);$('#app').hidden=false;
  ['#l-pass','#s-pass','#s-pass2'].forEach(i=>{$(i).value='';$(i).type='password'});document.querySelectorAll('.pw-eye').forEach(b=>{b.innerHTML=EYE;b.setAttribute('aria-label','Mostrar senha')});
  QZ.tab='play';QZ.active=false;group='';$('#q').value='';
  renderHello();renderGroups();renderList();renderQuizHome();renderHome();
  // ao recarregar ou entrar de novo, a posição atual do histórico passa a ser a tela inicial
  try{const st=history.state;if(st&&st.app&&st.v!=='home')history.replaceState({app:1,v:'home',id:null,d:st.d||0},'','#home')}catch(e){}
  show('home');window.scrollTo(0,0);
}
async function serverPost(acao,body){
  const r=await fetch('/api/conta?acao='+acao,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  let j={};try{j=await r.json()}catch(e){}return {st:r.status,j};
}
async function saveLocalAccount(u,p,profile,extra){
  const all=accounts(),salt=newSalt();
  all[u]=Object.assign(all[u]||{created:Date.now()},profile||{},{salt,hash:await hashPw(p,salt)},extra||{});
  delete all[u].google;LS.set(AK,all);
}
function busy(form,on){const b=form.querySelector('button[type=submit]');if(b){b.disabled=on;b.style.opacity=on?.6:1}}
$('#f-login').addEventListener('submit',async e=>{
  e.preventDefault();const err=$('#l-err'),form=e.target;err.textContent='';
  const u=$('#l-user').value.trim().toLowerCase(),p=$('#l-pass').value,rem=$('#l-rem').checked;
  const a=accounts()[u];
  if(!u||!p){err.textContent='Preencha o nome de usuário e a senha.';return}
  if(a&&a.google){err.textContent='Esta conta usa o Google. Toque em "Continuar com Google".';return}
  const localOk=!!(a&&a.hash&&await hashPw(p,a.salt)===a.hash);
  busy(form,true);
  let r=null;try{r=await serverPost('entrar',{user:u,pass:p})}catch(x){r=null}
  busy(form,false);
  if(!r||r.st>=500){
    if(localOk){startSession(u,rem);toast('Sem conexão com a nuvem: você entrou com os dados deste aparelho.');return}
    err.textContent='Sem conexão com a internet. Verifique a conexão e tente de novo.';return;
  }
  if(r.st===200){
    const prof=r.j.data&&r.j.data.profile;
    await saveLocalAccount(u,p,prof&&prof.role?{name:prof.name,role:prof.role,other:prof.other||''}:(a?{}:{name:u,role:'',other:''}),{cloud:true});
    setUTok(u,r.j.token,rem);startSession(u,rem);await pullAndMerge();
    if(!acct().role){renderProfile();show('perfil');window.scrollTo(0,0);toast('Conte o que você faz para completar o perfil.')}
    return;
  }
  if(r.st===404&&localOk){
    // conta antiga, só deste aparelho: envia para a nuvem
    const d=Object.assign(blank(),LS.get(dataKey(u),{}));
    let m=null;try{m=await serverPost('cadastro',{user:u,pass:p,updated:d.updated||Date.now(),profile:{name:a.name,role:a.role,other:a.other||''},S:d})}catch(x){}
    if(m&&m.st===201){const all=accounts();all[u].cloud=true;LS.set(AK,all);setUTok(u,m.j.token,rem);startSession(u,rem);setSync('ok');toast('Pronto! Sua conta agora está salva na nuvem e funciona em qualquer aparelho.');return}
    startSession(u,rem);
    toast(m&&m.st===409?'Outra pessoa já usa esse nome de usuário na nuvem. Seus dados continuam só neste aparelho; veja o Perfil.':'Não foi possível salvar sua conta na nuvem agora. Tentaremos de novo no próximo login.');
    return;
  }
  if(r.st===404){err.textContent='Não existe conta com esse nome de usuário. Confira ou toque em "Criar conta".';return}
  err.textContent=(r.j&&r.j.erro)||'Não foi possível entrar. Tente de novo.';
});
$('#f-signup').addEventListener('submit',async e=>{
  e.preventDefault();const err=$('#s-err'),form=e.target;err.textContent='';
  const u=$('#s-user').value.trim().toLowerCase(),name=$('#s-name').value.trim(),role=$('#s-role').value,other=$('#s-other').value.trim(),p=$('#s-pass').value,p2=$('#s-pass2').value,rem=$('#s-rem').checked;
  if(!/^[a-z0-9._]{3,20}$/.test(u)){err.textContent='O nome de usuário precisa ter de 3 a 20 caracteres, só letras, números, ponto ou _.';return}
  if(accounts()[u]){err.textContent='Esse nome de usuário já existe neste aparelho. Toque em "Entrar".';return}
  if(!name){err.textContent='Escreva seu nome.';return}
  if(!role){err.textContent='Escolha o que você faz.';return}
  if(role==='Outro'&&!other){err.textContent='Conte o que você faz.';return}
  if(p.length<6){err.textContent='A senha precisa ter pelo menos 6 caracteres.';return}
  if(p!==p2){err.textContent='As senhas não são iguais.';return}
  if(!$('#s-terms').checked){err.textContent='Para criar a conta, leia e aceite os Termos de uso e a Política de privacidade.';return}
  const profile={name,role,other:role==='Outro'?other:''};
  busy(form,true);
  let r=null;try{r=await serverPost('cadastro',{user:u,pass:p,updated:Date.now(),profile,S:blank()})}catch(x){r=null}
  busy(form,false);
  if(!r||r.st>=500){err.textContent='Sem conexão com a internet. Para criar a conta, conecte-se e tente de novo.';return}
  if(r.st!==201){err.textContent=(r.j&&r.j.erro)||'Não foi possível criar a conta.';return}
  await saveLocalAccount(u,p,profile,{cloud:true});
  setUTok(u,r.j.token,rem);startSession(u,rem);setSync('ok');
  toast('Conta criada. Bons estudos, '+name.split(' ')[0]+'!');
});
function renderHello(){
  const a=acct();$('#hello').textContent=`Olá, ${a.name.split(' ')[0]} · ${roleText(a)}`;
  const tot=Object.values(S.stats).reduce((m,s)=>[m[0]+s[0],m[1]+s[1]],[0,0]);
  countUp($('#hs-n'),D.length);countUp($('#hs-q'),bank().length);countUp($('#hs-p'),pct(tot),'%');
}

/* ---------- perfil ---------- */
function renderProfile(){
  const a=acct(),g=!!a.guest;
  ['#p-data','#p-del'].forEach(x=>{const e=$(x);if(e)e.hidden=g});const gp=$('#p-guest');if(gp)gp.hidden=!g;$('#logout').textContent=g?'Entrar ou criar conta':'Sair da conta';
  if(g){$('#p-av').textContent='V';$('#p-name-t').textContent='Visitante';$('#p-meta').textContent='Usando sem login';$('#p-sess').textContent='Você está usando o EnfBase sem login. Seus favoritos e seu desempenho ficam salvos só neste aparelho e neste navegador.';$('#p-sync').textContent='';return}
  const ini=a.name.split(' ').filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join('');
  $('#p-av').innerHTML=a.pic?`<img src="${esc(a.pic)}" alt="" referrerpolicy="no-referrer">`:esc(ini);
  $('#p-name-t').textContent=a.name;
  $('#p-meta').innerHTML=a.google?`${esc(a.email||'')} · ${esc(roleText(a))}<br><span class="gtag">Conta Google</span>`:`@${esc(USER)} · ${esc(roleText(a))}`;
  $('#p-name').value=a.name;$('#p-role').value=a.role;$('#p-other').value=a.other||'';$('#p-other-f').hidden=a.role!=='Outro';$('#p-err').textContent='';
  $('#p-sess').textContent=LS.get(SK,null)===USER?'Login salvo neste aparelho. O app abre direto na sua conta.':'Login não salvo. Ao fechar o navegador, será preciso entrar de novo.';
  renderSync();
}
$('#f-prof').addEventListener('submit',e=>{
  e.preventDefault();const err=$('#p-err');
  const name=$('#p-name').value.trim(),role=$('#p-role').value,other=$('#p-other').value.trim();
  if(!name){err.textContent='Escreva seu nome.';return}
  if(!role){err.textContent='Escolha o que você faz.';return}
  if(role==='Outro'&&!other){err.textContent='Conte o que você faz.';return}
  const all=accounts();Object.assign(all[USER],{name,role,other:role==='Outro'?other:''});LS.set(AK,all);
  save();renderProfile();renderHello();toast('Perfil salvo');
});
$('#logout').onclick=async()=>{if(USER&&isCloud()&&(pushT||LS.get(SYNC+USER,{}).st==='pendente')&&tokenValid()){toast('Salvando seus dados…');await pushNow()}try{window.google&&google.accounts.id.disableAutoSelect()}catch(e){}if(USER)delUTok(USER);LS.del(SK);SS.del(SK);USER=null;S=null;showAuth()};
/* ---------- reportar erro ---------- */
function openReport(item,area){let m=$('#rep-m');if(!m){m=document.createElement('div');m.id='rep-m';m.className='rep-m';document.body.appendChild(m)}
  m.innerHTML=`<div class="rep-box" role="dialog" aria-modal="true" aria-labelledby="rep-t"><h2 id="rep-t">Avisar um erro</h2><p class="sub">Sobre: <b>${esc(item)}</b></p>
  <label class="fld-label" for="rep-x">O que está errado ou desatualizado?</label><textarea id="rep-x" rows="5" maxlength="1500" placeholder="Ex.: a dose máxima está diferente da bula. Se puder, diga a fonte."></textarea>
  <input id="rep-site" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">
  <p class="hint">Não escreva nome nem dados de pacientes. O aviso é anônimo: não enviamos seu usuário.</p><p class="err" id="rep-e"></p>
  <div class="actions" style="margin-top:8px"><button class="btn wide" id="rep-ok">Enviar</button><button class="btn ghost wide" id="rep-no">Cancelar</button></div></div>`;
  m.hidden=false;$('#rep-x').focus();
  const close=()=>{m.hidden=true;m.innerHTML=''};$('#rep-no').onclick=close;m.onclick=e=>{if(e.target===m)close()};
  $('#rep-ok').onclick=async()=>{const t=$('#rep-x').value.trim();if(t.length<5){$('#rep-e').textContent='Escreva o que está errado.';return}
    $('#rep-ok').disabled=true;try{const r=await fetch('/api/erro',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({item,area,texto:t,site:$('#rep-site').value})});
      if(!r.ok)throw 0;close();toast('Obrigado! Seu aviso foi enviado.')}catch(e){$('#rep-ok').disabled=false;$('#rep-e').textContent='Não foi possível enviar agora. Verifique a internet e tente de novo.'}}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rep]');if(b&&!$('#app').hidden){e.preventDefault();openReport(b.dataset.rep,b.dataset.repA||'')}});
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,2600)}

/* ---------- navegação ---------- */
const chev='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 6 6 6-6 6"/></svg>';
const starSvg=on=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="${on?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>`;
const hvTag='<span class="hv">Alta vigilância</span>';
let view='guia',from='guia';const scrollMem={};
let NAV_POP=false,NAV_D=0;
function navPush(v){
  if(NAV_POP||!USER)return;
  const id=v==='detalhe'&&cur?cur.id:null,st=history.state;
  try{
    // primeira tela: deixa uma tela inicial de reserva (g) por baixo, para o "voltar" nunca sair direto do site
    if(!st||!st.app){history.replaceState({app:1,v:'home',id:null,d:0,g:1},'','#home');NAV_D=1;history.pushState({app:1,v,id,d:1},'','#'+v);return}
    if(st.v===v&&st.id===id)return;
    NAV_D=(st.d||0)+1;history.pushState({app:1,v,id,d:NAV_D},'','#'+v);
  }catch(e){}
}
const canBack=()=>{try{return !!(history.state&&history.state.app&&history.state.d>0)}catch(e){return false}};
window.addEventListener('popstate',e=>{
  if(!USER||$('#app').hidden)return;
  const st=e.state&&e.state.app?e.state:{v:'home'};
  if(st.g&&view==='home'){toast('Aperte voltar mais uma vez para sair');return}
  NAV_POP=true;
  try{
    if(st.v==='detalhe'&&st.id!=null&&D[st.id])openDetail(st.id);
    else if(st.v==='tabela')openTabela('','');
    else go(st.v);
    window.scrollTo(0,scrollMem[st.v]||0);
  }finally{NAV_POP=false}
});
function show(v){
  scrollMem[view]=window.scrollY;
  document.querySelectorAll('.view').forEach(s=>s.hidden=s.id!=='v-'+v);
  let tabV=v==='detalhe'?from:v;if(tabV==='fav')tabV=favFrom==='home'?'':'guia';if(tabV==='tabela')tabV=yFrom==='home'?'':'guia';if(['termos','instr','calc','cir','gaso','escalas','feridas','risco','sugestoes'].includes(tabV))tabV='';
  document.body.classList.toggle('no-tabs',v==='home');
  document.querySelectorAll('.tab').forEach(t=>t.dataset.v===tabV?t.setAttribute('aria-current','page'):t.removeAttribute('aria-current'));
  view=v;
  const sec=document.getElementById('v-'+v);sec.classList.remove('enter');void sec.offsetWidth;sec.classList.add('enter');
  const tabs=[...document.querySelectorAll('.tab')],ti=tabs.findIndex(t=>t.dataset.v===tabV);
  if(ti>=0)$('#tab-ind').style.transform=`translateX(${ti*100}%)`;$('#tab-ind').style.opacity=ti>=0?1:0;
  if(v==='guia'&&USER)renderHello();
  navPush(v);
}
let favFrom='guia';
function go(v){
  if(v==='home')renderHome();
  if(v==='fav'){favFrom=view==='detalhe'?from:view;renderFav()}
  if(v==='quiz'&&!QZ.active)renderQuizHome();
  if(v==='perfil')renderProfile();
  if(v==='termos'&&!$('#gl-list').innerHTML)renderGloss(true);
  if(v==='instr'&&!$('#in-list').innerHTML)renderInstr();
  if(v==='cir'&&typeof renderCir==='function')renderCir();
  if(v==='pcr')renderPcr();
  if(v==='gaso'&&typeof renderGaso==='function')renderGaso();
  if(v==='sugestoes'&&typeof renderSug==='function')renderSug();
  if(v==='risco'&&typeof renderRisco==='function')renderRisco();
  if(v==='escalas'&&typeof renderEsc==='function')renderEsc();
  if(v==='feridas'&&typeof renderFer==='function')renderFer();
  if(v==='calc'&&typeof initCalcExtras==='function')initCalcExtras();
  if(v==='guia')renderList();
  if(v==='tabela'){openTabela('','');return}
  show(v);window.scrollTo(0,0);
}
document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>{if(t.dataset.v==='home'&&typeof busClear==='function')busClear();go(t.dataset.v)}));
document.addEventListener('click',e=>{const m=e.target.closest('[data-mani]');if(m&&!$('#app').hidden){QZ.tab='int';QZ.active=false;go('quiz');return}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b&&!$('#app').hidden){e.preventDefault();go(b.dataset.go)}});

/* ---------- início (dashboard) ---------- */
const HI={
 pill:'<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7z"/><path d="m8.5 8.5 7 7"/>',
 quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><circle cx="12" cy="17.5" r=".6" fill="currentColor"/>',
 pcr:'<path d="M2 12h4l2-5 3 10 3-8 2 3h6"/>',
 instr:'<path d="m18 2 4 4M17 7l3-3M19 9 8.7 19.3a2.4 2.4 0 0 1-3.4 0l-.6-.6a2.4 2.4 0 0 1 0-3.4L15 5M9 11l4 4M5 19l-3 3M14 4l6 6"/>',
 book:'<path d="M4 19V5a2 2 0 0 1 2-2h12v14H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h12"/><path d="M9 7h5M9 10.5h3"/>',
 calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
 ytab:'<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
 ideia:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
 risco:'<path d="M12 3 2.5 20h19z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.2" r=".7" fill="currentColor"/>',
 gaso:'<path d="M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'
};
/* selo "Novo": informe a data em que o conteúdo entrou (ano-mês-dia); some sozinho depois de 15 dias */
const NOVO_DIAS=15;
const novo=d=>{const [y,m,a]=d.split('-').map(Number);return Date.now()<new Date(y,m-1,a+NOVO_DIAS).getTime()?'Novo':''};
function renderHome(){
  if(!USER)return;
  if(typeof initBusca==='function')initBusca();
  const a=acct();
  $('#home-hello').textContent=`Olá, ${a.name.split(' ')[0]} · ${roleText(a)}`;
  const tot=Object.values(S.stats).reduce((m,x)=>[m[0]+x[0],m[1]+x[1]],[0,0]);
  countUp($('#hm-p'),pct(tot),'%');countUp($('#hm-q'),tot[1]);countUp($('#hm-f'),S.fav.length);
  const nGl=typeof GLOS!=='undefined'?GLOS.length:0,nIn=typeof INSTR!=='undefined'?INSTR.length:0;
  const C=[
   ['guia','pill','',`Guia de medicamentos`,`${D.length} fichas: diluição, doses, vias e antídotos`],
   ['quiz','quiz','c-green','Quiz',`${bank().length} perguntas com desempenho por matéria`],
   ['pcr','pcr','c-red','PCR e Arritmias','Ritmos, arritmias, 5 Hs e 5 Ts e tipos de choque',novo('2026-12-07')],
   ['risco','risco','c-red','Classificação de risco','Manchester, START, obstetrícia e dengue: cada cor explicada',novo('2026-12-22')],
   ['escalas','calc','c-green','Escalas clínicas',`${typeof ESC!=='undefined'?ESC.length:0} escalas com calculadora: Glasgow, Apgar, Braden, SOFA e mais`,novo('2026-12-22')],
   ['feridas','pill','c-amber','Feridas e curativos','Cicatrização, tecidos, coberturas e lesão por pressão',novo('2026-12-22')],
   ['gaso','gaso','c-red','Gasometria','pH, CO2 e HCO3: macete ROMI, tipos e exercícios',novo('2026-12-18')],
   ['instr','instr','','Instrumentos',`${nIn} materiais: jelcos, agulhas, sondas e mais`],
   ['cir','instr','c-green','Instrumental cirúrgico',`${typeof CIR!=='undefined'?CIR.length:0} fichas com desenho, partes e "não confunda"`,novo('2026-12-09')],
   ['termos','book','','Termos técnicos',`${nGl.toLocaleString('pt-BR')} termos, siglas e prefixos`],
   ['calc','calc','c-amber','Cálculos','Cálculo de dose, gotejamento e drogas em BIC'],
   ['tabela','ytab','','Compatibilidade em Y','O que é, como reconhecer e cuidados na infusão'],
   ['fav','star','c-amber','Favoritos',S.fav.length?`${S.fav.length} medicamento${S.fav.length>1?'s':''} salvo${S.fav.length>1?'s':''}`:'Marque fichas com a estrela para revisar'],
   ['sugestoes','ideia','c-green','Sugestões','Peça conteúdos e diga o que podemos melhorar',novo('2026-12-22')]
  ];
  $('#home-grid').innerHTML=C.map(([v,ic,cl,t,sub,badge],i)=>`<button type="button" class="home-card ${cl}" data-go="${v}" style="--i:${i}">${badge?`<span class="badge">${badge}</span>`:''}<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${HI[ic]}</svg></span><b>${t}</b><small>${sub}</small></button>`).join('');
}

/* ---------- PCR e Arritmias (estrutura; conteúdo em breve) ---------- */
function renderPcr(){
  const ic='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h4l2-5 3 10 3-8 2 3h6"/></svg>';
  $('#pcr-list').innerHTML=PCR_TOPICS.map(([t,d,html,open])=>html
    ?`<details class="pcr-topic pcr-has"${open?' open':''}><summary><span class="ic">${ic}</span><span class="pt"><b>${t}</b><small>${d}</small></span><span class="chev" aria-hidden="true">▾</span></summary><div class="pcr-body">${html}</div></details>`
    :`<div class="pcr-topic"><span class="ic">${ic}</span><div><h3>${t}</h3><p>${d}</p><span class="soon">Conteúdo em breve</span></div></div>`).join('')
    +`<button class="btn full" id="pcr-quiz" style="margin-top:6px">Fazer o quiz de PCR e Arritmias</button>`;
  $('#pcr-quiz').onclick=()=>{QZ.tab='play';QZ.cat='pcr';startQuiz({cat:'pcr',n:10});show('quiz');window.scrollTo(0,0)};
}


/* ---------- termos técnicos (glossário) ---------- */
const GT={t:'Termos técnicos (A–Z)',s:'Siglas e abreviaturas',p:'Prefixos, sufixos e radicais','':'Tudo junto'};
const GL=(typeof GLOS!=='undefined'?GLOS:[]).map(([n,t,d],i)=>({n,t,d,i,k:norm(n),kd:norm(d),L:(norm(n).replace(/^[^a-z0-9]+/,'')[0]||'#').toUpperCase()}))
  .sort((a,b)=>a.k.replace(/^[^a-z0-9]+/,'').localeCompare(b.k.replace(/^[^a-z0-9]+/,''),'pt'));
const GLS={type:'t',letter:'',shown:150};
function glMark(text,q){
  if(!q)return esc(text);
  const n=norm(text);let out='',i=0,j;
  while((j=n.indexOf(q,i))>=0){out+=esc(text.slice(i,j))+'<mark>'+esc(text.slice(j,j+q.length))+'</mark>';i=j+q.length}
  return out+esc(text.slice(i));
}
function glFilter(){
  const q=norm($('#gl-q').value.trim());
  let items=GL.filter(g=>(q||!GLS.type||g.t===GLS.type)&&(!GLS.letter||g.L===GLS.letter));
  if(q){
    const sc=g=>g.k===q||g.k.replace(/[^a-z0-9]/g,'')===q.replace(/[^a-z0-9]/g,'')?0:g.k.startsWith(q)||g.k.replace(/^[^a-z0-9]+/,'').startsWith(q)?1:g.k.includes(q)?2:g.kd.includes(q)?3:9;
    items=items.map(g=>[sc(g),g]).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  }
  return {q,items};
}
function renderGloss(reset){
  if(reset)GLS.shown=150;
  const {q,items}=glFilter();
  $('#gl-types').innerHTML=Object.keys(GT).map(k=>`<button class="chip" data-t="${k}" aria-pressed="${GLS.type===k}">${GT[k]}</button>`).join('');
  const has=new Set(GL.filter(g=>!GLS.type||g.t===GLS.type).map(g=>g.L));
  $('#gl-letters').innerHTML='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(L=>`<button data-l="${L}" aria-pressed="${GLS.letter===L}" ${has.has(L)?'':'disabled'}>${L}</button>`).join('');
  const tot=GL.filter(g=>!GLS.type||g.t===GLS.type).length;
  const lbl={t:'termos técnicos',s:'siglas e abreviaturas',p:'prefixos, sufixos e radicais','':'itens'}[GLS.type];
  $('#gl-count').textContent=(q||GLS.letter)?`${items.length} resultado${items.length===1?'':'s'}${GLS.letter?' na letra '+GLS.letter:''}`:`${tot} ${lbl}`;
  const tag={t:'termo',s:'sigla',p:'prefixo/sufixo'};
  let lastL='';
  $('#gl-list').innerHTML=items.length?items.slice(0,GLS.shown).map(g=>{const h=!q&&g.L!==lastL?`<h2 class="letter-h gl-letter">${g.L}</h2>`:'';lastL=g.L;
    return h+`<div class="gl-item"><h3><span>${glMark(g.n,q)}</span>${GLS.type&&!q?'':`<span class="gl-tag">${tag[g.t]}</span>`}</h3><p>${glMark(g.d,q)}</p></div>`}).join('')
    :`<div class="gl-empty">Nenhum termo encontrado${q?` para "${esc($('#gl-q').value.trim())}"`:''}.<br>Tente parte da palavra, sem acento, ou limpe os filtros.</div>`;
  $('#gl-more').innerHTML=items.length>GLS.shown?`<button class="btn ghost gl-more" id="gl-more-b">Mostrar mais (${items.length-GLS.shown} restantes)</button>`:'';
}
$('#gl-q').addEventListener('input',()=>renderGloss(true));
$('#gl-types').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;GLS.type=b.dataset.t;GLS.letter='';renderGloss(true)});
$('#gl-letters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;GLS.letter=GLS.letter===b.dataset.l?'':b.dataset.l;renderGloss(true);
  if(window.scrollY>0)window.scrollTo({top:0,behavior:'smooth'})});
$('#gl-more').addEventListener('click',e=>{if(e.target.closest('#gl-more-b')){GLS.shown+=200;renderGloss()}});


/* ---------- instrumentos ---------- */
function openInstr(id){INS.cat='';$('#in-q').value='';renderInstr();show('instr');
  const el=document.getElementById('ins-'+id);if(el){const d=el.querySelector('details');if(d)d.open=true;setTimeout(()=>el.scrollIntoView({block:'start'}),60)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ins]');if(b&&!$('#app').hidden)openInstr(b.dataset.ins)});
const INS={cat:''};
function insCell(c){return Array.isArray(c)?`<span class="ins-sw" style="background:${c[0]}" aria-hidden="true"></span>`:esc(c)}
function insTable(t){return `<div class="ins-tw"><table class="ins-t"><thead><tr>${t.h.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.r.map(r=>`<tr>${r.map(c=>`<td>${insCell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function insFig(it){
  const ph=typeof IPHOTO!=='undefined'&&IPHOTO[it.id];
  if(!ph)return `<div class="ins-fig">${it.img()}</div>`;
  return `<figure class="ins-photo"><div class="ins-fig ins-real"><img src="/img/instr/${it.id}.jpg" alt="Foto: ${esc(it.n)}" loading="lazy" onerror="this.remove()">${it.img()}</div><figcaption>Foto: ${esc(ph.a)} · ${esc(ph.l)} · <a href="${esc(ph.u)}" target="_blank" rel="noopener">Wikimedia Commons</a></figcaption></figure>`;
}
function insBody(it){
  let h='';
  if(it.tab)h+=`<h4>${it.id==='jelco'||it.id==='agulha'||it.id==='escalpe'?'Cores, tamanhos e indicações':'Tamanhos e indicações'}</h4>`+insTable(it.tab);
  if(it.nota)h+=`<p class="ins-note">${esc(it.nota)}</p>`;
  if(it.tab2)h+=`<h4>Locais e volumes</h4>`+insTable(it.tab2);
  if(it.pos)h+=`<h4>Posições da alavanca</h4><div class="ins-pos">${TORN_POS.map(([o,t,d])=>`<figure><div class="ins-fig">${ISVG.torneira(o)}</div><figcaption><b>${esc(t)}</b>${esc(d)}</figcaption></figure>`).join('')}</div>`;
  if(it.ls)h+=`<h4>Como usar</h4><ul>${it.ls.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
  if(it.cu)h+=`<h4>Cuidados</h4><ul>${it.cu.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
  return h;
}
function renderInstr(){
  if(typeof INSTR==='undefined')return;
  $('#in-cats').innerHTML=`<button class="chip" data-c="" aria-pressed="${!INS.cat}">Todos</button>`+Object.keys(INSTR_CAT).map(k=>`<button class="chip" data-c="${k}" aria-pressed="${INS.cat===k}">${INSTR_CAT[k]}</button>`).join('');
  const q=norm($('#in-q').value.trim());
  const txt=it=>norm([it.n,it.u,(it.ls||[]).join(' '),(it.cu||[]).join(' '),it.tab?it.tab.r.flat().filter(x=>!Array.isArray(x)).join(' '):'',it.tab2?it.tab2.r.flat().join(' '):''].join(' '));
  const items=INSTR.filter(it=>(!INS.cat||it.cat===INS.cat)&&(!q||txt(it).includes(q)));
  $('#in-count').textContent=`${items.length} ${items.length===1?'item':'itens'}`;
  $('#in-list').innerHTML=items.length?items.map(it=>`<article class="ins-card" id="ins-${it.id}"><div class="ins-top">${insFig(it)}<div><h3>${esc(it.n)}</h3><p>${esc(it.u)}</p></div></div><details${q&&items.length<=3?' open':''}><summary>Ver tamanhos, como usar e cuidados</summary><div class="ins-body">${insBody(it)}</div></details></article>`).join('')
    :`<div class="gl-empty">Nenhum instrumento encontrado.</div>`;
}
$('#in-q').addEventListener('input',renderInstr);
$('#in-cats').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;INS.cat=b.dataset.c;renderInstr()});

/* ---------- guia ---------- */
let group='';
function renderGroups(){
  const used=[...new Set(D.map(d=>d.g))];
  $('#groups').innerHTML=`<button class="chip" data-g="" aria-pressed="${!group}">Todos</button>`+
    Object.keys(G).filter(k=>used.includes(k)).map(k=>`<button class="chip" data-g="${k}" aria-pressed="${group===k}">${G[k]}</button>`).join('');
}
$('#groups').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;group=b.dataset.g;renderGroups();renderList()});
const rowHtml=(d,i)=>`<button class="row" data-id="${d.id}" style="--i:${Math.min(i||0,14)}"><div class="row-main"><div class="row-name">${esc(d.n)}${d.hv?hvTag:''}${isFav(d)?'<span class="star-on" aria-label="favorito">★</span>':''}</div><div class="row-use">${esc(d.u)}</div></div>${chev}</button>`;
const letterOf=d=>norm(d.n)[0].toUpperCase();
/* busca: palavras em qualquer ordem, abreviações e pequenos erros de digitação no nome */
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
const SW=new Set(['de','da','do','e','com','a','o']);
function drugMatch(d,q){
  const all=d._s||(d._s=norm([d.n,d.a,d.c,d.u,d.via,d.k||''].join(' ')));
  if(all.includes(q))return true;
  const nw=d._w||(d._w=norm([d.n,d.a,d.k||''].join(' ')).split(/[^a-z0-9]+/).filter(Boolean));
  const toks=q.split(/[^a-z0-9]+/).filter(t=>t&&!SW.has(t));if(!toks.length)return false;
  return toks.every(t=>all.includes(t)||(t.length>=5&&nw.some(w=>w.length>=4&&lev(t,w)<=(t.length>=8?2:1))));
}
function renderList(){
  const q=norm($('#q').value.trim());
  const items=D.filter(d=>(!group||d.g===group)&&(!q||drugMatch(d,q)));
  const by={};items.forEach(d=>(by[letterOf(d)]=by[letterOf(d)]||[]).push(d));
  $('#count').textContent=items.length===D.length?`${D.length} medicamentos`:`${items.length} de ${D.length} medicamentos`;
  $('#list').innerHTML=items.length?Object.keys(by).map(L=>`<div class="group" id="L-${L}"><h2 class="letter-h">${L}</h2><div class="list">${by[L].map(rowHtml).join('')}</div></div>`).join('')
    :`<div class="empty"><h3>Nada encontrado</h3><p>Tente outro nome ou limpe o filtro de grupo.</p></div>`;
  $('#letters').innerHTML='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(L=>`<button data-l="${L}" ${by[L]?'':'disabled'}>${L}</button>`).join('');
}
$('#q').addEventListener('input',renderList);
$('#letters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
  const el=document.getElementById('L-'+b.dataset.l);const off=document.querySelector('#v-guia .sticky').offsetHeight+8;
  window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-off,behavior:'smooth'})});
document.addEventListener('click',e=>{const r=e.target.closest('[data-id]');if(r&&!$('#app').hidden)openDetail(+r.dataset.id)});

/* ---------- onde conferir ---------- */
const REF={
  anvisa:'Bula para o profissional de saúde no <a href="https://consultas.anvisa.gov.br/#/bulario/" target="_blank" rel="noopener">Bulário Eletrônico da ANVISA</a>: apresentação, reconstituição, diluentes e tempo de infusão',
  inst:'Guia de diluição e protocolos da sua instituição (farmácia hospitalar, CCIH e comissão de farmácia e terapêutica)',
  ftn:'Formulário Terapêutico Nacional e RENAME (Ministério da Saúde)',
  base:'Bases de referência clínica, como Micromedex, Lexicomp ou UpToDate, para compatibilidade e estabilidade IV',
  ismp:'Lista de medicamentos potencialmente perigosos do ISMP Brasil (alta vigilância)',
  aha:'Diretrizes da American Heart Association para RCP e atendimento cardiovascular de emergência (2020 e atualizações)',
  sepse:'Surviving Sepsis Campaign: diretrizes internacionais para sepse e choque séptico (2021)',
  ist:'PCDT para Atenção Integral às Pessoas com IST (Ministério da Saúde)',
  obst:'Manual de Gestação de Alto Risco (Ministério da Saúde) e protocolos da FEBRASGO',
  crash:'Estudos CRASH-2 (Lancet, 2010) e WOMAN (Lancet, 2017)',
  has:'Diretrizes Brasileiras de Hipertensão Arterial (Sociedade Brasileira de Cardiologia)',
  sca:'Diretrizes da Sociedade Brasileira de Cardiologia sobre síndromes coronarianas agudas',
  dlp:'Diretriz Brasileira de Dislipidemias (Sociedade Brasileira de Cardiologia)',
  anticoag:'Diretrizes da Sociedade Brasileira de Cardiologia sobre antiagregantes e anticoagulantes',
  sbd:'Diretrizes da Sociedade Brasileira de Diabetes',
  gina:'Global Initiative for Asthma (GINA)',
  epi:'Diretriz da American Epilepsy Society para estado de mal epiléptico (2016)',
  iot:'Protocolo de intubação em sequência rápida da instituição e recomendações da AMIB',
  sedacao:'Diretrizes de analgesia e sedação em UTI (AMIB e Society of Critical Care Medicine)',
  tox:'Centro de Informação e Assistência Toxicológica (CIATox) da sua região',
  btf:'Diretrizes da Brain Trauma Foundation para traumatismo craniano grave',
  sbp:'Sociedade Brasileira de Pediatria, para doses pediátricas',
  avc:'Diretrizes da AHA/ASA para AVC isquêmico agudo e Linha de Cuidado do AVC (Ministério da Saúde)',
  icc:'Diretriz Brasileira de Insuficiência Cardíaca (Sociedade Brasileira de Cardiologia)',
  hda:'Consenso Baveno sobre hipertensão portal e diretrizes da Sociedade Brasileira de Hepatologia',
  hipona:'Diretriz europeia de hiponatremia (ESE/ESICM/ERBP, 2014) e protocolo da instituição',
  hsa:'Diretrizes da AHA/ASA para hemorragia subaracnoide aneurismática',
  flu:'Protocolo de Tratamento de Influenza (Ministério da Saúde)',
  contra:'Protocolos de planejamento reprodutivo e anticoncepção de emergência (Ministério da Saúde)',
  hiv:'PCDT para Manejo da Infecção pelo HIV e para Prevenção da Transmissão Vertical (Ministério da Saúde)',
  tb:'Manual de Recomendações para o Controle da Tuberculose no Brasil (Ministério da Saúde)',
  queim:'Cartilha para Tratamento de Emergência das Queimaduras (Ministério da Saúde)',
  hm:'Protocolo de hipertermia maligna da Sociedade Brasileira de Anestesiologia',
  dpoc:'Relatório GOLD (Global Initiative for Chronic Obstructive Lung Disease)',
  atb:'Protocolo da CCIH da instituição, para indicação, dose e ajuste renal de antimicrobianos'
};
const REFS={
  'Adrenalina':['aha'],'Amiodarona':['aha'],'Atropina':['aha'],'Adenosina':['aha'],'Lidocaína 2% sem vasoconstritor':['aha'],'Dopamina':['aha','sepse'],'Bicarbonato de sódio 8,4%':['aha'],'Gluconato de cálcio 10%':['aha'],
  'Noradrenalina':['sepse'],'Vasopressina':['sepse'],'Hidrocortisona':['sepse'],'Dobutamina':['sepse'],
  'Penicilina G benzatina':['ist'],'Sulfato de magnésio 50%':['obst','aha'],'Hidralazina':['obst'],'Terbutalina':['obst','gina'],
  'Ácido tranexâmico':['crash'],
  'Captopril':['has'],'Losartana':['has'],'Anlodipino':['has'],'Hidroclorotiazida':['has'],'Nitroprussiato de sódio':['has'],'Furosemida':['has'],
  'AAS':['sca'],'Clopidogrel':['sca','anticoag'],'Isossorbida':['sca'],'Nitroglicerina':['sca'],'Metoprolol':['sca','aha'],'Morfina':['sca'],
  'Sinvastatina':['dlp'],'Varfarina':['anticoag'],'Heparina não fracionada':['anticoag'],'Enoxaparina':['anticoag'],'Vitamina K':['anticoag','sbp'],
  'Insulina regular':['sbd'],'Metformina':['sbd'],'Glibenclamida':['sbd'],'Glicose 50%':['sbd'],
  'Salbutamol':['gina'],'Aminofilina':['gina'],'Prednisona':['gina'],
  'Diazepam':['epi'],'Fenitoína':['epi'],'Fenobarbital':['epi'],
  'Midazolam':['sedacao','epi'],'Fentanil':['sedacao'],'Propofol':['sedacao','iot'],'Cetamina':['iot'],'Etomidato':['iot'],'Succinilcolina':['iot'],'Rocurônio':['iot'],
  'Flumazenil':['tox'],'Naloxona':['tox'],'Paracetamol':['tox','sbp'],
  'Manitol 20%':['btf'],'Cisatracúrio':['iot','sedacao'],'Neostigmina':['iot'],'Esmolol':['aha'],'Nimodipino':['hsa'],'Levetiracetam':['epi'],'Valproato':['epi'],'Cloreto de cálcio 10%':['aha'],'Terlipressina':['hda'],'Insulina lispro / asparte':['sbd'],'Insulina glargina':['sbd'],'Oseltamivir':['flu'],'Metilprednisolona':['gina'],'Budesonida':['gina'],'Ipratrópio':['gina'],'Montelucaste':['gina'],'Ácido fólico':['obst'],'Levonorgestrel 1,5 mg':['contra'],'Nifedipino':['has','obst'],'Propranolol':['has','hda'],'Ivermectina':['sbp'],'Loperamida':['sbp'],'Alteplase':['avc'],'Sulfato de protamina':['anticoag'],'Digoxina':['icc'],'Espironolactona':['icc','has'],'Enalapril':['has','icc'],'Atenolol':['has'],'Metildopa':['obst','has'],'Insulina NPH':['sbd'],'Acetilcisteína':['tox'],'Dexmedetomidina':['sedacao'],'Sugamadex':['iot'],'Octreotida':['hda'],'Albumina humana 20%':['hda'],'Cloreto de sódio 20%':['hipona'],'Sulfato ferroso':['sbp'],'Albendazol':['sbp'],'Carbamazepina':['epi'],'Amoxicilina':['sbp'],'Cefalexina':['sbp'],'Azitromicina':['sbp'],
  'Zidovudina':['hiv'],'Rifampicina':['tb'],'Benzilpenicilina potássica':['ist'],'Ringer lactato':['sepse','queim'],'Sulfadiazina de prata 1%':['queim'],'Dantroleno':['hm'],'Umeclidínio + vilanterol':['dpoc'],'Rivaroxabana':['anticoag'],'Gliclazida':['sbd'],'Glucagon':['sbd','tox'],'Ocitocina':['obst'],'Misoprostol':['obst'],'Remifentanil':['sedacao'],'Vecurônio':['iot'],'Tiopental':['iot'],'Bupivacaína':['tox'],'Prednisolona':['gina','sbp'],'Permetrina':['sbp'],'Nistatina':['sbp'],'Milrinona':['icc'],'Clonidina':['sedacao','has'],'Fosfato de potássio':['tox'],
  'Apixabana':['anticoag'],'Ticagrelor':['sca'],'Carvedilol':['icc','has'],'Atorvastatina':['dlp'],'Verapamil':['aha'],'Dapagliflozina':['sbd','icc'],'Isoniazida':['tb'],'Imunoglobulina anti-D':['obst'],'Medroxiprogesterona':['contra'],'Doxiciclina':['ist'],'Metadona':['sedacao'],'Nalbufina':['sedacao'],'Cloreto de sódio 0,9%':['sepse'],'Sais para reidratação oral':['sbp'],'Efedrina':['obst'],'Fenilefrina':['obst'],
  'Dabigatrana':['anticoag'],'Clortalidona':['has'],'Valsartana':['has','icc'],'Sacubitril + valsartana':['icc'],'Propafenona':['aha'],'Rosuvastatina':['dlp'],'Pirazinamida':['tb'],'Fenoterol':['gina'],'Tiotrópio':['dpoc','gina'],'Beclometasona':['gina'],'Glimepirida':['sbd'],'Sitagliptina':['sbd'],'Idarucizumabe':['anticoag'],'Hidroxocobalamina':['tox','queim'],'Pralidoxima':['tox'],'Esomeprazol':['hda'],'Tenecteplase':['sca','avc'],'Metilergometrina':['obst'],'Betametasona':['obst'],'Budesonida + formoterol':['gina','dpoc'],'Carvão ativado':['tox'],'Azul de metileno':['tox'],'Colecalciferol':['sbp'],'Ropivacaína':['tox'],'Diltiazem':['aha'],'Etinilestradiol + levonorgestrel':['contra'],'Secnidazol':['ist'],'Lorazepam':['epi']
};
function refsFor(d){
  const k=['anvisa',...(REFS[d.n]||[])];
  if(d.hv)k.push('ismp');
  if(d.g==='atb')k.push('atb');
  if(/IV|IM|SC/.test(d.via))k.push('base');
  k.push('inst','ftn');
  return [...new Set(k)].map(x=>`<li>${REF[x]}</li>`).join('');
}

/* ---------- antídoto e compatibilidade ---------- */
function antiFor(d){
  if(typeof ANTI!=='undefined'&&ANTI[d.n])return ANTI[d.n];
  if(d.g==='atb')return['Sem antídoto específico','Suspender. Em anafilaxia: adrenalina IM (0,5 mg no adulto) e suporte.'];
  if(/AINE/.test(d.c))return['Sem antídoto específico','Suspender; proteger o estômago e tratar sangramento ou lesão renal, se houver.'];
  if(/Anti-histam/.test(d.c))return['Sem antídoto específico','Suporte; benzodiazepínico se houver agitação ou convulsão.'];
  if(/ECA|angiotensina/.test(d.c))return['Sem antídoto específico','Hipotensão: deitar e repor volume. Angioedema: suspender para sempre e proteger a via aérea (adrenalina se necessário).'];
  if(/Corticoide/.test(d.c))return['Sem antídoto específico','Após uso prolongado, não suspender de uma vez. Tratar hiperglicemia e hipertensão.'];
  return['Sem antídoto específico','Suspender, se indicado, e tratar os sintomas (suporte).'];
}
const isSpecific=a=>!/^(Sem |Não se aplica|Suspender)/.test(a[0]);
const chips=(arr,cls,A)=>arr.map(x=>`<button type="button" class="cchip ${cls}" data-ya="${esc(A||'')}" data-yb="${esc(x)}">${esc(x)}</button>`).join('');
function compatHtml(d){
  return `<div class="sec cmp"><h3><i></i>Compatibilidade em Y</h3><p class="ref-note">Antes de correr ${esc(d.n)} junto com outro medicamento na mesma via, confira com a farmácia, o guia de diluição da instituição ou uma base como o Micromedex. Na dúvida, use via exclusiva e lave a via com SF antes e depois.</p><button type="button" class="link" data-go="tabela">Entenda a compatibilidade em Y</button></div>`;
}

/* ---------- compatibilidade em Y (conteúdo próprio em compat.js) ---------- */
let yFrom='guia';
function openTabela(){if(view!=='tabela')yFrom=view;if(typeof renderCompat==='function')renderCompat();show('tabela');window.scrollTo(0,0)}
document.addEventListener('click',e=>{
  if(e.target.closest('#open-ytab'))openTabela('','');
  if(e.target.closest('#open-fav')){go('fav')}
  if(e.target.closest('#fav-back')){if(canBack())history.back();else go(favFrom||'guia')}
  if(e.target.closest('#ytab-back')){if(canBack())history.back();else{show(yFrom);window.scrollTo(0,0)}}});

/* ---------- ficha ---------- */
let cur=null;
const ul=a=>`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
function openDetail(id){
  const d=D[id];cur=d;if(view!=='detalhe')from=view;
  $('#det-t').textContent=d.n;
  $('#det').innerHTML=`<article class="label">
    <div class="label-top"><p class="eyebrow">${G[d.g]}</p><h2>${esc(d.n)}</h2>${d.a?`<p class="alias">${esc(d.a)}</p>`:''}
      <div class="tags"><span class="tag">${esc(d.c)}</span><span class="tag">Via: ${esc(d.via)}</span>${d.hv?hvTag:''}</div></div>
    <div class="label-use"><p class="eyebrow">Para que serve</p><p>${esc(d.u)}</p></div>
    <div class="sec"><h3><i></i>Indicações</h3>${ul(d.ind)}</div>
    ${d.formas?`<div class="sec"><h3><i></i>Apresentações e vias</h3><div class="formas">${d.formas.map(f=>`<div class="forma"><span class="via-chip">${esc(f[0])}</span><div class="f-body"><p class="f-apr">${esc(f[1])}</p>${f[2]?`<p class="f-pos"><b>Dose usual:</b> ${esc(f[2])}</p>`:''}</div></div>`).join('')}</div></div>`:`<div class="sec"><h3><i></i>Apresentação</h3><p>${esc(d.apr)}</p></div>`}
    ${d.rec?`<div class="sec key"><h3><i></i>Reconstituição</h3><p>${esc(d.rec)}</p></div>`:''}
    <div class="sec key"><h3><i></i>Diluição e administração</h3>${ul(d.dil)}</div>
    <div class="sec"><h3><i></i>Posologia (adulto)</h3>${ul(d.pos)}</div>
    <div class="sec warn"><h3><i></i>Efeitos adversos</h3>${ul(d.ae)}</div>
    ${(()=>{const x=antiFor(d);return `<div class="sec anti"><h3><i></i>Antídoto / antagonista</h3><p class="anti-main">${esc(x[0])}</p>${x[1]?`<p class="anti-obs">${esc(x[1])}</p>`:''}</div>`})()}
    <div class="sec"><h3><i></i>Cuidados de enfermagem</h3>${ul(d.cu)}</div>
    ${compatHtml(d)}
    <div class="sec ref"><h3><i></i>Onde conferir</h3><p class="ref-note">Referências sugeridas para confirmar esta ficha. O texto foi escrito com base em referências usuais e não foi copiado de uma fonte única.</p><ul>${refsFor(d)}</ul></div>
  </article>
  <div class="actions"><button class="btn wide" id="quiz-this">Quiz sobre ${esc(d.n.split(' ')[0])}</button><button class="btn ghost wide" data-rep="${esc(d.n)}" data-rep-a="Medicamento">Encontrou um erro? Avise</button></div>
  <p class="note">Material de estudo. Antes de preparar ou administrar, confirme na bula, no protocolo da sua instituição e na prescrição.</p>`;
  updFav();show('detalhe');window.scrollTo(0,0);
  $('#quiz-this').onclick=()=>{QZ.tab='play';startQuiz({drug:d.id,cat:'all',n:99});from='quiz';show('quiz');window.scrollTo(0,0)};
}
function updFav(){const on=isFav(cur);$('#fav-btn').innerHTML=starSvg(on);$('#fav-btn').classList.toggle('star-on',on);$('#fav-btn').setAttribute('aria-label',on?'Remover dos favoritos':'Adicionar aos favoritos')}
$('#fav-btn').onclick=()=>{const i=S.fav.indexOf(cur.n);i>=0?S.fav.splice(i,1):S.fav.push(cur.n);save();updFav();renderList()};
$('#back').onclick=()=>{if(canBack()){history.back();return}const y=scrollMem[from]||0;if(from==='fav')renderFav();if(from==='quiz'&&!QZ.active)renderQuizHome();show(from);window.scrollTo(0,y)};
window.addEventListener('scroll',()=>{if(view==='detalhe')$('#detbar').classList.toggle('scrolled',window.scrollY>90)},{passive:true});

/* ---------- favoritos ---------- */
function renderFav(){
  const f=D.filter(isFav);
  $('#fav-list').innerHTML=f.length?`<div class="list" style="margin-top:12px">${f.map(rowHtml).join('')}</div>
    <div class="actions"><button class="btn wide" id="fav-quiz">Quiz só com favoritos</button></div>`
    :`<div class="empty"><h3>Nenhum favorito ainda</h3><p>Abra a ficha de um medicamento e toque na estrela para guardá-lo aqui.</p></div>`;
  const b=$('#fav-quiz');if(b)b.onclick=()=>{QZ.tab='play';startQuiz({fav:true,cat:'all',n:20});show('quiz');window.scrollTo(0,0)};
}

/* ---------- quiz ---------- */
let BANK=null;
function bank(){
  if(BANK)return BANK;
  const out=[];
  D.forEach(d=>{
    d.q.forEach((q,i)=>{const id=d.n+'#'+i;out.push({id,cat:CLS_IDS.includes(id)?'cls':q[0],d,text:q[1],ok:q[2],opts:[q[2],q[3],q[4],q[5]],exp:q[6]})});
    const others=shuffle(D.filter(x=>x.g!==d.g));
    out.push({id:'u#'+d.n,cat:'ind',d,text:`Para que serve: ${d.n}?`,ok:d.u,opts:[d.u,...others.slice(0,3).map(x=>x.u)],exp:`${d.n}: ${d.u.toLowerCase()}.`});
    out.push({id:'r#'+d.n,cat:'ind',d,text:`Qual medicamento é indicado para: ${d.u.charAt(0).toLowerCase()+d.u.slice(1)}?`,ok:d.n,opts:[d.n,...others.slice(3,6).map(x=>x.n)],exp:`${d.n} (${d.c.toLowerCase()}).`});
    const cls=[...new Set(others.map(x=>x.c).filter(c=>c!==d.c))].slice(0,3);
    if(cls.length===3)out.push({id:'c#'+d.n,cat:'cls',d,text:`A qual classe pertence: ${d.n}?`,ok:d.c,opts:[d.c,...cls],exp:`${d.n} é ${d.c.toLowerCase()}.`});
  });
  const specific=D.map(d=>[d,antiFor(d)]).filter(([,x])=>isSpecific(x));
  const antiNames=[...new Set(specific.map(([,x])=>x[0]))];
  specific.forEach(([d,x])=>{const wrong=shuffle(antiNames.filter(n=>n!==x[0])).slice(0,3);
    if(wrong.length===3)out.push({id:'a#'+d.n,cat:'ant',d,text:`Qual o antídoto ou antagonista de ${d.n}?`,ok:x[0],opts:[x[0],...wrong],exp:x[1]||x[0]})});
  if(typeof YQ!=='undefined')YQ.forEach((q,i)=>out.push({id:'yq#'+i,cat:'ant',d:null,yq:1,text:q[0],ok:q[1],opts:[q[1],q[2],q[3],q[4]],exp:q[5]}));
  if(typeof INSTR_Q!=='undefined')INSTR_Q.forEach((q,i)=>{const it=INSTR.find(x=>x.id===q[0]);out.push({id:'in#'+i,cat:'ins',d:null,ins:q[0],insN:it?it.n:'',text:q[1],ok:q[2],opts:[q[2],q[3],q[4],q[5]],exp:q[6]})});
  if(typeof CIR_Q!=='undefined')CIR_Q.forEach((q,i)=>{const it=CIR.find(x=>x.id===q[0]);out.push({id:'ci#'+i,cat:'ins',d:null,cir:q[0],insN:it?it.n:'',text:q[1],ok:q[2],opts:[q[2],q[3],q[4],q[5]],exp:q[6]})});
  if(typeof ESC_Q!=='undefined')ESC_Q.forEach((q,i)=>out.push({id:'es#'+i,cat:'esc',d:null,go:'escalas',text:q[0],ok:q[1],opts:[q[1],q[2],q[3],q[4]],exp:q[5]}));
  if(typeof RIS_Q!=='undefined')RIS_Q.forEach((q,i)=>out.push({id:'ri#'+i,cat:'ris',d:null,go:'risco',text:q[0],ok:q[1],opts:[q[1],q[2],q[3],q[4]],exp:q[5]}));
  if(typeof FER_Q!=='undefined')FER_Q.forEach((q,i)=>out.push({id:'fe#'+i,cat:'fer',d:null,go:'feridas',text:q[0],ok:q[1],opts:[q[1],q[2],q[3],q[4]],exp:q[5]}));
  if(typeof GASO_Q!=='undefined')GASO_Q.forEach((q,i)=>out.push({id:'gs#'+i,cat:'gaso',d:null,gaso:1,text:q[0],ok:q[1],opts:[q[1],q[2],q[3],q[4]],exp:q[5]}));
  if(typeof CALC_Q!=='undefined')CALC_Q.forEach((q,i)=>out.push({id:'ca#'+i,cat:'calc',d:null,calc:1,text:q[0],ok:q[1],opts:[q[1],q[2],q[3],q[4]],exp:q[5]}));
  if(typeof PCR_Q!=='undefined')PCR_Q.forEach((q,i)=>out.push({id:'pc#'+i,cat:'pcr',d:null,pcr:1,img:q[6]||'',text:q[0],ok:q[1],opts:[q[1],q[2],q[3],q[4]],exp:q[5]}));
  return BANK=out;
}
/* temas do simulado: [chave, nome, quais perguntas entram] */
const SIM_T=[['med','Medicamentos',q=>['cls','ind','dil','pos','ae'].includes(q.cat)],['ant','Antídotos e compatibilidade',q=>q.cat==='ant'],['pcr','PCR, arritmias e choque',q=>q.cat==='pcr'],['esc','Escalas clínicas',q=>q.cat==='esc'],['gaso','Gasometria',q=>q.cat==='gaso'],['fer','Feridas e curativos',q=>q.cat==='fer'],['ris','Classificação de risco',q=>q.cat==='ris'],['calc','Cálculo de dose',q=>q.cat==='calc'],['ins','Materiais e instrumentos',q=>q.cat==='ins'&&!q.cir],['cir','Instrumental cirúrgico',q=>q.cat==='ins'&&!!q.cir]];
const SIM_MIN=4;
const QZ={active:false,tab:'play',cat:'all',n:10,list:[],i:0,score:0,wrong:[],cfg:null,confirm:false,simTh:[]};
function startQuiz(cfg){
  QZ.cfg=cfg;let b=bank();
  if(cfg.ids)b=b.filter(q=>cfg.ids.includes(q.id));
  if(cfg.drug!=null)b=b.filter(q=>q.d&&q.d.id===cfg.drug);
  if(cfg.fav)b=b.filter(q=>q.d&&isFav(q.d));
  if(cfg.cat&&cfg.cat!=='all')b=b.filter(q=>q.cat===cfg.cat);
  if(cfg.sim){const by={},th=SIM_T.filter(t=>!cfg.themes||cfg.themes.includes(t[0]));shuffle(b).forEach(q=>{const t=th.find(x=>x[2](q));if(t)(by[t[0]]=by[t[0]]||[]).push({...q,th:t[0]})});const ks=shuffle(Object.keys(by)),pick=[];
    while(pick.length<cfg.n&&ks.some(k=>by[k].length))ks.forEach(k=>{if(pick.length<cfg.n&&by[k].length)pick.push(by[k].pop())});b=shuffle(pick)}
  QZ.list=shuffle(b).slice(0,cfg.n||10).map(q=>({...q,opts:shuffle(q.opts)}));
  QZ.i=0;QZ.score=0;QZ.wrong=[];QZ.active=true;clearInterval(QZ.tm);QZ.sim=!!cfg.sim;QZ.pick=null;QZ.res={};
  if(QZ.sim){QZ.t0=Date.now();QZ.lim=QZ.list.length*90000;QZ.tm=setInterval(simTick,1000)}
  if(!QZ.list.length){QZ.active=false;renderQuizHome();return}
  renderQ();
}
const lv=p=>p==null?'lv-none':p>=70?'lv-ok':p>=50?'lv-mid':'lv-low';
const pct=s=>s&&s[1]?Math.round(s[0]/s[1]*100):null;
function renderQuizHome(){
  QZ.active=false;
  const head=`<header class="top"><h1 class="h1p">Quiz</h1><p class="subp">${bank().length} perguntas sobre medicamentos, cálculos, gasometria, instrumentos e PCR</p></header>
  <div class="seg" role="tablist"><button id="qt-play" role="tab" aria-selected="${QZ.tab==='play'}">Praticar</button><button id="qt-int" role="tab" aria-selected="${QZ.tab==='int'}">Interativo</button><button id="qt-perf" role="tab" aria-selected="${QZ.tab==='perf'}">Desempenho</button></div>`;
  $('#quiz').innerHTML=head+(QZ.tab==='play'?playHtml():QZ.tab==='int'?`<div class="opt-group int-sel" role="tablist">${[['mani','Manequim: eletrodos'],['cir','Instrumentos'],['choque','Choque'],['presc','Prescrições'],['gaso','Gasometria'],['risco','Classificação de risco']].map(([k,l])=>`<button class="chip" data-it="${k}" aria-pressed="${(QZ.itab||'mani')===k}">${l}</button>`).join('')}</div>`+({cir:'<div id="cirint"></div>',choque:'<div id="choqint"></div>',presc:'<div class="panel ci-box" id="presc-quiz"></div>',gaso:'<div class="panel ci-box" id="gaso-quiz"></div>',risco:'<div class="panel ci-box" id="ris-quiz"></div>'}[QZ.itab]||'<div id="mani"></div>'):perfHtml());
  $('#qt-int').onclick=()=>{QZ.tab='int';renderQuizHome()};
  document.querySelectorAll('[data-it]').forEach(b=>b.onclick=()=>{QZ.itab=b.dataset.it;renderQuizHome()});
  if(QZ.tab==='int'&&!['cir','choque','presc','gaso','risco'].includes(QZ.itab)&&typeof renderMani==='function')renderMani();
  if(QZ.tab==='int'&&QZ.itab==='choque'&&typeof renderChoqInt==='function')renderChoqInt('choqint');
  if(QZ.tab==='int'&&QZ.itab==='presc'&&typeof renderPresc==='function')renderPresc('presc-quiz');
  if(QZ.tab==='int'&&QZ.itab==='risco'&&typeof renderRisEx==='function')renderRisEx('ris-quiz');
  if(QZ.tab==='int'&&QZ.itab==='gaso'&&typeof renderGasoEx==='function')renderGasoEx('gaso-quiz');
  if(QZ.tab==='int'&&QZ.itab==='cir'&&typeof renderCirInt==='function')renderCirInt();
  $('#qt-play').onclick=()=>{QZ.tab='play';QZ.confirm=false;renderQuizHome()};
  $('#qt-perf').onclick=()=>{QZ.tab='perf';renderQuizHome()};
  if(QZ.tab==='play'){
    $('#qz-cat').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;QZ.cat=b.dataset.k;renderQuizHome()};
    $('#qz-n').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;QZ.n=+b.dataset.n;renderQuizHome()};
    $('#qz-go').onclick=()=>{startQuiz({cat:QZ.cat,n:QZ.n});window.scrollTo(0,0)};
    $('#sim-n').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;QZ.simN=+b.dataset.n;renderQuizHome()};
    const simUp=()=>{const n=QZ.simTh.length,f=SIM_MIN-n;document.querySelectorAll('#sim-t .chip').forEach(b=>b.setAttribute('aria-pressed',QZ.simTh.includes(b.dataset.t)));
      $('#sim-c').textContent=f>0?`${n} de ${SIM_T.length} escolhidos. Falta${f>1?'m':''} ${f} para começar.`:`${n} temas escolhidos. As questões são divididas por igual entre eles.`;$('#sim-c').classList.toggle('ok',f<=0);$('#sim-go').disabled=f>0;$('#sim-all').textContent=n===SIM_T.length?'Desmarcar todos':'Marcar todos'};
    $('#sim-t').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;const t=b.dataset.t;QZ.simTh=QZ.simTh.includes(t)?QZ.simTh.filter(x=>x!==t):[...QZ.simTh,t];simUp()};
    $('#sim-all').onclick=()=>{QZ.simTh=QZ.simTh.length===SIM_T.length?[]:SIM_T.map(t=>t[0]);simUp()};simUp();
    $('#sim-go').onclick=()=>{if(QZ.simTh.length<SIM_MIN)return;startQuiz({sim:true,cat:'all',themes:QZ.simTh.slice(),n:QZ.simN||40});window.scrollTo(0,0)};
  }else if(QZ.tab==='perf'){
    const r=$('#qz-reset');if(r)r.onclick=()=>{QZ.confirm=true;renderQuizHome()};
    const n=$('#qz-no');if(n)n.onclick=()=>{QZ.confirm=false;renderQuizHome()};
    const y=$('#qz-yes');if(y)y.onclick=()=>{S.stats={};S.hist=[];S.drug={};save();QZ.confirm=false;renderQuizHome();toast('Desempenho zerado')};
    document.querySelectorAll('.perf-cat').forEach(b=>b.onclick=()=>{QZ.tab='play';QZ.cat=b.dataset.k;renderQuizHome();window.scrollTo(0,0)});
  }
}
function playHtml(){
  const cats=[['all','Todos os temas'],...Object.entries(CAT)];
  return `<div class="panel"><p class="fld-label">Matéria</p><div class="opt-group" id="qz-cat">${cats.map(([k,l])=>`<button class="chip" data-k="${k}" aria-pressed="${QZ.cat===k}">${l}</button>`).join('')}</div>
    <p class="fld-label">Número de perguntas</p><div class="opt-group" id="qz-n">${[10,20,30,999].map(n=>`<button class="chip mono" data-n="${n}" aria-pressed="${QZ.n===n}">${n===999?'Todas':n}</button>`).join('')}</div>
    <button class="btn full" id="qz-go">Começar quiz</button></div>
  <div class="panel sim-p"><h2>Simulado</h2><p class="sub">Escolha os temas e faça como numa prova: com cronômetro (1 min e meio por questão) e a resposta só no final.</p>
    <p class="fld-label">Temas (no mínimo ${SIM_MIN})</p><div class="opt-group" id="sim-t">${SIM_T.map(([k,l])=>`<button class="chip" data-t="${k}">${l}</button>`).join('')}</div>
    <p class="sim-c"><span id="sim-c" role="status"></span> <button type="button" class="link" id="sim-all">Marcar todos</button></p>
    <p class="fld-label">Número de questões</p>
    <div class="opt-group" id="sim-n">${[20,40,60].map(n=>`<button class="chip mono" data-n="${n}" aria-pressed="${(QZ.simN||40)===n}">${n} questões</button>`).join('')}</div>
    <button class="btn full" id="sim-go">Começar simulado</button></div>
  <p class="note">Veja seus acertos por matéria na aba Desempenho.</p>`;
}
function perfHtml(){
  const tot=Object.values(S.stats).reduce((a,s)=>[a[0]+s[0],a[1]+s[1]],[0,0]);
  const P=pct(tot);
  const rows=Object.keys(CAT).map((k,i)=>{const s=S.stats[k],p=pct(s);
    return `<div class="stat"><span class="nm">${CAT[k]}</span><span class="pc ${lv(p)}">${p==null?'—':p+'%'}</span><div class="bar"><span class="${lv(p)}" style="width:${p||0}%;--i:${i}"></span></div>
      <span class="ct">${s&&s[1]?`${s[0]} de ${s[1]} acertos · `:'Sem respostas ainda · '}<button class="link perf-cat" data-k="${k}">praticar</button></span></div>`}).join('');
  const weak=Object.entries(S.drug||{}).filter(([,s])=>s[1]>=2).map(([n,s])=>({d:D.find(x=>x.n===n),p:pct(s),s})).filter(x=>x.d&&x.p<100).sort((a,b)=>a.p-b.p||b.s[1]-a.s[1]).slice(0,5);
  const hist=S.hist.slice(-8).reverse();
  setTimeout(()=>countUp($('#ov-big'),P,'%'),0);
  return `<div class="panel"><div class="overall"><span class="big ${lv(P)}" id="ov-big">${P==null?'—':P+'%'}</span><div><h2>Desempenho geral</h2><p>${tot[1]?`${tot[0]} acertos em ${tot[1]} respostas`:'Responda um quiz para ver seu desempenho.'}</p></div></div></div>
  <div class="panel"><h2>Por matéria</h2><p class="sub">Porcentagem de acertos em cada tipo de pergunta.</p>${rows}</div>
  ${weak.length?`<div class="panel"><h2>Medicamentos para revisar</h2><p class="sub">Onde você mais errou (mínimo de 2 respostas).</p><div class="list">${weak.map(w=>`<button class="row" data-id="${w.d.id}"><div class="row-main"><div class="row-name">${esc(w.d.n)}</div><div class="row-use">${w.s[0]} de ${w.s[1]} acertos</div></div><span class="pct ${lv(w.p)}">${w.p}%</span>${chev}</button>`).join('')}</div></div>`:''}
  ${hist.length?`<div class="panel"><h2>Últimos quizzes</h2><div class="hist">${hist.map(h=>`<div><span>${esc(h.t)} · ${esc(h.w)}</span><strong class="mono">${h.s}/${h.n}</strong></div>`).join('')}</div></div>`:''}
  <div class="panel">${QZ.confirm?`<p style="margin:0 0 12px;font-weight:600">Apagar todo o seu desempenho? Isso não pode ser desfeito.</p><div class="actions" style="margin-top:0"><button class="btn danger wide" id="qz-yes">Apagar</button><button class="btn ghost wide" id="qz-no">Cancelar</button></div>`:`<button class="btn ghost full" id="qz-reset">Zerar desempenho</button>`}</div>`;
}
const mmss=ms=>{const t=Math.max(0,Math.round(ms/1000));return `${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`};
function simTick(){if(!QZ.active||!QZ.sim){clearInterval(QZ.tm);return}const left=QZ.lim-(Date.now()-QZ.t0),el=$('#sim-tm');if(el){el.textContent='⏱ '+mmss(left);el.classList.toggle('low',left<60000)}
  if(left<=0){clearInterval(QZ.tm);toast('Tempo esgotado!');finish()}}
function simConfirm(){const q=QZ.list[QZ.i],right=q.opts[QZ.pick]===q.ok;const st=S.stats[q.cat]||(S.stats[q.cat]=[0,0]);st[1]++;
  S.drug=S.drug||{};if(q.d){const dr=S.drug[q.d.n]||(S.drug[q.d.n]=[0,0]);dr[1]++;if(right)dr[0]++}
  const r=QZ.res[q.th]||(QZ.res[q.th]=[0,0]);r[1]++;if(right){st[0]++;r[0]++;QZ.score++}else QZ.wrong.push({...q,your:q.opts[QZ.pick]});save();
  QZ.pick=null;if(QZ.i===QZ.list.length-1)finish();else{QZ.i++;renderQ();window.scrollTo(0,0)}}
function renderQ(){
  const q=QZ.list[QZ.i],tot=QZ.list.length;
  if(QZ.sim){$('#quiz').innerHTML=`<div class="q-top"><button class="icon-btn" id="qz-exit" aria-label="Sair do simulado"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
    <span class="mono" style="color:var(--muted);font-size:14px">${QZ.i+1} / ${tot}</span><span class="mono sim-tm" id="sim-tm">⏱ ${mmss(QZ.lim-(Date.now()-QZ.t0))}</span></div>
  <div class="q-prog"><span style="width:${QZ.i/tot*100}%"></span></div><p class="eyebrow" style="margin:10px 0 0">Simulado · ${CATS[q.cat]}</p>
  <p class="q-text">${esc(q.text)}</p>${q.img&&typeof ecgSvg==='function'?`<div class="q-img">${ecgSvg(q.img)}</div>`:''}
  <div class="opts">${q.opts.map((o,i)=>`<button class="opt${QZ.pick===i?' sel':''}" data-i="${i}" style="--i:${i}"><b>${'ABCD'[i]}</b><span>${esc(o)}</span></button>`).join('')}</div>
  <button class="btn next" id="sim-ok" ${QZ.pick==null?'disabled':''}>${QZ.i===tot-1?'Entregar simulado':'Confirmar e seguir'}</button>`;
    $('#qz-exit').onclick=()=>{if(!confirm('Sair do simulado? As respostas dadas até agora contam no desempenho.'))return;clearInterval(QZ.tm);QZ.active=false;renderQuizHome();window.scrollTo(0,0)};
    document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{QZ.pick=+b.dataset.i;document.querySelectorAll('.opt').forEach(x=>x.classList.toggle('sel',x===b));$('#sim-ok').disabled=false});
    $('#sim-ok').onclick=simConfirm;return}
  $('#quiz').innerHTML=`<div class="q-top"><button class="icon-btn" id="qz-exit" aria-label="Sair do quiz"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
    <span class="mono" id="qz-sc" style="color:var(--muted);font-size:14px">${QZ.i+1} / ${tot} · ${QZ.score} acertos</span><span class="q-cat">${CATS[q.cat]}</span></div>
  <div class="q-prog"><span style="width:${QZ.i/tot*100}%"></span></div>
  <p class="q-text">${esc(q.text)}</p>${q.img&&typeof ecgSvg==='function'?`<div class="q-img">${ecgSvg(q.img)}</div>`:''}
  <div class="opts">${q.opts.map((o,i)=>`<button class="opt" data-i="${i}" style="--i:${i}"><b>${'ABCD'[i]}</b><span>${esc(o)}</span></button>`).join('')}</div>
  <div id="qz-fb"></div>`;
  $('#qz-exit').onclick=()=>{QZ.active=false;renderQuizHome();window.scrollTo(0,0)};
  document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>answer(+b.dataset.i));
}
function answer(i){
  const q=QZ.list[QZ.i],right=q.opts[i]===q.ok;
  const st=S.stats[q.cat]||(S.stats[q.cat]=[0,0]);st[1]++;
  S.drug=S.drug||{};const dr=q.d?(S.drug[q.d.n]||(S.drug[q.d.n]=[0,0])):[0,0];dr[1]++;
  if(right){st[0]++;dr[0]++;QZ.score++}else QZ.wrong.push(q);save();
  document.querySelectorAll('.opt').forEach((b,k)=>{b.disabled=true;const o=q.opts[k];
    if(o===q.ok)b.classList.add('right');else if(k===i)b.classList.add('wrong');else b.classList.add('dim')});
  const last=QZ.i===QZ.list.length-1;
  $('#qz-sc').textContent=`${QZ.i+1} / ${QZ.list.length} · ${QZ.score} acertos`;
  $('#qz-fb').innerHTML=`<div class="fb ${right?'ok':'no'}"><h3>${right?'Correto':'Resposta incorreta'}</h3>
    ${right?'':`<p><strong>Certa:</strong> ${esc(q.ok)}</p>`}<p>${esc(q.exp||'')}</p>
    <button class="link" id="qz-see">${q.d?'Ver ficha de '+esc(q.d.n):q.pcr?'Ver na aba PCR e Arritmias':q.calc?'Abrir a calculadora de dose':q.go==='escalas'?'Ver na aba Escalas':q.go==='risco'?'Ver na aba Classificação de risco':q.go==='feridas'?'Ver na aba Feridas e curativos':q.gaso?'Ver na aba Gasometria':q.yq?'Ver Compatibilidade em Y':'Ver '+esc(q.insN||'instrumento')}</button></div>
    <button class="btn next" id="qz-next">${last?'Ver resultado':'Próxima pergunta'}</button>`;
  $('#qz-see').onclick=()=>q.d?openDetail(q.d.id):q.pcr?go('pcr'):q.calc?go('calc'):q.go?go(q.go):q.gaso?go('gaso'):q.yq?go('tabela'):q.cir?openCir(q.cir):openInstr(q.ins);
  $('#qz-next').onclick=()=>{if(last)finish();else{QZ.i++;renderQ()}window.scrollTo(0,0)};
  $('#qz-next').scrollIntoView({block:'nearest',behavior:'smooth'});
}
function finish(){
  clearInterval(QZ.tm);const sim=QZ.sim;let n=QZ.list.length;if(sim)n=Object.values(QZ.res).reduce((a,r)=>a+r[1],0)||QZ.list.length;
  const s=QZ.score,p=Math.round(s/n*100),c=QZ.cfg;
  const t=sim?`Simulado (${QZ.list.length} questões)`:c.ids?'Revisão de erros':c.drug!=null?D[c.drug].n:c.fav?'Favoritos':(c.cat==='all'?'Todos os temas':CAT[c.cat]);
  S.hist.push({t,w:new Date().toLocaleDateString('pt-BR'),s,n});S.hist=S.hist.slice(-30);save();
  const msg=p>=90?'Excelente! Você domina este conteúdo.':p>=70?'Muito bom. Revise os erros para fixar.':p>=50?'No caminho certo. Vale reler as fichas.':'Continue estudando. Revise as fichas e tente de novo.';
  QZ.active=false;
  const R=72,C=2*Math.PI*R,col=p>=70?'var(--ok)':p>=50?'var(--alert)':'var(--bad)';
  $('#quiz').innerHTML=`<div class="panel result" style="margin-top:16px"><p class="eyebrow">${esc(t)}</p>
    <div class="ring-wrap"><svg class="ring" viewBox="0 0 170 170" width="170" height="170" aria-hidden="true"><circle class="trk" cx="85" cy="85" r="${R}"/><circle class="val" cx="85" cy="85" r="${R}" stroke="${col}" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-p/100)}" style="--full:${C}"/></svg><p class="big"><span><span id="res-n">${s}</span><small>/${n}</small></span></p></div>
    <p style="font-weight:700;margin:0">${p}% de acertos</p><p style="color:var(--muted);margin:6px 0 0">${msg}</p>
    ${sim?`<p class="sub" style="margin:8px 0 0">Tempo usado: <b>${mmss(Math.min(QZ.lim,Date.now()-QZ.t0))}</b>${n<QZ.list.length?` · ${QZ.list.length-n} sem resposta`:''}</p><div class="sim-res">${Object.entries(QZ.res).map(([k,r])=>`<div><span>${SIM_T.find(t=>t[0]===k)[1]}</span><b>${r[0]}/${r[1]}</b></div>`).join('')}</div>`:''}
    <div class="actions" style="justify-content:center">${QZ.wrong.length?`<button class="btn wide" id="qz-redo">Refazer os ${QZ.wrong.length} erros</button>`:''}<button class="btn ghost wide" id="qz-new">Novo quiz</button><button class="btn ghost wide" id="qz-perf">Ver desempenho</button></div></div>
  ${QZ.wrong.length?`<div class="panel"><h2>Para revisar</h2><div class="review">${QZ.wrong.map(q=>`<div class="it"><p>${esc(q.text)}</p><p class="ans">${esc(q.ok)}</p>${q.your?`<p class="sub" style="margin:2px 0">Você marcou: ${esc(q.your)}</p><p class="sub" style="margin:2px 0">${esc(q.exp||'')}</p>`:''}${q.d?`<button class="link" style="margin-top:4px" data-id="${q.d.id}">Ver ficha</button>`:q.pcr?`<button class="link" style="margin-top:4px" data-go="pcr">Ver na aba PCR</button>`:q.calc?`<button class="link" style="margin-top:4px" data-go="calc">Abrir a calculadora</button>`:q.go?`<button class="link" style="margin-top:4px" data-go="${q.go}">Ver o conteúdo</button>`:q.gaso?`<button class="link" style="margin-top:4px" data-go="gaso">Ver na aba Gasometria</button>`:q.yq?`<button class="link" style="margin-top:4px" data-go="tabela">Ver Compatibilidade em Y</button>`:q.cir?`<button class="link" style="margin-top:4px" data-cir-open="${q.cir}">Ver ficha do instrumento</button>`:`<button class="link" style="margin-top:4px" data-ins="${q.ins}">Ver instrumento</button>`}</div>`).join('')}</div></div>`:''}`;
  countUp($('#res-n'),s);if(p>=70)setTimeout(confetti,350);
  const ids=QZ.wrong.map(q=>q.id);
  const r=$('#qz-redo');if(r)r.onclick=()=>{startQuiz({ids,n:ids.length});window.scrollTo(0,0)};
  $('#qz-new').onclick=()=>{QZ.tab='play';renderQuizHome();window.scrollTo(0,0)};
  $('#qz-perf').onclick=()=>{QZ.tab='perf';renderQuizHome();window.scrollTo(0,0)};
}

/* ---------- cálculos ---------- */
const num=id=>parseFloat(String($(id).value).replace(',','.'));
const fmt=(v,d=1)=>isFinite(v)?v.toLocaleString('pt-BR',{maximumFractionDigits:d}):'—';
const box=(l,v)=>`<div><span>${l}</span><strong>${v}</strong></div>`;
function calcG(){const v=num('#g-v'),t=num('#g-t');const ok=v>0&&t>0;
  $('#g-out').innerHTML=box('Macrogotas/min',ok?fmt(v/(t*3),0):'—')+box('Microgotas/min',ok?fmt(v/t,0):'—')+box('mL/h (BIC)',ok?fmt(v/t,1):'—')}
const DU={mcg:.001,mg:1,g:1000};
function calcR(){const q=num('#d-q'),v=num('#d-v'),p=num('#d-p'),u1=$('#d-u1').value,u2=$('#d-u2').value;
  const out=$('#d-out'),st=$('#d-steps');
  if(!(q>0&&v>0&&p>0)){out.innerHTML=box('Aspirar','—')+box('Concentração','—');st.innerHTML='<p>Preencha os três campos com números maiores que zero (pode usar vírgula: 0,5).</p>';return}
  if((u1 in DU)!==(u2 in DU)||(!(u1 in DU)&&u1!==u2)){out.innerHTML=box('Aspirar','—')+box('Concentração',fmt(q/v,3)+' '+u1+'/mL');st.innerHTML=`<p class="warn">Unidades diferentes (${u1} e ${u2}) não podem ser convertidas. Confira a prescrição e o rótulo.</p>`;return}
  const pc=u1 in DU?p*DU[u2]/DU[u1]:p;const ml=pc*v/q,fr=Math.ceil(pc/q-1e-9);
  out.innerHTML=box('Aspirar',fmt(ml,2)+' mL')+box('Concentração',fmt(q/v,3)+' '+u1+'/mL')+(fr>1?box('Frascos necessários',fr):'');
  const f=x=>fmt(x,3);
  st.innerHTML=(u1!==u2?`<p>Primeiro, mesma unidade: ${f(p)} ${u2} = <b>${f(pc)} ${u1}</b>.</p>`:'')+
  `<p>Regra de três:</p><div class="rule"><span>${f(q)} ${u1}</span><span>—</span><span>${f(v)} mL</span><span>${f(pc)} ${u1}</span><span>—</span><span>x mL</span></div>
  <p>x = ${f(pc)} × ${f(v)} ÷ ${f(q)} = <b>${fmt(ml,2)} mL</b></p>`+
  (fr>1?`<p class="warn">A dose é maior que um frasco: serão necessários ${fr} frascos (${f(fr*v)} mL disponíveis).</p>`:'')+
  (ml<0.1?`<p class="warn">Volume muito pequeno (menos de 0,1 mL): difícil de medir com precisão. Confira a prescrição e a necessidade de diluir antes.</p>`:ml<1?`<p class="tip">Volume menor que 1 mL: use seringa de 1 mL (graduada em 0,01 mL) para medir.</p>`:'')+
  `<p class="tip">Confira sempre com a prescrição e com a dupla checagem quando o medicamento for de alta vigilância.</p>`}
const SOL=[['Noradrenalina 16 mg / 250 mL',16,250,0.1],['Adrenalina 4 mg / 250 mL',4,250,0.05],['Dobutamina 250 mg / 250 mL',250,250,5],['Dopamina 250 mg / 250 mL',250,250,5],['Nitroprussiato 50 mg / 250 mL',50,250,0.5],['Personalizada',0,0,0]];
$('#b-s').innerHTML=SOL.map((s,i)=>`<option value="${i}">${s[0]}</option>`).join('');
function setSol(){const s=SOL[+$('#b-s').value];if(s[1]){$('#b-mg').value=s[1];$('#b-vol').value=s[2];$('#b-d').value=s[3]}calcB()}
function calcB(){const mg=num('#b-mg'),vol=num('#b-vol'),d=num('#b-d'),w=num('#b-w');const c=mg*1000/vol;const ok=mg>0&&vol>0&&d>0&&w>0;
  $('#b-out').innerHTML=box('Vazão',ok?fmt(d*w*60/c,1)+' mL/h':'—')+box('Concentração',mg>0&&vol>0?fmt(c,1)+' mcg/mL':'—')}
['#g-v','#g-t'].forEach(i=>$(i).addEventListener('input',calcG));
['#d-q','#d-v','#d-p','#d-u1','#d-u2'].forEach(i=>{$(i).addEventListener('input',calcR);$(i).addEventListener('change',calcR)});
['#b-mg','#b-vol','#b-d','#b-w'].forEach(i=>$(i).addEventListener('input',calcB));
$('#b-s').addEventListener('change',setSol);
calcG();calcR();setSol();

/* ---------- login com Google ---------- */
// ID do cliente OAuth criado no Google Cloud (tipo "Aplicativo da Web"). Vazio = botão oculto.
const GOOGLE_CLIENT_ID='42357320461-66b6bd40pfaqoaolkg86r76tvfo58eq3.apps.googleusercontent.com';
function decodeJwt(t){const p=t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');
  return JSON.parse(decodeURIComponent(atob(p).split('').map(c=>'%'+('00'+c.charCodeAt(0).toString(16)).slice(-2)).join('')))}
/* ---------- nuvem (contas Google) ---------- */
const TK='enfbase.gtoken',SYNC='enfbase.sync.';
let GTOKEN=SS.get(TK)||null,pushT=null,tokenWaiter=null;
const UTK='enfbase.utoken.';
function getUTok(u){return u?(LS.get(UTK+u,null)||SS.get(UTK+u)):null}
function setUTok(u,t,rem){if(rem){LS.set(UTK+u,t);SS.del(UTK+u)}else{LS.del(UTK+u);SS.set(UTK+u,t)}}
function delUTok(u){LS.del(UTK+u);SS.del(UTK+u)}
const isGoogle=()=>!!(USER&&acct()&&acct().google);
const isCloud=()=>isGoogle()||!!getUTok(USER);
function utokExp(t){try{return JSON.parse(decodeURIComponent(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')).split('').map(c=>'%'+('00'+c.charCodeAt(0).toString(16)).slice(-2)).join(''))).exp}catch(e){return 0}}
const gValid=()=>{try{return !!GTOKEN&&decodeJwt(GTOKEN).exp*1000>Date.now()+60000}catch(e){return false}};
const sessValid=()=>{const t=getUTok(USER);return !!t&&utokExp(t)>Date.now()+60000};
function tokenValid(){return sessValid()||(isGoogle()&&gValid())}
const cloudToken=()=>sessValid()?getUTok(USER):GTOKEN;
async function ensureGSession(){
  if(!isGoogle()||sessValid()||!gValid())return;
  try{const r=await fetch('/api/conta?acao=google',{method:'POST',headers:{'Authorization':'Bearer '+GTOKEN}});if(r.ok){const j=await r.json();if(j.token)setUTok(USER,j.token,true)}}catch(e){}
}
function setSync(st){if(!USER)return;LS.set(SYNC+USER,{st,em:Date.now()});renderSync()}
function renderSync(){const el=$('#p-sync');if(!el||!USER||isGuest())return;
  if(!isCloud()){el.textContent='Esta conta ainda está salva só neste aparelho. Saia e entre de novo com internet para guardá-la na nuvem e usar em qualquer aparelho.';return}
  if(!isGoogle()&&!tokenValid()){el.textContent='Sua sessão na nuvem expirou. Saia e entre de novo com seu usuário e senha para continuar salvando seus dados.';return}
  const x=LS.get(SYNC+USER,null);
  el.textContent=!x?'Seus dados serão salvos na nuvem na próxima sincronização.':x.st==='ok'?`Seus dados estão salvos na nuvem e aparecem em qualquer aparelho em que você entrar. Última sincronização: ${new Date(x.em).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})}.`:'Há alterações ainda não enviadas para a nuvem. Elas serão enviadas na próxima vez que houver internet.'}
async function api(method,body,keepalive){
  const r=await fetch('/api/conta',{method,keepalive:!!keepalive,headers:{'Authorization':'Bearer '+cloudToken(),'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
  if(!r.ok)throw new Error('http '+r.status);return r.json()}
function schedulePush(){if(!isCloud())return;clearTimeout(pushT);pushT=setTimeout(pushNow,1500)}
async function pushNow(keep){clearTimeout(pushT);pushT=null;if(!isCloud())return;if(!tokenValid()){setSync('pendente');if(isGoogle())refreshToken();return}
  const a=acct();try{await api('PUT',{updated:S.updated||Date.now(),profile:{name:a.name,role:a.role,other:a.other},S:{fav:S.fav,stats:S.stats,hist:S.hist,drug:S.drug}},keep);setSync('ok')}catch(e){setSync('pendente')}}
async function pullAndMerge(){
  if(!isCloud()||!tokenValid())return;
  let res;try{res=await api('GET')}catch(e){setSync('pendente');return}
  const d=res&&res.data,all=accounts(),me=all[USER];
  if(d){
    const localNewer=(S.updated||0)>(d.updated||0);
    if(!localNewer){S=Object.assign(blank(),d.S,{updated:d.updated});LS.set(dataKey(USER),S)}
    if(d.profile&&d.profile.role&&(!me.role||!localNewer)){Object.assign(me,{name:d.profile.name||me.name,role:d.profile.role,other:d.profile.other||''});LS.set(AK,all)}
    if(localNewer)await pushNow();else setSync('ok');
  }else if((S.updated||0)>0||me.role){await pushNow()}
  renderHello();renderList();if(view==='quiz'&&!QZ.active)renderQuizHome();if(view==='perfil')renderProfile();
}
function refreshToken(){try{if(window.google&&google.accounts&&google.accounts.id)google.accounts.id.prompt()}catch(e){}}
function freshToken(){return new Promise(res=>{if(tokenValid())return res(true);if(!isGoogle())return res(false);tokenWaiter=res;refreshToken();setTimeout(()=>{if(tokenWaiter){tokenWaiter=null;res(false)}},15000)})}
async function onGoogle(r){
  let p;try{p=decodeJwt(r.credential)}catch(e){toast('Não foi possível entrar com o Google. Tente de novo.');return}
  GTOKEN=r.credential;SS.set(TK,GTOKEN);
  const u='g.'+p.sub;
  if(tokenWaiter){const w=tokenWaiter;tokenWaiter=null;w(true)}
  if(USER===u){await ensureGSession();pushNow();return}
  const all=accounts();
  if(!all[u])all[u]={name:p.name||p.email,role:'',other:'',google:true,email:p.email,pic:p.picture||'',created:Date.now()};
  else Object.assign(all[u],{email:p.email,pic:p.picture||all[u].pic});
  LS.set(AK,all);
  startSession(u,true);
  await ensureGSession();
  toast('Buscando seus dados…');
  await pullAndMerge();
  if(!acct().role){renderProfile();show('perfil');window.scrollTo(0,0);toast('Bem-vindo! Conte o que você faz para completar o perfil.')}
  else toast('Olá, '+acct().name.split(' ')[0]+'! Seus dados foram carregados.');
}
function initGoogle(){
  if(!GOOGLE_CLIENT_ID)return;
  const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;
  s.onload=()=>{try{
    google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,callback:onGoogle,auto_select:true,cancel_on_tap_outside:true});
    const box=$('#g-btn');$('#g-wrap').hidden=false;
    google.accounts.id.renderButton(box,{theme:'outline',size:'large',shape:'pill',text:'continue_with',locale:'pt-BR',width:Math.min(360,box.offsetWidth||320)});
    if(isGoogle()){if(tokenValid())pullAndMerge();else refreshToken()}
  }catch(e){}};
  document.head.appendChild(s);
}
initGoogle();
window.addEventListener('online',()=>{if(USER&&isCloud()&&LS.get(SYNC+USER,{}).st==='pendente')pushNow()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&USER&&(pushT||LS.get(SYNC+USER,{}).st==='pendente'))pushNow(true)});
window.addEventListener('pagehide',()=>{if(USER&&pushT)pushNow(true)});

/* ---------- boas-vindas, aviso e documentos ---------- */
const AVISO_V='2026-11-30',AVK='enfbase.aviso';
const avisoOk=()=>{const x=LS.get(AVK,null);return !!(x&&x.v===AVISO_V)};
const WELCOME_HTML=`<h1>Bem-vindo ao EnfBase!</h1>
<p class="lead">Conhecimento que fortalece a Enfermagem.</p>
<p>O EnfBase é uma plataforma digital desenvolvida com a finalidade de contribuir para o aprendizado, aperfeiçoamento e atualização dos conhecimentos em Enfermagem.</p>
<p>Aqui você encontrará conteúdos educacionais sobre:</p>
<ul><li>Farmacologia e medicamentos;</li><li>Diluições e cálculos de administração;</li><li>Procedimentos de Enfermagem;</li><li>Legislação e normas profissionais;</li><li>Diretrizes e atualizações científicas;</li><li>Materiais de estudo e aprendizagem.</li></ul>
<div class="alert-box"><h2>⚠️ Aviso importante</h2>
<p>O EnfBase possui finalidade exclusivamente educacional e informativa.</p>
<p>A plataforma não substitui a formação profissional, o julgamento clínico, a avaliação individual do paciente, a prescrição, os protocolos institucionais ou as orientações dos órgãos competentes.</p>
<p>Não utilize as informações disponibilizadas no aplicativo como orientação isolada para realizar procedimentos, preparar ou administrar medicamentos ou tomar decisões na assistência direta ao paciente.</p>
<p style="margin:0">As informações devem ser utilizadas para estudo e aprofundamento do conhecimento. Na prática profissional, consulte sempre as fontes oficiais, as referências atualizadas, as prescrições e os protocolos da instituição.</p></div>
<h2>Sobre o acesso</h2>
<p>O cadastro é obrigatório para utilizar as funcionalidades da plataforma.</p>
<p>Ao continuar, você declara que leu e compreendeu este aviso e que utilizará o EnfBase de acordo com sua finalidade educacional.</p>
<p class="tagline">EnfBase — Uma base de conhecimento para quem cuida de pessoas.</p>`;
const DOCS={
sobre:['Sobre o EnfBase',()=>WELCOME_HTML+`<p class="upd">Aviso aceito neste aparelho em: ${(()=>{const x=LS.get(AVK,null);return x?new Date(x.em).toLocaleDateString('pt-BR'):'ainda não aceito'})()}.</p>`],
privacidade:['Política de privacidade',()=>`<h1>Política de privacidade</h1><p class="upd">Atualizada em 22 de dezembro de 2026.</p>
<p>Esta política explica quais dados o EnfBase usa, para quê e como você controla esses dados, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p>
<h2>1. Responsável</h2><p>O EnfBase é uma plataforma educacional criada por Thiago Moreira Chaves, Estudante de Enfermagem.</p>
<h2>2. Dados usados e finalidade</h2><ul>
<li><b>Cadastro com nome de usuário:</b> nome de usuário, seu nome, o que você faz e senha. Servem para identificar sua conta, personalizar a saudação e separar seus dados de estudo.</li>
<li><b>Entrar com Google:</b> nome, e-mail e foto do perfil enviados pelo Google. Servem para identificar sua conta sem criar senha. O EnfBase não tem acesso à sua senha do Google.</li>
<li><b>Dados de estudo:</b> favoritos, respostas e desempenho no quiz e histórico de quizzes. Servem para mostrar seu progresso.</li>
<li><b>Aceite do aviso:</b> data em que você concordou com o aviso de uso educacional. Serve para registrar que o aviso foi apresentado.</li>
<li><b>Sugestões e avisos de erro:</b> o texto que você escreve, o assunto e a data. Servem para melhorar a plataforma. São enviados sem seu nome ou usuário e ficam no armazenamento privado da Vercel. Como não têm identificação, não são apagados junto com a conta.</li></ul>
<h2>3. Onde os dados ficam</h2><p>Seus dados ficam no seu aparelho e também numa cópia na nuvem, para que você não os perca ao trocar de celular, limpar o navegador ou reinstalar o app, e possa entrar em qualquer aparelho. A cópia fica num armazenamento privado da Vercel (Vercel Blob), identificada por um código criptográfico da sua conta, e só é acessada depois que o login é confirmado (pela senha, conferida no servidor, ou pelo Google). Ficam na nuvem: nome de usuário, seu nome, o que você faz, favoritos, desempenho e histórico do quiz e, nas contas com senha, o código protegido da senha. Nas contas Google, seu e-mail e sua foto não são guardados na nuvem.</p><p>O EnfBase não vende nem compartilha seus dados.</p>
<h2>4. Serviços de terceiros</h2><ul>
<li><b>Vercel</b> (hospedagem do site e armazenamento na nuvem das contas): registra dados técnicos de acesso, como endereço IP, para funcionamento e segurança.</li><li><b>Vercel Web Analytics</b> (estatísticas de acesso): conta visitas e páginas vistas de forma anônima, sem cookies e sem identificar quem você é. Serve só para o responsável acompanhar o uso da plataforma; nada disso é exibido no site.</li>
<li><b>Google</b>: processa o login quando você escolhe "Continuar com Google" e fornece as fontes de texto (Google Fonts), o que envolve o envio do seu endereço IP.</li></ul>
<p>Cada serviço segue sua própria política de privacidade.</p>
<h2>5. Proteção das senhas</h2><p>As senhas nunca são guardadas em texto. No servidor, guardamos apenas um código criptográfico (hash scrypt com salt), e o login é bloqueado por alguns minutos após várias tentativas erradas. No aparelho fica outro código (SHA-256 com salt), usado só para entrar sem internet. Use uma senha de pelo menos 6 caracteres que você não usa em outros serviços.</p><h2>6. O que não coletamos</h2><p>O EnfBase <b>não solicita dados de pacientes</b> nem informações clínicas identificáveis. Não insira esse tipo de informação em nenhum campo da plataforma.</p>
<h2>7. Seus direitos</h2><p>Você pode acessar, corrigir e excluir seus dados a qualquer momento:</p><ul>
<li><b>Corrigir:</b> Perfil → Seus dados.</li>
<li><b>Excluir:</b> Perfil → Excluir minha conta. Isso apaga na hora a conta, os favoritos e o desempenho deste aparelho e da nuvem.</li>
<li>Você também pode apagar os dados do site nas configurações do navegador.</li></ul>
<h2>8. Alterações</h2><p>Esta política pode ser atualizada. A data no topo indica a versão em vigor.</p>
<h2>9. Contato</h2><p>Dúvidas sobre privacidade podem ser enviadas ao responsável pela plataforma, Thiago Moreira Chaves.</p>`],
termos:['Termos de uso',()=>`<h1>Termos de uso</h1><p class="upd">Atualizados em 30 de novembro de 2026.</p>
<h2>1. Finalidade</h2><p>O EnfBase é uma plataforma de finalidade educacional e informativa, voltada ao aprendizado em Enfermagem.</p>
<h2>2. Limites do conteúdo</h2><p>O conteúdo não substitui a formação profissional, o julgamento clínico, a avaliação individual do paciente, a prescrição, os protocolos institucionais ou as orientações dos órgãos competentes. Não use as informações como orientação isolada para procedimentos, preparo ou administração de medicamentos ou decisões na assistência ao paciente.</p>
<h2>3. Qualidade do conteúdo</h2><p>O conteúdo é elaborado com base em referências usuais da prática clínica e pode conter erros ou ficar desatualizado. O EnfBase se compromete a revisar e corrigir o conteúdo quando forem identificados erros. Se encontrar algum, comunique o responsável.</p>
<h2>4. Cadastro</h2><p>O cadastro é obrigatório para usar a plataforma. A conta é pessoal; informe dados verdadeiros e mantenha sua senha em sigilo.</p>
<h2>5. Uso não permitido</h2><ul><li>Inserir dados de pacientes ou de terceiros.</li><li>Copiar o conteúdo para venda ou uso comercial.</li><li>Usar a plataforma para fins ilícitos.</li></ul>
<h2>6. Autoria e fontes</h2><p>Conteúdo criado por Thiago Moreira Chaves, Estudante de Enfermagem.</p>
<h2>7. Disponibilidade</h2><p>O EnfBase é gratuito e pode passar por mudanças ou ficar temporariamente fora do ar.</p>
<h2>8. Encerramento da conta</h2><p>Você pode excluir sua conta a qualquer momento em Perfil → Excluir minha conta.</p>
<h2>9. Seus direitos</h2><p>Aceitar estes termos não significa abrir mão de nenhum direito garantido por lei, incluindo os previstos na Lei Geral de Proteção de Dados e no Código de Defesa do Consumidor, quando aplicáveis. Estes termos seguem a legislação brasileira.</p>`]
};
const SCREENS=['#v-welcome','#v-exit','#v-auth','#app'];
let docReturn=null,docScroll=0;
function showScreen(id){SCREENS.concat('#v-doc').forEach(s=>$(s).hidden=s!==id);$('#auth-bg').hidden=id==='#app'||id==='#v-doc';window.scrollTo(0,0)}
function showWelcome(){showScreen('#v-welcome')}
function openDoc(k){const d=DOCS[k];if(!d)return;docReturn=SCREENS.find(s=>!$(s).hidden)||'#v-welcome';docScroll=window.scrollY;
  $('#doc-t').textContent=d[0];$('#doc-body').innerHTML=d[1]();showScreen('#v-doc')}
$('#doc-back').onclick=()=>{showScreen(docReturn||'#v-welcome');window.scrollTo(0,docScroll)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-doc]');if(b){e.preventDefault();openDoc(b.dataset.doc)}});
$('#w-ok').onclick=()=>{LS.set(AVK,{v:AVISO_V,em:new Date().toISOString()});proceed()};
$('#w-exit').onclick=()=>showScreen('#v-exit');
$('#x-back').onclick=()=>showWelcome();
// excluir conta
async function deleteAccount(){
  if(isCloud()){const ok=await freshToken();if(!ok){toast(isGoogle()?'Não foi possível confirmar sua conta Google. Saia, entre de novo com o Google e tente excluir.':'Sua sessão expirou. Saia, entre de novo e tente excluir.');resetDel();return}
    try{await api('DELETE')}catch(e){toast('Não foi possível apagar os dados da nuvem agora. Tente de novo.');resetDel();return}LS.del(SYNC+USER)}
  delUTok(USER);const all=accounts();delete all[USER];LS.set(AK,all);LS.del(dataKey(USER));if(LS.get(LK,'')===USER)LS.del(LK);LS.del(SK);SS.del(SK);
  try{window.google&&google.accounts.id.disableAutoSelect()}catch(e){}USER=null;S=null;resetDel();showAuth();toast('Conta excluída.')}
function resetDel(){$('#del-box').innerHTML='<button class="btn danger full" id="del-ask">Excluir minha conta</button>';$('#del-ask').onclick=askDel}
function askDel(){$('#del-box').innerHTML='<p style="margin:0 0 10px;font-weight:600">Tem certeza? Sua conta, seus favoritos e seu desempenho serão apagados deste aparelho e da nuvem.</p><div class="actions" style="margin-top:0"><button class="btn danger wide" id="del-yes">Excluir</button><button class="btn ghost wide" id="del-no">Cancelar</button></div>';
  $('#del-yes').onclick=deleteAccount;$('#del-no').onclick=resetDel}
resetDel();

/* ---------- início ---------- */
function proceed(){
  const u=LS.get(SK,null)||SS.get(SK);
  if(u&&(u===GUEST||accounts()[u])){startSession(u,LS.get(SK,null)===u);if(isCloud()&&tokenValid())pullAndMerge()}else showAuth();
}
(function boot(){
  $('#welcome-body').innerHTML=WELCOME_HTML;
  if(avisoOk())proceed();else showWelcome();
})();
