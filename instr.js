/* Aba Instrumentos do EnfBase. Desenhos em SVG feitos para o EnfBase (ilustrativos, fora de escala). */
const IK='#5b6b7a',IL='#eef3f7',IM='#c9d4dd',NEED='#9aa7b2';
const svgW=(vb,inner,lbl)=>`<svg viewBox="${vb}" role="img" aria-label="${lbl||''}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${IK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const ISVG={
jelco:(c='#2f6fd6')=>svgW('0 0 170 50',`<path d="M6 25 L72 25" stroke="${NEED}" stroke-width="2"/><path d="M4 25 l8-3 v6z" fill="${NEED}" stroke="${NEED}"/><rect x="22" y="21.5" width="58" height="7" rx="3" fill="${IL}" stroke="${IM}"/><path d="M80 17h18l4 4v8l-4 4H80z" fill="${c}" stroke="${IK}"/><rect x="102" y="19" width="34" height="12" rx="2" fill="#f7fafc"/><rect x="106" y="22" width="12" height="6" rx="1" fill="#e0525a" stroke="none" opacity=".75"/><rect x="136" y="21" width="22" height="8" rx="2" fill="${c}" opacity=".85"/><path d="M158 23v4"/>`,'Cateter sobre agulha'),
agulha:(c='#2b2b2b',len=70)=>svgW('0 0 170 40',`<path d="M${110-len} 20 L110 20" stroke="${NEED}" stroke-width="2.2"/><path d="M${108-len} 20 l9-3 v6z" fill="${NEED}" stroke="${NEED}"/><path d="M110 12h26l8 4v8l-8 4h-26z" fill="${c}"/><path d="M144 16h14v8h-14" fill="${c}" opacity=".7"/>`,'Agulha hipodérmica'),
seringa:()=>svgW('0 0 170 50',`<path d="M8 25h14" stroke="${NEED}" stroke-width="2"/><rect x="22" y="20" width="10" height="10" rx="2" fill="${IL}"/><rect x="32" y="13" width="92" height="24" rx="3" fill="#f7fafc"/>${[44,56,68,80,92,104].map(x=>`<path d="M${x} 13v6"/>`).join('')}<rect x="98" y="15" width="6" height="20" fill="#4a5560" stroke="none"/><path d="M104 25h40"/><rect x="124" y="9" width="5" height="32" rx="1" fill="${IL}"/><rect x="144" y="14" width="8" height="22" rx="2" fill="${IL}"/>`,'Seringa'),
insulina:()=>svgW('0 0 170 50',`<path d="M10 25h18" stroke="${NEED}" stroke-width="1.6"/><rect x="28" y="16" width="92" height="18" rx="3" fill="#f7fafc"/>${[40,52,64,76,88,100].map(x=>`<path d="M${x} 16v5"/>`).join('')}<rect x="94" y="18" width="5" height="14" fill="#4a5560" stroke="none"/><path d="M99 25h40"/><rect x="120" y="10" width="5" height="30" rx="1" fill="#f28c28" stroke="#c46a12"/><rect x="139" y="15" width="8" height="20" rx="2" fill="${IL}"/>`,'Seringa de insulina'),
escalpe:(c='#2e8b57')=>svgW('0 0 170 60',`<path d="M8 22h32" stroke="${NEED}" stroke-width="2"/><path d="M40 16h14v12H40z" fill="${c}"/><path d="M44 16l-8-12 22 0-4 12M44 28l-8 12 22 0-4-12" fill="${c}" opacity=".85"/><path d="M54 22c30 0 40 26 70 26h20" stroke="${IM}" stroke-width="4"/><path d="M54 22c30 0 40 26 70 26h20"/><rect x="144" y="42" width="18" height="12" rx="2" fill="${IL}"/>`,'Escalpe'),
torneira:(off='down')=>{const rot={down:0,left:90,up:180,right:270}[off];const X={down:[70,98],left:[14,46],right:[126,46]}[off];return svgW('0 0 140 112',`<path d="M14 46h112M70 46v50" stroke="${IM}" stroke-width="12"/><path d="M14 40h112M14 52h50M76 52h50M64 52v44M76 52v44"/><circle cx="70" cy="46" r="13" fill="#2f6fd6"/><g transform="rotate(${rot} 70 46)"><path d="M64 48 L70 80 L76 48z" fill="#2f6fd6" stroke="#1f4f9e"/></g><path d="M${X[0]-6} ${X[1]-6}l12 12M${X[0]+6} ${X[1]-6}l-12 12" stroke="#d63b3b" stroke-width="3"/><g font-size="9" fill="${IK}" stroke="none" font-family="sans-serif" font-weight="700"><text x="4" y="30">SORO</text><text x="136" y="30" text-anchor="end">PACIENTE</text><text x="84" y="108">LATERAL</text></g>`,'Torneirinha de 3 vias')},
polifix:()=>svgW('0 0 170 80',`<rect x="4" y="34" width="16" height="12" rx="2" fill="${IL}"/><path d="M20 40h40" stroke="${IM}" stroke-width="5"/><path d="M20 40h40"/><path d="M60 40c20 0 25-22 45-22h35M60 40c20 0 25 22 45 22h35" stroke="${IM}" stroke-width="5"/><path d="M60 40c20 0 25-22 45-22h35M60 40c20 0 25 22 45 22h35"/><rect x="104" y="12" width="14" height="12" rx="2" fill="#f2c14e"/><rect x="104" y="56" width="14" height="12" rx="2" fill="#f2c14e"/><rect x="140" y="12" width="20" height="12" rx="3" fill="#e0525a"/><rect x="140" y="56" width="20" height="12" rx="3" fill="#2f6fd6"/>`,'Extensor de duas vias'),
equipo:()=>svgW('0 0 170 90',`<path d="M22 6v14" stroke="${NEED}" stroke-width="3"/><rect x="12" y="20" width="20" height="34" rx="6" fill="#f7fafc"/><path d="M13 42h18" stroke="#7fb3e6"/><path d="M14 44q8 8 16 0v8H14z" fill="#cfe3f6" stroke="none"/><circle cx="22" cy="30" r="2" fill="#7fb3e6" stroke="none"/><path d="M22 54v12c0 14 20 16 40 16h60" stroke="${IM}" stroke-width="4"/><path d="M22 54v12c0 14 20 16 40 16h60"/><rect x="60" y="72" width="22" height="16" rx="3" fill="#f2c14e"/><circle cx="71" cy="80" r="4" fill="#fff"/><rect x="140" y="76" width="20" height="10" rx="2" fill="${IL}"/><path d="M122 82h18"/>`,'Equipo'),
garrote:()=>svgW('0 0 170 50',`<path d="M8 25c30-14 124-14 154 0" stroke="#e8a33d" stroke-width="10"/><rect x="70" y="14" width="30" height="22" rx="4" fill="#4a5560" stroke="${IK}"/><circle cx="85" cy="25" r="4" fill="#fff"/>`,'Garrote'),
guedel:()=>svgW('0 0 120 90',`<path d="M20 20h30v10H20z" fill="#2f6fd6"/><path d="M28 30v10c0 30 20 42 50 42 16 0 26-8 30-20" stroke="${IM}" stroke-width="14"/><path d="M28 30v10c0 30 20 42 50 42 16 0 26-8 30-20"/>`,'Cânula de Guedel'),
cateterO2:()=>svgW('0 0 170 70',`<path d="M10 60c20-10 30-40 60-40h30c30 0 40 30 60 40" stroke="#9fd0b2" stroke-width="4"/><path d="M10 60c20-10 30-40 60-40h30c30 0 40 30 60 40"/><path d="M76 20v-10M94 20v-10" stroke="#9fd0b2" stroke-width="5"/>`,'Cateter nasal de oxigênio'),
venturi:()=>svgW('0 0 170 90',`<path d="M40 14c-24 4-30 50-10 64h50c20-14 14-60-10-64z" fill="#eaf4ef" stroke="#7bb894"/><path d="M50 78v6h20v-6"/><rect x="48" y="84" width="24" height="5" fill="#7bb894" stroke="none"/><path d="M60 89v-2"/><rect x="100" y="58" width="22" height="26" rx="4" fill="#f2c14e"/><path d="M72 84h28" stroke="${IM}" stroke-width="5"/><path d="M122 71h40" stroke="#9fd0b2" stroke-width="4"/>`,'Máscara de Venturi'),
ambu:()=>svgW('0 0 170 80',`<path d="M8 30c0-12 18-18 26-10l6 10-6 10c-8 8-26 2-26-10z" fill="#eaf4ef" stroke="#7bb894"/><path d="M40 26h14v8H40z" fill="${IM}"/><ellipse cx="92" cy="30" rx="38" ry="22" fill="#f4dfc9" stroke="#c9915a"/><path d="M130 30h10" stroke="${IM}" stroke-width="6"/><ellipse cx="152" cy="56" rx="14" ry="20" fill="#e8f2fb" stroke="#7fb3e6"/><path d="M140 34v8"/>`,'Bolsa-válvula-máscara (Ambu)'),
sonda:(c='#f2c14e')=>svgW('0 0 170 40',`<path d="M10 20h130" stroke="${IM}" stroke-width="6"/><path d="M10 20h130"/><path d="M8 20a3 3 0 0 1 3-3"/><ellipse cx="22" cy="17" rx="3" ry="1.5" fill="${IK}" stroke="none"/><ellipse cx="34" cy="23" rx="3" ry="1.5" fill="${IK}" stroke="none"/>${[60,72,84].map(x=>`<path d="M${x} 16v8" stroke="#2b2b2b"/>`).join('')}<path d="M140 12h22v16h-22z" fill="${c}"/>`,'Sonda'),
foley:()=>svgW('0 0 170 60',`<ellipse cx="20" cy="26" rx="10" ry="9" fill="#cfe3f6" stroke="#7fb3e6"/><path d="M8 26h120" stroke="${IM}" stroke-width="6"/><path d="M8 26h120"/><path d="M128 26l20-12M128 26l20 12" stroke="${IM}" stroke-width="5"/><path d="M128 26l20-12M128 26l20 12"/><rect x="148" y="6" width="16" height="12" rx="2" fill="#f2c14e"/><rect x="148" y="34" width="16" height="12" rx="2" fill="#7fb3e6"/>`,'Sonda vesical de demora'),
tot:()=>svgW('0 0 170 70',`<path d="M10 14h20" stroke="${IM}" stroke-width="10"/><rect x="2" y="9" width="12" height="10" rx="2" fill="#2b2b2b"/><path d="M30 14h60c40 0 60 20 66 44" stroke="${IM}" stroke-width="8"/><path d="M30 14h60c40 0 60 20 66 44"/><ellipse cx="148" cy="44" rx="10" ry="7" fill="#cfe3f6" stroke="#7fb3e6"/><path d="M60 14c0 20-20 30-30 40" /><circle cx="28" cy="56" r="5" fill="#cfe3f6"/>`,'Tubo orotraqueal'),
laringo:()=>svgW('0 0 140 90',`<rect x="14" y="8" width="20" height="74" rx="8" fill="#c9d4dd"/>${[20,30,40,50,60,70].map(y=>`<path d="M16 ${y}h16"/>`).join('')}<path d="M34 12h40c30 0 50 12 60 30" stroke="${IK}" stroke-width="6"/><path d="M34 12h40c30 0 50 12 60 30" stroke="#dfe6ec" stroke-width="3"/><circle cx="96" cy="17" r="3" fill="#ffe27a"/>`,'Laringoscópio'),
esteto:()=>svgW('0 0 150 100',`<path d="M30 8v26c0 22 40 22 40 0V8" stroke="#2b2b2b" stroke-width="3"/><circle cx="30" cy="6" r="3" fill="#2b2b2b"/><circle cx="70" cy="6" r="3" fill="#2b2b2b"/><path d="M50 52c0 20 10 30 40 30h10" stroke="#2b2b2b" stroke-width="3"/><circle cx="114" cy="82" r="14" fill="#c9d4dd"/><circle cx="114" cy="82" r="9" fill="#eef3f7"/>`,'Estetoscópio'),
esfigmo:()=>svgW('0 0 170 90',`<rect x="8" y="20" width="80" height="34" rx="6" fill="#4f6d8f" stroke="#2c3e50"/><path d="M88 37c20 0 20 30 40 30" stroke="#2b2b2b" stroke-width="2"/><circle cx="140" cy="24" r="20" fill="#fff"/><path d="M140 24l10-8" stroke="#e0525a" stroke-width="2"/>${[0,1,2,3,4,5,6,7].map(i=>{const a=Math.PI*(0.8+i*0.2);return `<path d="M${140+16*Math.cos(a)} ${24+16*Math.sin(a)}L${140+19*Math.cos(a)} ${24+19*Math.sin(a)}"/>`}).join('')}<ellipse cx="136" cy="74" rx="12" ry="14" fill="#2b2b2b"/>`,'Esfigmomanômetro'),
oximetro:()=>svgW('0 0 150 80',`<path d="M20 20h90c12 0 20 8 20 20s-8 20-20 20H20z" fill="#e8eef3"/><rect x="34" y="28" width="56" height="24" rx="3" fill="#1d2b36"/><text x="62" y="45" font-size="13" fill="#5be08a" stroke="none" text-anchor="middle" font-family="monospace" font-weight="700">98%</text><path d="M118 32c4 4 4 12 0 16" stroke="#e0525a"/>`,'Oxímetro de pulso'),
termometro:()=>svgW('0 0 170 40',`<path d="M10 20h20" stroke="${NEED}" stroke-width="5"/><rect x="28" y="10" width="120" height="20" rx="10" fill="#eef3f7"/><rect x="60" y="14" width="44" height="12" rx="2" fill="#1d2b36"/><text x="82" y="24" font-size="9" fill="#9ee6ff" stroke="none" text-anchor="middle" font-family="monospace">36,5</text><circle cx="126" cy="20" r="4" fill="#2f6fd6"/>`,'Termômetro digital'),
glicosimetro:()=>svgW('0 0 140 90',`<rect x="30" y="10" width="60" height="76" rx="12" fill="#e8eef3"/><rect x="38" y="20" width="44" height="26" rx="3" fill="#1d2b36"/><text x="60" y="38" font-size="11" fill="#9ee6ff" stroke="none" text-anchor="middle" font-family="monospace">98</text><circle cx="60" cy="64" r="7" fill="#2f6fd6"/><rect x="52" y="-2" width="16" height="14" fill="#f2c14e"/>`,'Glicosímetro'),
coletor:()=>svgW('0 0 140 90',`<path d="M24 22h92l-8 64H32z" fill="#f2c14e" stroke="#b8891a"/><path d="M20 14h100v10H20z" fill="#e0a92c"/><path d="M28 46h84" stroke="#b8891a" stroke-dasharray="4 3"/><text x="70" y="70" font-size="9" fill="#5a4310" stroke="none" text-anchor="middle" font-family="sans-serif" font-weight="700">PERFUROCORTANTE</text>`,'Coletor de perfurocortante'),
pinca:(dentes)=>svgW('0 0 170 40',`<path d="M8 18l150-8M8 22l150 8" stroke="#8796a3" stroke-width="3"/>${[60,70,80,90,100].map(x=>`<path d="M${x} 14v12" stroke="#c9d4dd"/>`).join('')}${dentes?'<path d="M6 17l4 3-4 3" stroke="#2b2b2b"/>':'<path d="M6 19h4M6 21h4" stroke="#2b2b2b"/>'}<path d="M156 10l4 10-4 10"/>`,'Pinça'),
kelly:(curva)=>svgW('0 0 170 70',`<path d="M8 ${curva?28:35}c${curva?'10-6 20-6':'0 0 0 0'} 30 0L100 35M8 ${curva?32:35}c${curva?'10-2 20-2':'0 0 0 0'} 30 3L100 35" stroke="#8796a3" stroke-width="3"/>${[12,18,24,30].map(x=>`<path d="M${x} 30v6" stroke="#c9d4dd"/>`).join('')}<path d="M100 35l30-14M100 35l30 14" stroke="#8796a3" stroke-width="3"/><circle cx="140" cy="17" r="10" stroke="#8796a3" stroke-width="3"/><circle cx="140" cy="53" r="10" stroke="#8796a3" stroke-width="3"/><path d="M118 26l4 3M118 44l4-3" stroke="#5b6b7a"/>`,'Pinça hemostática'),
tesoura:()=>svgW('0 0 170 70',`<path d="M8 33l92 2M8 37l92-2" stroke="#8796a3" stroke-width="3"/><path d="M8 33c2-3 6-3 8 0" stroke="#8796a3"/><circle cx="100" cy="35" r="2.5" fill="#5b6b7a"/><path d="M100 35l30-14M100 35l30 14" stroke="#8796a3" stroke-width="3"/><circle cx="140" cy="17" r="10" stroke="#8796a3" stroke-width="3"/><circle cx="140" cy="53" r="10" stroke="#8796a3" stroke-width="3"/>`,'Tesoura cirúrgica'),
portaagulha:()=>svgW('0 0 170 70',`<path d="M8 33h40l52 2M8 37h40l52-2" stroke="#8796a3" stroke-width="4"/><path d="M8 33h14v4H8z" fill="#c9a24a" stroke="none"/><path d="M100 35l30-14M100 35l30 14" stroke="#c9a24a" stroke-width="3"/><circle cx="140" cy="17" r="10" stroke="#c9a24a" stroke-width="3"/><circle cx="140" cy="53" r="10" stroke="#c9a24a" stroke-width="3"/><path d="M118 26l4 3M118 44l4-3"/>`,'Porta-agulha'),
bisturi:()=>svgW('0 0 170 40',`<path d="M6 22c10-14 30-14 40-4l4 4H6z" fill="#dfe6ec" stroke="#8796a3"/><path d="M50 18h110v8H50z" fill="#c9d4dd" stroke="#8796a3"/>${[70,80,90].map(x=>`<path d="M${x} 19v6" stroke="#8796a3"/>`).join('')}`,'Bisturi'),
farabeuf:()=>svgW('0 0 170 60',`<path d="M10 10v20h140v20" stroke="#8796a3" stroke-width="5"/><path d="M10 10h10M150 50h-10" stroke="#8796a3" stroke-width="5"/>`,'Afastador de Farabeuf'),
picc:()=>svgW('0 0 170 60',`<path d="M8 30h110" stroke="#c9b6ea" stroke-width="5"/><path d="M8 30h110"/>${[30,50,70,90].map(x=>`<path d="M${x} 26v8"/>`).join('')}<path d="M118 30l10-6h12M118 30l10 6h12" stroke="#7a5bc4" stroke-width="3"/><rect x="140" y="18" width="12" height="10" rx="2" fill="#7a5bc4"/><rect x="140" y="32" width="12" height="10" rx="2" fill="#e0525a"/><path d="M112 22l6 8-6 8" fill="#7a5bc4" stroke="#7a5bc4"/>`,'Cateter central'),
};

/* posições da torneirinha, para a seção "como usar" */
const TORN_POS=[
 ['down','Alavanca (OFF) virada para a via de baixo (lateral)','A via lateral fica fechada. O soro passa reto, do equipo para o paciente.'],
 ['right','Alavanca (OFF) virada para o lado do paciente','O paciente fica fechado. A via lateral comunica com o equipo (ex.: para preencher a seringa ou purgar).'],
 ['left','Alavanca (OFF) virada para o lado do equipo/soro','O soro fica fechado. A via lateral vai direto para o paciente: é a posição para injetar uma medicação em bolus pela lateral.']
];

const INSTR=[
{id:'jelco',cat:'pun',n:'Cateter sobre agulha (jelco, abocath)',img:()=>ISVG.jelco('#e95f9b'),
 u:'Punção venosa periférica para infusão de soluções, medicamentos e sangue. A agulha serve só para puncionar e é retirada; fica na veia apenas o cateter flexível.',
 tab:{h:['Cor','Calibre','Fluxo aproximado*','Indicação principal'],r:[
  [['#f28c28'],'14 G','≈ 270–330 mL/min','Reposição rápida de grandes volumes, trauma grave, cirurgias de grande porte'],
  [['#8a8f96'],'16 G','≈ 200–230 mL/min','Trauma, hemorragia, transfusão rápida, cirurgias'],
  [['#2e8b57'],'18 G','≈ 90–105 mL/min','Transfusão de sangue, contrastes, cirurgias, reposição de volume em adultos'],
  [['#e95f9b'],'20 G','≈ 55–65 mL/min','Uso geral em adultos: soros, medicamentos e transfusão'],
  [['#2f6fd6'],'22 G','≈ 33–40 mL/min','Adultos com veias finas, idosos, crianças; infusões de rotina'],
  [['#e9c400'],'24 G','≈ 18–24 mL/min','Recém-nascidos, crianças pequenas e idosos com veias frágeis'],
  [['#8e44ad'],'26 G','≈ 13–15 mL/min','Recém-nascidos e prematuros']]},
 nota:'*O fluxo varia conforme o fabricante e o comprimento do cateter; o valor exato vem na embalagem. Quanto MAIOR o número (G), MAIS FINO o cateter. As cores seguem a norma internacional ISO 10555-5.',
 ls:['Escolher o menor calibre que atenda à terapia, para preservar a veia.','Higienizar as mãos, garrotear 5 a 10 cm acima do local e fazer antissepsia (ex.: clorexidina alcoólica), sem tocar depois.','Puncionar com o bisel para cima, em ângulo de 15° a 30°; ao ver o refluxo de sangue na câmara, abaixar o ângulo e avançar o cateter, recuando a agulha.','Soltar o garrote, retirar a agulha e descartá-la imediatamente no coletor de perfurocortante, sem reencapar.','Conectar o extensor salinizado, testar com SF 0,9%, fixar com cobertura estéril transparente e identificar (data, hora, calibre, responsável).'],
 cu:['Evitar puncionar em articulações, membro com fístula arteriovenosa, lado de mastectomia com esvaziamento axilar e membro com lesão.','Segundo a ANVISA, não trocar rotineiramente antes de 96 h; retirar se houver sinais de flebite, infiltração ou se não for mais necessário.','Avaliar o local a cada turno: dor, vermelhidão, calor, edema, endurecimento.']},

{id:'agulha',cat:'agu',n:'Agulhas hipodérmicas',img:()=>ISVG.agulha('#2b2b2b',75),
 u:'Aspirar e diluir medicamentos e aplicar injeções IM, SC, ID e EV. No Brasil o tamanho é escrito como comprimento × calibre: 30x7 = 30 mm de comprimento e 0,7 mm de diâmetro.',
 tab:{h:['Cor','Tamanho (mm)','Calibre','Uso mais comum'],r:[
  [['#e95f9b'],'40x12','18 G','Aspirar e diluir medicamentos (agulha de aspiração). Não se usa para injetar.'],
  [['#2e8b57'],'25x8 e 30x8','21 G','IM em adultos, principalmente soluções oleosas ou suspensões (mais viscosas); coleta de sangue'],
  [['#2b2b2b'],'25x7 e 30x7','22 G','IM em adultos com soluções aquosas; EV'],
  [['#2f6fd6'],'25x6 e 20x6','23 G','IM em crianças e adultos magros'],
  [['#8e44ad'],'20x5,5','24 G','IM em lactentes e crianças pequenas'],
  [['#8b5a2b'],'13x4,5','26 G','Subcutânea (SC) e intradérmica (ID)'],
  [['#8a8f96'],'13x3,8','27 G','Intradérmica (PPD, BCG) e SC'],
  [['#e9c400'],'4 a 8 mm (30–32 G)','30–32 G','Insulina (agulhas de caneta e de seringa de insulina)']]},
 nota:'Quanto maior o número em G, mais fina a agulha. As cores seguem a norma ISO 6009 e podem variar um pouco entre fabricantes: confira sempre a embalagem.',
 ls:['Escolher o comprimento pela via e pela espessura do tecido (músculo ou subcutâneo) e o calibre pela viscosidade do medicamento.','Aspirar o medicamento com 40x12 e trocar pela agulha de aplicação.','Nunca reencapar com as duas mãos; descartar no coletor de perfurocortante (NR-32).'],
 cu:['Em pessoas obesas pode ser necessária agulha mais longa (ex.: 40x7 ou 40x8) para alcançar o músculo.','Em pessoas muito magras, usar agulha mais curta para não atingir o osso.']},

{id:'im',cat:'agu',n:'Injeção intramuscular (IM): agulhas, locais e volumes',img:()=>ISVG.agulha('#2e8b57',70),
 u:'Guia rápido para escolher a agulha e o local da injeção IM.',
 tab:{h:['Situação','Agulha mais usada','Ângulo'],r:[
  ['Adulto, peso normal, solução aquosa','25x7 ou 30x7','90°'],
  ['Adulto, solução oleosa ou suspensão (ex.: penicilina benzatina)','25x8 ou 30x8 (ou mais calibrosa conforme bula)','90°'],
  ['Adulto magro','25x7 ou 25x6','90°'],
  ['Adulto obeso','40x7 ou 40x8','90°'],
  ['Criança','20x5,5 a 25x7, conforme a massa muscular','90°'],
  ['Lactente (vasto lateral)','20x5,5 ou 25x6','90°']]},
 tab2:{h:['Local','Volume máximo usual (adulto)','Observação'],r:[
  ['Ventroglúteo','Até 4–5 mL','Local preferido: longe de grandes nervos e vasos'],
  ['Vasto lateral da coxa','Até 4 mL','Local preferido em menores de 2 anos (volumes menores)'],
  ['Deltoide','Até 2 mL','Músculo pequeno: vacinas e volumes pequenos'],
  ['Dorsoglúteo','Até 4–5 mL','Evitar em menores de 2 anos; risco de lesão do nervo ciático']]},
 nota:'Os volumes variam entre referências e conforme a idade e a massa muscular. Siga o protocolo da instituição.',
 ls:['Técnica em Z: tracionar a pele para o lado antes de introduzir a agulha e soltar após retirá-la (reduz o refluxo do medicamento).','Introduzir a agulha em ângulo de 90°, injetar devagar (cerca de 1 mL a cada 10 s) e retirar.','Não massagear depois, salvo orientação específica.']},

{id:'sc',cat:'agu',n:'Injeção subcutânea (SC) e intradérmica (ID)',img:()=>ISVG.agulha('#8b5a2b',30),
 u:'Agulhas curtas e finas para aplicar no tecido abaixo da pele (SC) ou dentro da pele (ID).',
 tab:{h:['Via','Agulha','Ângulo','Volume','Locais'],r:[
  ['SC','13x4,5 ou 13x3,8; insulina: 4 a 8 mm','90° (45° se pessoa muito magra com agulha de 13 mm)','Até 1 mL (algumas referências até 1,5–2 mL)','Abdome (afastado 3 a 5 cm do umbigo), face posterior do braço, coxa anterolateral, região superior do glúteo'],
  ['ID','13x3,8 ou 13x4,5','10° a 15°, bisel para cima','Até 0,5 mL (BCG: 0,1 mL)','Face anterior do antebraço; BCG na inserção inferior do deltoide direito']]},
 ls:['SC: fazer prega cutânea quando indicado e aplicar; com agulha de insulina de 4 mm, em geral não precisa de prega.','Fazer rodízio dos locais de aplicação (principalmente insulina e heparina).','ID: introduzir só o bisel, logo abaixo da pele; deve formar uma pápula (bolinha). Não massagear.'],
 cu:['Heparina e enoxaparina SC: não aspirar e não massagear (risco de hematoma).','Não aplicar em áreas com lipodistrofia, cicatriz ou lesão.']},

{id:'seringa',cat:'agu',n:'Seringas',img:()=>ISVG.seringa(),
 u:'Aspirar, medir e administrar medicamentos. Escolha a seringa cujo volume seja próximo da dose, para medir com precisão.',
 tab:{h:['Tamanho','Uso mais comum'],r:[
  ['1 mL (tuberculina)','Doses pequenas e precisas (escala de 0,01 mL): vacinas, PPD, doses pediátricas'],
  ['Insulina (30, 50 e 100 UI)','Somente insulina U-100; escala em unidades (UI), geralmente com agulha fixa'],
  ['3 e 5 mL','Medicamentos IM, SC e EV em pequenos volumes'],
  ['10 mL','Diluições, bolus EV, flush (lavagem) de cateteres'],
  ['20 mL','Diluições maiores e flush'],
  ['60 mL','Bomba de seringa (com bico luer lock), alimentação e água por sonda (bico cateter)']]},
 ls:['Luer lock (com rosca) é mais segura para bomba de seringa e conexões; luer slip (encaixe) é comum no dia a dia.','Para sonda enteral, prefira seringas próprias para uso enteral, que não encaixam no acesso venoso (evita erro de via).'],
 cu:['Para flush de cateteres, use seringas de 10 mL ou mais (as menores geram pressão alta e podem danificar o cateter).','Identificar seringas preparadas com nome, dose, via, horário e responsável.']},

{id:'insulina',cat:'agu',n:'Seringa de insulina',img:()=>ISVG.insulina(),
 u:'Administrar insulina U-100 (100 UI/mL) por via SC. A escala é em unidades, não em mL.',
 tab:{h:['Capacidade','Escala','Indicação'],r:[
  ['30 UI (0,3 mL)','Marcações de 1 em 1 UI (algumas de 0,5 UI)','Doses pequenas, crianças'],
  ['50 UI (0,5 mL)','Marcações de 1 em 1 UI','Doses até 50 UI'],
  ['100 UI (1 mL)','Marcações de 2 em 2 UI','Doses maiores']]},
 ls:['Na mistura de insulinas NPH e regular, aspirar primeiro a regular (transparente) e depois a NPH (leitosa).','Rolar suavemente a NPH entre as mãos (cerca de 20 vezes) antes de aspirar; não agitar.'],
 cu:['Nunca usar seringa de insulina para outro medicamento, nem seringa comum para insulina (risco grave de erro de dose).']},

{id:'escalpe',cat:'pun',n:'Escalpe (butterfly)',img:()=>ISVG.escalpe('#2e8b57'),
 u:'Agulha com asas e tubo extensor para coleta de sangue e administração de medicação em dose única ou infusões curtas.',
 tab:{h:['Cor','Calibre','Uso'],r:[
  [['#f3e6c4'],'19 G','Veias calibrosas; coletas e infusões rápidas em adultos'],
  [['#2e8b57'],'21 G','Coleta de sangue e medicação EV em adultos'],
  [['#2f6fd6'],'23 G','Adultos com veias finas e crianças'],
  [['#f28c28'],'25 G','Crianças e recém-nascidos'],
  [['#8a8f96'],'27 G','Recém-nascidos e veias muito finas']]},
 cu:['A agulha é metálica e rígida: não usar para infusões prolongadas nem para medicamentos vesicantes (risco de perfurar a veia e extravasar).','Descartar o escalpe inteiro no coletor de perfurocortante.']},

{id:'torneira',cat:'con',n:'Torneirinha (torneira de 3 vias)',img:()=>ISVG.torneira('down'),
 u:'Conector com três vias e uma alavanca que abre e fecha o caminho do líquido. Permite administrar medicamentos pela via lateral, coletar sangue de cateteres e ligar mais de uma infusão.',
 pos:true,
 ls:['Na maioria dos modelos, a alavanca (ou a palavra OFF) aponta para a via que está FECHADA; as outras duas ficam abertas entre si. Alguns modelos funcionam de outro jeito: confira o modelo usado no seu serviço.','Antes de conectar, purgar (preencher) a torneirinha com SF para não deixar ar.','Para injetar pela lateral: desinfetar a via com álcool 70% por fricção (5 a 15 s), conectar a seringa, virar a alavanca para o lado do soro (fechando o soro), injetar, lavar com SF e voltar a alavanca para a via lateral.','Manter as vias sem uso sempre tampadas com tampa estéril nova a cada abertura.'],
 cu:['Trocar junto com o equipo e o sistema de infusão (em geral a cada 96 h em infusão contínua, ou conforme a CCIH).','Cada conexão a mais aumenta o risco de infecção e de entrada de ar: usar só quando necessário.','Atenção a medicamentos incompatíveis passando juntos: consulte a Compatibilidade em Y no Guia.']},

{id:'polifix',cat:'con',n:'Polifix (extensor de 2 ou mais vias)',img:()=>ISVG.polifix(),
 u:'Extensor ligado ao cateter que divide o acesso em 2 vias (ou 4), cada uma com sua pinça (clamp). Permite infusões e medicações separadas no mesmo acesso, sem manipular o cateter.',
 ls:['Antes de conectar ao cateter, preencher todas as vias com SF 0,9% (retirar o ar) e manter as pinças fechadas nas vias sem uso.','Conectar ao cateter já com a punção feita e fixar o conjunto para não tracionar.','Para usar uma via: desinfetar o conector com álcool 70% por fricção, abrir a pinça dessa via, administrar, lavar com SF (flush) e fechar a pinça de novo.','Identificar as vias quando houver infusões contínuas (ex.: "via 1 – soro", "via 2 – antibiótico").'],
 cu:['Não administrar ao mesmo tempo medicamentos incompatíveis em vias que se juntam; lavar com SF entre um e outro.','Drogas vasoativas devem ficar em via exclusiva, sem bolus na mesma via.','Trocar junto com o sistema de infusão, conforme protocolo da CCIH.','"Polifix" é nome comercial; o nome genérico é extensor multivias.']},

{id:'equipo',cat:'pun',n:'Equipos',img:()=>ISVG.equipo(),
 u:'Tubo que leva a solução do frasco ou bolsa até o acesso do paciente, com câmara de gotejamento e pinça rolete para regular o fluxo.',
 tab:{h:['Tipo','Para que serve'],r:[
  ['Macrogotas','Infusões gerais em adultos: 1 mL = 20 gotas'],
  ['Microgotas','Pediatria e volumes pequenos e precisos: 1 mL = 60 microgotas'],
  ['Equipo de bomba','Específico para o modelo da bomba de infusão'],
  ['Fotossensível (âmbar)','Medicamentos que se degradam com luz (ex.: nitroprussiato de sódio)'],
  ['Para hemotransfusão','Com filtro (170 a 260 micrômetros) para sangue e hemocomponentes'],
  ['Com bureta','Câmara graduada para medir volumes exatos, muito usado em pediatria'],
  ['Com via lateral (Y)','Permite administrar medicamentos durante a infusão']]},
 ls:['Fechar a pinça rolete, conectar no frasco, apertar a câmara até encher cerca de metade e abrir a pinça para retirar todo o ar do tubo (purgar).','Gotejamento: macrogotas/min = volume (mL) ÷ (tempo em horas × 3); microgotas/min = volume ÷ tempo em horas. Use a aba Cálculos.'],
 cu:['Trocar a cada 96 h em infusão contínua e a cada 24 h em infusão intermitente, ou conforme a CCIH; hemocomponentes: um equipo por bolsa (ou conforme o protocolo).','Identificar o equipo com data de instalação.']},

{id:'garrote',cat:'pun',n:'Garrote',img:()=>ISVG.garrote(),
 u:'Faixa elástica que comprime a veia para que ela fique cheia e visível na hora da punção ou da coleta.',
 ls:['Colocar 5 a 10 cm acima do local da punção.','Não deixar por mais de 1 minuto (altera exames e causa desconforto).','Soltar o garrote assim que houver refluxo de sangue e antes de infundir qualquer solução.'],
 cu:['Usar garrote individual ou desinfetá-lo entre pacientes, conforme a CCIH.','Não garrotear membro com fístula arteriovenosa nem o lado de mastectomia com esvaziamento axilar.']},

{id:'central',cat:'pun',n:'Cateteres centrais (CVC e PICC)',img:()=>ISVG.picc(),
 u:'Cateteres cuja ponta fica em uma veia grande perto do coração. Usados para drogas vasoativas, nutrição parenteral, medicamentos irritantes e terapia longa.',
 tab:{h:['Tipo','Inserção','Observação'],r:[
  ['CVC (cateter venoso central de curta permanência)','Veia jugular, subclávia ou femoral, pelo médico','Mono, duplo ou triplo lúmen; uso em UTI e cirurgia'],
  ['PICC','Veia do braço até a veia cava, por enfermeiro habilitado ou médico','Pode ficar semanas ou meses'],
  ['Cateter de hemodiálise','Jugular ou femoral','Uso exclusivo para diálise, salvo protocolo'],
  ['Cateter totalmente implantado (port)','Por cirurgia, sob a pele','Acessado com agulha especial (tipo Huber)']]},
 cu:['Confirmar a posição da ponta (radiografia ou outro método) antes de usar.','Curativo com técnica estéril; desinfetar conectores a cada acesso; avaliar diariamente a necessidade do cateter (prevenção de infecção de corrente sanguínea).','Lavar com SF usando seringa de 10 mL ou maior, em técnica de turbilhonamento (empurra-pausa).']},

{id:'guedel',cat:'aer',n:'Cânula de Guedel (orofaríngea)',img:()=>ISVG.guedel(),
 u:'Impede que a língua caia e obstrua a garganta em pacientes inconscientes, facilitando a ventilação.',
 ls:['Medir da comissura labial (canto da boca) até o ângulo da mandíbula (ou até o lóbulo da orelha).','No adulto, introduzir com a ponta virada para o céu da boca e girar 180° ao chegar ao fundo; em crianças, introduzir já na posição final com ajuda de um abaixador de língua.'],
 cu:['Usar somente em paciente inconsciente, sem reflexo de vômito (se tiver reflexo, pode provocar vômito e aspiração).','Tamanho errado pode empurrar a língua e piorar a obstrução.']},

{id:'cateterO2',cat:'aer',n:'Cateter nasal de oxigênio (óculos nasal)',img:()=>ISVG.cateterO2(),
 u:'Oferece oxigênio em baixo fluxo pelas narinas.',
 tab:{h:['Fluxo','FiO2 aproximada'],r:[['1 L/min','≈ 24%'],['2 L/min','≈ 28%'],['3 L/min','≈ 32%'],['4 L/min','≈ 36%'],['5 L/min','≈ 40%'],['6 L/min','≈ 44%']]},
 nota:'Cada litro aumenta cerca de 4% a FiO2. Acima de 6 L/min não há ganho e resseca a mucosa.',
 cu:['Usar umidificador quando indicado pelo protocolo (em geral fluxos mais altos).','Proteger orelhas e narinas contra lesão por pressão do dispositivo.','Na DPOC, o alvo de saturação costuma ser 88% a 92%.']},

{id:'venturi',cat:'aer',n:'Máscara de Venturi',img:()=>ISVG.venturi(),
 u:'Oferece oxigênio com concentração (FiO2) precisa e fixa, de cerca de 24% a 50%, por meio de válvulas coloridas.',
 ls:['Escolher a válvula da FiO2 prescrita e ajustar o fluxômetro no fluxo escrito na própria válvula.','Ajustar a máscara ao rosto sem apertar demais.'],
 cu:['As cores das válvulas variam entre fabricantes: confie no que está escrito (% e L/min), não só na cor.','Muito usada na DPOC, quando é importante não oferecer oxigênio em excesso.'],
 tab:{h:['Outros dispositivos de oxigênio','Fluxo','FiO2 aproximada'],r:[['Máscara simples','5 a 10 L/min','≈ 35% a 55%'],['Máscara com reservatório (não reinalante)','10 a 15 L/min (reservatório sempre cheio)','≈ 60% a 90%']]}},

{id:'ambu',cat:'aer',n:'Bolsa-válvula-máscara (Ambu)',img:()=>ISVG.ambu(),
 u:'Ventilação manual de pacientes em parada respiratória, parada cardíaca ou durante a intubação.',
 ls:['Conectar ao oxigênio a 10–15 L/min com o reservatório.','Vedar a máscara no rosto com a técnica C-E (polegar e indicador em C sobre a máscara, demais dedos em E na mandíbula).','Na RCP sem via aérea avançada: 30 compressões para 2 ventilações. Com via aérea avançada: 1 ventilação a cada 6 segundos.','Apertar só o suficiente para o tórax subir, em cerca de 1 segundo.'],
 cu:['Ter tamanhos adulto, pediátrico e neonatal e máscaras de vários tamanhos.','Testar a bolsa e as válvulas no início do plantão.']},

{id:'tot',cat:'aer',n:'Tubo orotraqueal (TOT)',img:()=>ISVG.tot(),
 u:'Tubo colocado na traqueia para ventilação mecânica e proteção da via aérea.',
 tab:{h:['Paciente','Tamanho usual (diâmetro interno)','Fixação aproximada na comissura labial'],r:[['Mulher adulta','7,0 a 7,5 mm','≈ 21 cm'],['Homem adulto','7,5 a 8,0 mm','≈ 23 cm'],['Criança acima de 2 anos','(idade ÷ 4) + 4 sem balonete; (idade ÷ 4) + 3,5 com balonete','Conforme protocolo pediátrico']]},
 ls:['Preparar e testar o balonete (cuff) com seringa antes da intubação.','Após a intubação, confirmar a posição (capnografia, ausculta, expansão do tórax) e registrar o número na comissura labial.'],
 cu:['Manter a pressão do balonete entre 20 e 30 cmH2O, medida com cuffômetro.','Cabeceira elevada a 30–45° e higiene oral (prevenção de pneumonia associada à ventilação).']},

{id:'laringo',cat:'aer',n:'Laringoscópio',img:()=>ISVG.laringo(),
 u:'Instrumento com cabo e lâmina iluminada usado para ver a laringe durante a intubação.',
 tab:{h:['Lâmina','Uso'],r:[['Curva (Macintosh) nº 3 e 4','Adultos'],['Reta (Miller) nº 0 a 2','Recém-nascidos e crianças'],['Curva nº 1 e 2','Crianças maiores']]},
 cu:['Testar a luz antes de cada uso e no check-list do carrinho de emergência.','Limpar e desinfetar a lâmina conforme o protocolo após o uso.']},

{id:'sonda',cat:'son',n:'Sondas nasogástrica (SNG) e nasoenteral (SNE)',img:()=>ISVG.sonda('#f2c14e'),
 u:'SNG: drenagem do estômago, lavagem e, às vezes, alimentação. SNE: alimentação e medicamentos, com a ponta após o estômago.',
 tab:{h:['Sonda','Calibre usual (adulto)','Como medir'],r:[['SNG (Levine)','14 a 18 Fr (drenagem: calibres maiores)','Ponta do nariz → lóbulo da orelha → apêndice xifoide'],['SNE (Dobbhoff, com fio-guia)','10 a 12 Fr','Mesma medida + cerca de 15 a 20 cm, conforme protocolo']]},
 nota:'Fr (French) é a medida do diâmetro externo: 1 Fr = 1/3 mm. Quanto MAIOR o número, MAIS GROSSA a sonda (ao contrário dos jelcos).',
 cu:['Confirmar a posição antes de usar: para a SNE, a radiografia é o padrão.','Fixar sem pressionar a narina; lavar com 20 a 30 mL de água antes e depois de dietas e medicamentos.','Nunca reintroduzir o fio-guia com a sonda dentro do paciente.']},

{id:'svd',cat:'son',n:'Sonda vesical de demora (Foley) e de alívio',img:()=>ISVG.foley(),
 u:'Drenar a urina da bexiga. A de demora (Foley) tem balão e fica no paciente; a de alívio esvazia a bexiga e é retirada logo.',
 tab:{h:['Paciente','Calibre usual'],r:[['Homem adulto','14 a 16 Fr'],['Mulher adulta','12 a 14 Fr'],['Crianças','6 a 10 Fr, conforme a idade'],['Sonda de alívio (adulto)','10 a 12 Fr']]},
 ls:['Técnica estéril. Insuflar o balão com água destilada, no volume indicado na sonda (em geral 10 mL), só depois de ver a urina sair.','Fixar na coxa (mulher) ou na região suprapúbica/abdome (homem) e manter a bolsa coletora abaixo da bexiga, sem tocar o chão.'],
 cu:['Não insuflar o balão com SF (pode cristalizar).','Manter o sistema fechado; esvaziar a bolsa ao atingir 2/3.','Avaliar diariamente a necessidade e retirar o quanto antes (prevenção de infecção urinária).']},

{id:'aspiracao',cat:'son',n:'Sonda de aspiração',img:()=>ISVG.sonda('#2e8b57'),
 u:'Retirar secreções da boca, do nariz, da traqueia ou do tubo/traqueostomia.',
 tab:{h:['Situação','Calibre / pressão'],r:[['Escolha da sonda em paciente com tubo','Diâmetro até metade do tubo: TOT 7,5 → sonda 12 a 14 Fr'],['Pressão de aspiração em adulto','Em geral 80 a 120 mmHg (até 150, conforme protocolo)'],['Tempo de cada aspiração','Até 10 a 15 segundos']]},
 cu:['Pré-oxigenar quando indicado e monitorar a saturação.','Técnica asséptica; aspirar primeiro tubo/traqueia e depois boca e nariz (com a mesma sonda, nunca o contrário).']},

{id:'esteto',cat:'sv',n:'Estetoscópio',img:()=>ISVG.esteto(),
 u:'Auscultar sons do coração, dos pulmões, do intestino e aferir a pressão arterial.',
 ls:['Olivas voltadas para a frente, acompanhando o canal do ouvido.','Diafragma (parte maior e lisa): sons agudos, como respiração e bulhas normais. Campânula (parte menor): sons graves, como alguns sopros.'],
 cu:['Desinfetar com álcool 70% entre um paciente e outro.']},

{id:'esfigmo',cat:'sv',n:'Esfigmomanômetro',img:()=>ISVG.esfigmo(),
 u:'Aparelho para medir a pressão arterial, com manguito e manômetro (aneroide ou digital).',
 ls:['Escolher o manguito pelo braço: a bolsa interna deve ter largura de cerca de 40% e comprimento de 80% da circunferência do braço.','Paciente sentado e em repouso, braço apoiado na altura do coração, sem roupa apertando.','Manguito 2 a 3 cm acima da dobra do cotovelo; estimar a sistólica pelo pulso radial, inflar 20 a 30 mmHg acima e desinflar devagar (2 a 3 mmHg por segundo).'],
 cu:['Manguito pequeno demais dá valores falsamente altos; grande demais, falsamente baixos.','Aparelhos aneroides precisam de calibração periódica.']},

{id:'oximetro',cat:'sv',n:'Oxímetro de pulso',img:()=>ISVG.oximetro(),
 u:'Mede a saturação de oxigênio (SpO2) e a frequência de pulso pela luz que atravessa o dedo.',
 cu:['Valor normal em geral 95% a 100%; na DPOC o alvo costuma ser 88% a 92%.','Esmalte escuro, mãos frias, má perfusão e movimento alteram a leitura.','Trocar o local do sensor com frequência em uso contínuo (risco de lesão).']},

{id:'termometro',cat:'sv',n:'Termômetro clínico digital',img:()=>ISVG.termometro(),
 u:'Medir a temperatura corporal.',
 ls:['Axilar: secar a axila e manter o braço junto ao corpo até o sinal sonoro.','Desinfetar com álcool 70% antes e depois do uso.'],
 cu:['Valores de referência (axilar): cerca de 36 a 37,2 °C; febre em geral a partir de 37,8 °C.','Termômetros de mercúrio estão proibidos nos serviços de saúde.']},

{id:'glico',cat:'sv',n:'Glicosímetro',img:()=>ISVG.glicosimetro(),
 u:'Medir a glicemia capilar em uma gota de sangue.',
 ls:['Higienizar as mãos do paciente; se usar álcool, esperar secar.','Puncionar a lateral da ponta do dedo com lanceta, fazendo rodízio dos dedos.','Encostar a gota na fita já inserida no aparelho e registrar o resultado.'],
 cu:['Conferir a validade das fitas e o controle de qualidade do aparelho.','Descartar a lanceta no coletor de perfurocortante.']},

{id:'coletor',cat:'sv',n:'Coletor de perfurocortante',img:()=>ISVG.coletor(),
 u:'Caixa rígida para descartar agulhas, lâminas, lancetas, escalpes e ampolas.',
 cu:['Não ultrapassar a linha de enchimento indicada na caixa.','Nunca reencapar, entortar ou quebrar agulhas com as mãos (NR-32).','Manter perto do local de uso e fora do alcance de crianças.','Em acidente com material biológico: lavar com água e sabão e procurar atendimento imediatamente (profilaxia pós-exposição).']},

{id:'kelly',cat:'cir',n:'Pinças hemostáticas (Kelly, Crile, Halsted)',img:()=>ISVG.kelly(true),
 u:'Pinçar vasos para parar sangramento e segurar tecidos e fios. Têm cremalheira (trava) entre as argolas.',
 tab:{h:['Pinça','Característica','Uso'],r:[['Kelly','Ranhuras transversais só na parte da ponta; reta ou curva','Hemostasia e preensão; muito usada em kits de curativo'],['Crile','Ranhuras em toda a extensão da ponta','Hemostasia de vasos'],['Halsted (mosquito)','Pequena e delicada','Vasos pequenos e cirurgias delicadas'],['Kocher','Dente na ponta','Segurar tecidos resistentes'],['Allis','Pontas com pequenos dentes delicados','Segurar tecidos e alças intestinais'],['Backhaus','Pontas curvas e afiadas','Fixar os campos cirúrgicos'],['Cheron','Longa','Segurar a gaze na antissepsia do campo operatório']]}},

{id:'pinca',cat:'cir',n:'Pinças anatômica e dente de rato',img:()=>ISVG.pinca(true),
 u:'Pinças sem trava, usadas como "dedos" para segurar tecidos, gazes e materiais.',
 tab:{h:['Pinça','Ponta','Uso'],r:[['Anatômica','Lisa ou com ranhuras, sem dentes','Tecidos delicados, gazes; curativos'],['Dente de rato','Com dentes que se encaixam','Pele e tecidos firmes; retirada de pontos']]},
 cu:['Kit de curativo básico: pinça anatômica, dente de rato e Kelly (mais tesoura, quando necessário).']},

{id:'tesoura',cat:'cir',n:'Tesouras cirúrgicas',img:()=>ISVG.tesoura(),
 u:'Cortar tecidos, fios e materiais.',
 tab:{h:['Tesoura','Uso'],r:[['Metzenbaum','Tecidos delicados (lâminas finas e longas)'],['Mayo','Tecidos grossos e fios'],['Íris','Pequena: cirurgias delicadas e retirada de pontos'],['Tesoura de ponta romba','Cortar curativos e ataduras sem ferir a pele']]}},

{id:'porta',cat:'cir',n:'Porta-agulha (Mayo-Hegar)',img:()=>ISVG.portaagulha(),
 u:'Segurar a agulha durante a sutura. Tem ponta curta e forte, com estrias, e muitas vezes argolas douradas (pastilhas de tungstênio).',
 cu:['Segurar a agulha no terço final, perto do fio, e nunca com a mão.']},

{id:'bisturi',cat:'cir',n:'Bisturi (cabo e lâmina)',img:()=>ISVG.bisturi(),
 u:'Fazer incisões na pele e em tecidos.',
 tab:{h:['Cabo','Lâminas compatíveis','Uso'],r:[['Nº 3','10, 11, 12 e 15','Incisões delicadas e pequenas (a 11 é pontiaguda; a 15 é pequena e curva)'],['Nº 4','20 a 25','Incisões grandes na pele']]},
 cu:['Montar e desmontar a lâmina com porta-agulha, nunca com os dedos.','Passar o bisturi de mão em mão com cuidado ou usar uma cuba (zona neutra).']},

{id:'farabeuf',cat:'cir',n:'Afastadores (Farabeuf e outros)',img:()=>ISVG.farabeuf(),
 u:'Afastar as bordas da incisão e os tecidos para expor o campo cirúrgico.',
 tab:{h:['Afastador','Uso'],r:[['Farabeuf','Afastador manual em L, usado aos pares em planos superficiais'],['Balfour','Afastador autostático para cavidade abdominal'],['Gosset','Autostático para incisões abdominais'],['Válvula de Doyen','Afastar a bexiga e órgãos pélvicos (ex.: cesárea)']]}}
];
const INSTR_CAT={pun:'Punção e infusão',agu:'Agulhas e seringas',con:'Conectores',aer:'Vias aéreas e oxigênio',son:'Sondas',sv:'Sinais vitais e outros',cir:'Instrumental cirúrgico'};

/* Fotos reais do Wikimedia Commons, com licença livre. Crédito exibido em cada foto. */
const IPHOTO={
"jelco": {
"a": "آرمین",
"l": "CC0",
"u": "https://commons.wikimedia.org/wiki/File:Intravenous_cannula_03.JPG"
},
"agulha": {
"a": "Fifo",
"l": "CC BY-SA 2.5",
"u": "https://commons.wikimedia.org/wiki/File:Hypodermic_needle_with_needle_cap_2.jpeg"
},
"im": {
"a": "BruceBlaus",
"l": "CC BY-SA 4.0",
"u": "https://commons.wikimedia.org/wiki/File:Injection_Sites_Intramuscular_Rear-End_%26_Deltoid.png"
},
"sc": {
"a": "National Institutes of Health (NIH)",
"l": "Public domain",
"u": "https://commons.wikimedia.org/wiki/File:Subcutaneous_injection_es.png"
},
"seringa": {
"a": "多多123",
"l": "CC BY 4.0",
"u": "https://commons.wikimedia.org/wiki/File:Baxa_syringe.jpg"
},
"insulina": {
"a": "http://rebcenter-moscow.ru/",
"l": "CC BY-SA 4.0",
"u": "https://commons.wikimedia.org/wiki/File:Insulin_syringe_foto.jpg"
},
"escalpe": {
"a": "Alin0Steglinski (en.wikipedia)",
"l": "Public domain",
"u": "https://commons.wikimedia.org/wiki/File:Butterfly_needle.png"
},
"equipo": {
"a": "AfroBrazilian",
"l": "CC BY-SA 3.0",
"u": "https://commons.wikimedia.org/wiki/File:Infusion_Set_01.jpg"
},
"garrote": {
"a": "Gobonobo",
"l": "CC BY-SA 4.0",
"u": "https://commons.wikimedia.org/wiki/File:Phlebotomy_training_arm.jpg"
},
"central": {
"a": "Mikael Häggström",
"l": "CC0",
"u": "https://commons.wikimedia.org/wiki/File:Central_venous_catheter_set.jpg"
},
"guedel": {
"a": "ICUnurses",
"l": "CC BY-SA 4.0",
"u": "https://commons.wikimedia.org/wiki/File:Oral_Airway_(4)_Adult_Large.JPG"
},
"venturi": {
"a": "Open Critical Care e Organização Mundial da Saúde",
"l": "CC BY 4.0",
"u": "https://commons.wikimedia.org/wiki/File:Adult_with_air_entrainment_(Venturi)_mask.png"
},
"ambu": {
"a": "Mike6271",
"l": "CC BY-SA 4.0",
"u": "https://commons.wikimedia.org/wiki/File:Ambu_Bag_valve_mask.jpg"
},
"tot": {
"a": "ICUnurses",
"l": "CC BY-SA 4.0",
"u": "https://commons.wikimedia.org/wiki/File:Endotracheal_Tube_(2).JPG"
},
"laringo": {
"a": "ignis",
"l": "CC BY-SA 3.0",
"u": "https://commons.wikimedia.org/wiki/File:Laryngoscope.jpg"
},
"sonda": {
"a": "AlexNB (en.wikipedia)",
"l": "Public domain",
"u": "https://commons.wikimedia.org/wiki/File:Kendall_stomach_tube_Fr18.jpg"
},
"svd": {
"a": "Wayne Noda",
"l": "Public domain",
"u": "https://commons.wikimedia.org/wiki/File:Foley_catheter.png"
},
"aspiracao": {
"a": "Thomasrive",
"l": "CC BY-SA 3.0",
"u": "https://commons.wikimedia.org/wiki/File:Yankauer_Suction_Tip.jpg"
},
"esteto": {
"a": "Jacek Halicki",
"l": "CC BY-SA 4.0",
"u": "https://commons.wikimedia.org/wiki/File:2023_Stetoskop.jpg"
},
"esfigmo": {
"a": "rawpixel.com",
"l": "CC0",
"u": "https://commons.wikimedia.org/wiki/File:Blood_pressure_monitoring.jpg"
},
"oximetro": {
"a": "Silar",
"l": "CC BY-SA 4.0",
"u": "https://commons.wikimedia.org/wiki/File:020220209_134149_pulse_oximeter.jpg"
},
"termometro": {
"a": "Srini297",
"l": "CC BY-SA 4.0",
"u": "https://commons.wikimedia.org/wiki/File:Digital_Thermometer.jpg"
},
"glico": {
"a": "Roy Zuo",
"l": "CC BY-SA 4.0",
"u": "https://commons.wikimedia.org/wiki/File:(20250417)_Blood_glucose_meter_09.jpg"
},
"coletor": {
"a": "William Rafti, William Rafti Institute",
"l": "CC BY 2.5",
"u": "https://commons.wikimedia.org/wiki/File:Sharps_Container.jpg"
},
"kelly": {
"a": "Saltanat ebli",
"l": "Public domain",
"u": "https://commons.wikimedia.org/wiki/File:Hemostat_Clamp.JPG"
},
"pinca": {
"a": "SnowBink",
"l": "CC0",
"u": "https://commons.wikimedia.org/wiki/File:Adson_00.jpg"
},
"tesoura": {
"a": "Saltanat ebli",
"l": "CC0",
"u": "https://commons.wikimedia.org/wiki/File:Metzenbaum_scissors.jpg"
},
"porta": {
"a": "Rschiedon (nl.wikipedia)",
"l": "CC BY-SA 3.0",
"u": "https://commons.wikimedia.org/wiki/File:Naaldvoerder_Mathieu.jpg"
},
"bisturi": {
"a": "Dan Bollinger",
"l": "CC BY-SA 4.0",
"u": "https://commons.wikimedia.org/wiki/File:Scalpel_on_black_background.jpg"
}
};

/* Perguntas do quiz de instrumentos: [id do instrumento, pergunta, certa, errada1, errada2, errada3, explicação] */
const INSTR_Q=[
['jelco','Qual a cor do cateter sobre agulha (jelco) 20G?','Rosa','Verde','Azul','Amarelo','20G é rosa; 18G verde; 22G azul; 24G amarelo.'],
['jelco','Qual a cor do jelco 18G?','Verde','Rosa','Cinza','Laranja','18G verde é o calibre clássico para transfusão em adultos.'],
['jelco','Qual a cor do jelco 22G?','Azul','Rosa','Amarelo','Verde','22G azul: adultos com veias finas, idosos e crianças.'],
['jelco','Qual a cor do jelco 24G?','Amarelo','Azul','Roxo','Cinza','24G amarelo: recém-nascidos, crianças e idosos com veias frágeis.'],
['jelco','Qual a cor do jelco 14G?','Laranja','Cinza','Verde','Amarelo','14G laranja: o mais calibroso, para reposição rápida de volume.'],
['jelco','Qual a cor do jelco 16G?','Cinza','Laranja','Rosa','Azul','16G cinza: trauma, hemorragia e cirurgias.'],
['jelco','Qual a cor do jelco 26G?','Roxo (violeta)','Amarelo','Azul','Branco','26G roxo: recém-nascidos e prematuros.'],
['jelco','No jelco, quanto maior o número em G (gauge)…','Mais fino é o cateter','Mais grosso é o cateter','Mais longo é o cateter','Maior é o fluxo','14G é grosso; 26G é fino.'],
['jelco','Qual jelco é o mais indicado para transfusão de sangue em adultos?','18G','24G','26G','22G sempre','Calibres de 18G a 20G permitem bom fluxo sem hemólise.'],
['jelco','Qual jelco é mais usado em recém-nascidos?','24G ou 26G','14G','16G','18G','São os mais finos.'],
['jelco','Qual jelco permite a reposição mais rápida de volume?','14G','20G','22G','24G','Quanto mais calibroso e curto, maior o fluxo.'],
['jelco','Qual o ângulo usual para a punção venosa periférica?','15° a 30°, com o bisel para cima','90°','45° com o bisel para baixo','5°','Depois de ver o refluxo, abaixa-se o ângulo para avançar o cateter.'],
['jelco','Segundo a ANVISA, o cateter venoso periférico deve ser trocado…','Sem troca de rotina antes de 96 h; retirar se houver complicação ou não for mais necessário','A cada 24 h','A cada 12 h','Só após 30 dias','Avaliar o local a cada turno.'],
['jelco','O que fazer com a agulha (mandril) do jelco após a punção?','Descartar no coletor de perfurocortante, sem reencapar','Reencapar e guardar','Jogar no lixo comum','Reutilizar','Regra da NR-32.'],
['agulha','O que significa a agulha 30x7?','30 mm de comprimento e 0,7 mm de diâmetro','30 G e 7 cm','30 mL e 7 G','3 cm de diâmetro e 7 mm de comprimento','No Brasil se escreve comprimento × calibre.'],
['agulha','Qual agulha é usada para aspirar e diluir medicamentos?','40x12','13x4,5','25x7','20x5,5','É a agulha de aspiração, calibrosa (18G).'],
['agulha','Qual a cor da agulha 40x12?','Rosa','Preta','Verde','Marrom','40x12 corresponde a 18G.'],
['agulha','Qual a cor da agulha 25x7 e 30x7?','Preta','Rosa','Marrom','Amarela','0,7 mm = 22G, preta.'],
['agulha','Qual a cor das agulhas 25x8 e 30x8?','Verde','Preta','Azul','Cinza','0,8 mm = 21G, verde.'],
['agulha','Qual agulha é mais usada para via subcutânea?','13x4,5','40x12','30x8','25x7','Agulha curta e fina (26G, marrom).'],
['agulha','Qual agulha é usada na via intradérmica (PPD, BCG)?','13x3,8 ou 13x4,5','40x12','30x8','25x7','Curta e fina, com bisel para cima.'],
['im','Qual agulha costuma ser usada para IM de solução oleosa em adulto (ex.: penicilina benzatina)?','25x8 ou 30x8 (ou mais calibrosa conforme bula)','13x4,5','20x5,5','13x3,8','Soluções viscosas precisam de calibre maior.'],
['im','Qual o ângulo da injeção intramuscular?','90°','15°','45° sempre','10°','A agulha deve chegar ao músculo.'],
['im','Qual o volume máximo usual no deltoide do adulto?','Até 2 mL','Até 10 mL','Até 0,1 mL','Até 5 mL','É um músculo pequeno.'],
['im','Qual o local preferido para IM em adultos, por estar longe de grandes nervos e vasos?','Ventroglúteo','Dorsoglúteo','Deltoide para todos os volumes','Abdome','A técnica de Hochstetter localiza o ventroglúteo.'],
['im','Qual o local preferido para IM em menores de 2 anos?','Vasto lateral da coxa','Dorsoglúteo','Deltoide','Abdome','O glúteo ainda é pouco desenvolvido e há risco ao nervo ciático.'],
['im','Para que serve a técnica em Z na injeção IM?','Reduzir o refluxo do medicamento para o tecido subcutâneo','Aumentar a dor','Acelerar a absorção','Evitar o uso de luvas','A pele é tracionada antes e solta depois.'],
['sc','Qual o volume máximo usual na via subcutânea?','Até 1 mL (algumas referências até 1,5–2 mL)','Até 10 mL','Até 5 mL','Até 0,01 mL','O tecido subcutâneo comporta pouco volume.'],
['sc','Qual o ângulo da via intradérmica?','10° a 15°, bisel para cima','90°','45°','60°','Deve formar uma pápula.'],
['sc','Qual cuidado após aplicar heparina ou enoxaparina SC?','Não massagear o local','Massagear com força','Aplicar calor','Aspirar antes de injetar','A massagem aumenta o risco de hematoma.'],
['seringa','Por que usar seringa de 10 mL ou maior para lavar (flush) cateteres?','Seringas menores geram pressão alta e podem danificar o cateter','Porque é mais barata','Porque tem agulha maior','Não há motivo','Regra importante em cateteres centrais e PICC.'],
['seringa','Para que serve a seringa de 1 mL (tuberculina)?','Doses pequenas e precisas, como vacinas e PPD','Flush de cateter','Alimentação por sonda','Aspirar 40 mL','A escala tem marcações de 0,01 mL.'],
['insulina','Qual a unidade da escala da seringa de insulina?','Unidades internacionais (UI)','mL','mg','gotas','É própria para insulina U-100.'],
['insulina','Na mistura de insulina NPH com regular, qual se aspira primeiro?','A regular (transparente)','A NPH (leitosa)','Tanto faz','Nunca se misturam','Evita contaminar o frasco de regular com NPH.'],
['escalpe','O escalpe é indicado para…','Coleta de sangue e medicação de dose única','Infusões prolongadas de vesicantes','Nutrição parenteral','Hemodiálise','A agulha metálica pode perfurar a veia em uso prolongado.'],
['torneira','Na maioria das torneirinhas, para onde aponta a alavanca (OFF)?','Para a via que está fechada','Para a via aberta','Sempre para o paciente','Para cima','Confira o modelo do seu serviço.'],
['torneira','Para injetar uma medicação pela via lateral da torneirinha, a alavanca fica virada para…','O lado do soro (fechando o soro)','O lado do paciente','A própria via lateral','Qualquer lado','Assim a medicação vai direto para o paciente.'],
['torneira','Antes de acessar a via lateral da torneirinha, o que fazer?','Desinfetar com álcool 70% por fricção','Soprar a conexão','Lavar com água da torneira','Nada','Fricção de 5 a 15 segundos.'],
['polifix','Para que serve o polifix (extensor multivias)?','Dividir o acesso em 2 ou mais vias com pinças próprias','Medir a pressão venosa','Filtrar o sangue','Substituir o equipo','Permite infusões separadas no mesmo acesso.'],
['polifix','Antes de conectar o polifix ao cateter, deve-se…','Preencher todas as vias com SF e fechar as pinças das vias sem uso','Deixá-lo vazio','Encher com glicose','Retirar as pinças','Evita entrada de ar.'],
['equipo','No equipo de macrogotas, 1 mL corresponde a…','20 gotas','60 gotas','10 gotas','100 gotas','Fórmula: gotas/min = V ÷ (T × 3).'],
['equipo','No equipo de microgotas, 1 mL corresponde a…','60 microgotas','20 microgotas','100 microgotas','1 microgota','Microgotas/min = V ÷ T (em horas).'],
['equipo','Qual equipo se usa para medicamentos que se degradam com a luz, como o nitroprussiato?','Equipo fotossensível (âmbar)','Equipo de microgotas comum','Equipo de sangue','Equipo com bureta','Protege da luz.'],
['equipo','O equipo de hemotransfusão possui…','Filtro para sangue e hemocomponentes','Câmara âmbar','Bureta de 150 mL','Agulha fixa','Filtro de 170 a 260 micrômetros.'],
['garrote','Por quanto tempo, no máximo, o garrote deve ficar no braço na punção?','Cerca de 1 minuto','30 minutos','10 minutos','Até o fim da infusão','O tempo prolongado altera exames e causa desconforto.'],
['central','O que deve ser confirmado antes de usar um cateter venoso central recém-inserido?','A posição da ponta (radiografia ou outro método)','A cor do cateter','O peso do paciente','Nada','Evita complicações como mau posicionamento e pneumotórax.'],
['central','PICC significa…','Cateter central de inserção periférica','Cateter de pressão intracraniana','Cateter de punção intercostal','Cânula para PEEP','É inserido por uma veia do braço até a veia cava.'],
['guedel','Como se mede a cânula de Guedel?','Da comissura labial ao ângulo da mandíbula','Do nariz ao umbigo','Da orelha ao queixo pela frente','Pela altura do paciente','O tamanho errado pode piorar a obstrução.'],
['guedel','A cânula de Guedel é indicada para…','Pacientes inconscientes, sem reflexo de vômito','Pacientes acordados','Crianças chorando','Pacientes com reflexo de vômito presente','Com reflexo, pode provocar vômito e aspiração.'],
['cateterO2','No cateter nasal, cada litro de O2 aumenta a FiO2 em cerca de…','4%','20%','1%','10%','2 L/min ≈ 28%; 4 L/min ≈ 36%.'],
['cateterO2','Qual o fluxo máximo recomendado no cateter nasal de baixo fluxo?','6 L/min','15 L/min','30 L/min','1 L/min','Acima disso não há ganho e resseca a mucosa.'],
['venturi','Qual a principal vantagem da máscara de Venturi?','Oferece FiO2 precisa e fixa','Oferece FiO2 de 100%','Não precisa de oxigênio','Serve para nebulização','Muito usada na DPOC.'],
['venturi','Na máscara de Venturi, o que deve ser conferido além da cor da válvula?','O % e o fluxo escritos na válvula','O tamanho da máscara apenas','A marca do oxigênio','Nada','As cores variam entre fabricantes.'],
['ambu','Na RCP sem via aérea avançada, qual a relação compressão-ventilação no adulto?','30:2','15:1','5:1','100:2','Com via aérea avançada: 1 ventilação a cada 6 s.'],
['ambu','Qual técnica se usa para vedar a máscara do Ambu?','Técnica C-E','Técnica em Z','Técnica de Valsalva','Técnica de Hochstetter','Polegar e indicador em C; demais dedos em E.'],
['tot','Qual a pressão recomendada do balonete (cuff) do tubo orotraqueal?','20 a 30 cmH2O','50 a 60 cmH2O','5 cmH2O','100 mmHg','Medida com cuffômetro.'],
['tot','Qual o tamanho usual de tubo orotraqueal em mulheres adultas?','7,0 a 7,5 mm','4,0 mm','10 mm','3,5 mm','Homens: 7,5 a 8,0 mm.'],
['laringo','Qual lâmina de laringoscópio é mais usada em adultos?','Curva (Macintosh) nº 3 ou 4','Reta nº 0','Reta nº 1','Curva nº 0','Lâminas retas (Miller) são mais usadas em crianças pequenas.'],
['sonda','Como se mede a sonda nasogástrica?','Ponta do nariz → lóbulo da orelha → apêndice xifoide','Boca → umbigo','Orelha → ombro','Nariz → joelho','Medida NEX.'],
['sonda','Qual o padrão para confirmar a posição da sonda nasoenteral?','Radiografia','Cheirar a sonda','Ausculta apenas','Pedir para o paciente falar','A ausculta isolada não é confiável.'],
['sonda','Na escala French (Fr) das sondas, quanto maior o número…','Mais grossa a sonda','Mais fina a sonda','Mais curta a sonda','Mais flexível a sonda','1 Fr = 1/3 mm. É o contrário do gauge.'],
['svd','Com o que se insufla o balão da sonda vesical de demora?','Água destilada','SF 0,9%','Ar','Glicose 5%','O SF pode cristalizar e impedir a desinsuflação.'],
['svd','Onde deve ficar a bolsa coletora da sonda vesical?','Abaixo do nível da bexiga, sem tocar o chão','Acima da bexiga','No chão','Sobre o abdome','Evita refluxo de urina e infecção.'],
['aspiracao','Quanto tempo deve durar cada aspiração traqueal?','Até 10 a 15 segundos','1 minuto','5 minutos','Até a saturação cair','Aspirações longas causam hipoxemia.'],
['aspiracao','Qual a ordem correta de aspiração com a mesma sonda?','Primeiro tubo/traqueia, depois boca e nariz','Primeiro boca, depois traqueia','Tanto faz','Nariz, boca e traqueia','Evita levar germes da boca para a traqueia.'],
['esteto','Para que serve a campânula do estetoscópio?','Ouvir sons graves, como alguns sopros','Ouvir sons agudos','Medir temperatura','Medir saturação','O diafragma capta melhor os sons agudos.'],
['esfigmo','Qual a largura ideal da bolsa do manguito do esfigmomanômetro?','Cerca de 40% da circunferência do braço','10% do braço','100% do braço','O dobro do braço','Manguito pequeno superestima a pressão.'],
['esfigmo','O que acontece se o manguito for pequeno demais para o braço?','A pressão aparece falsamente alta','A pressão aparece falsamente baixa','Não muda nada','O aparelho não liga','Use o tamanho correto para cada braço.'],
['oximetro','O que pode alterar a leitura do oxímetro de pulso?','Esmalte escuro, mãos frias e movimento','Cor do cabelo','Altura do paciente','Jejum','Também a má perfusão.'],
['termometro','Qual a temperatura axilar considerada febre, em geral?','A partir de 37,8 °C','A partir de 36 °C','A partir de 35 °C','A partir de 40 °C','Entre 37,3 e 37,7 °C é estado subfebril.'],
['glico','Onde se recomenda puncionar para a glicemia capilar?','Na lateral da ponta do dedo, fazendo rodízio','No centro da polpa do dedo sempre','No lóbulo da orelha','Na palma da mão','A lateral dói menos.'],
['coletor','Até onde se pode encher o coletor de perfurocortante?','Até a linha de enchimento indicada na caixa','Até transbordar','Até a metade apenas','Não há limite','Encher demais aumenta o risco de acidente.'],
['kelly','Qual a diferença entre as pinças Kelly e Crile?','A Kelly tem ranhuras só na parte da ponta; a Crile, em toda a extensão','São idênticas','A Crile tem dentes de rato','A Kelly não tem cremalheira','Ambas são hemostáticas.'],
['kelly','Para que serve a pinça Backhaus?','Fixar os campos cirúrgicos','Cortar fios','Segurar a agulha','Afastar a pele','Tem pontas curvas e afiadas.'],
['pinca','Qual pinça tem dentes que se encaixam e é usada em pele e retirada de pontos?','Dente de rato','Anatômica','Kelly','Backhaus','A anatômica não tem dentes.'],
['porta','Para que serve o porta-agulha?','Segurar a agulha durante a sutura','Cortar tecidos','Pinçar vasos','Afastar órgãos','Muitos têm argolas douradas.'],
['bisturi','Quais lâminas encaixam no cabo de bisturi nº 3?','Nº 10 a 15','Nº 20 a 25','Nº 1 a 5','Nº 30 a 35','O cabo nº 4 recebe as lâminas 20 a 25.'],
['tesoura','Qual tesoura é indicada para tecidos delicados?','Metzenbaum','Mayo','Tesoura de ponta romba para curativo','Tesoura de gesso','A Mayo é para tecidos grossos e fios.'],
['farabeuf','Para que serve o afastador de Farabeuf?','Afastar as bordas da incisão em planos superficiais','Cortar tecidos','Pinçar vasos','Segurar a agulha','É usado aos pares.']
];
