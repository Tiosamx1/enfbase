/* Glossário de termos técnicos do EnfBase. Definições escritas para o EnfBase.
   Formato de cada linha: Termo::definição. Tipos: t = termo, s = sigla ou abreviatura, p = prefixo, sufixo ou radical. */
const GLOS=[];
function glos(tp,s){s.trim().split('\n').forEach(l=>{const i=l.indexOf('::');if(i>0)GLOS.push([l.slice(0,i).trim(),tp,l.slice(i+2).trim()])})}

glos('p',`
a-, an-::Ausência ou negação. Ex.: afasia (sem fala), anemia (falta de sangue/hemoglobina).
ab-, abs-::Afastamento, separação. Ex.: abdução (afastar da linha média).
acro-::Extremidade, ponta, alto. Ex.: acromegalia (crescimento das extremidades), acrofobia (medo de altura).
acu-, acuo-::Audição, ouvir. Ex.: acuidade auditiva.
ad-::Aproximação, em direção a. Ex.: adução (aproximar da linha média).
adeno-::Glândula. Ex.: adenoma, adenopatia (gânglios aumentados).
aer-, aero-::Ar, gás. Ex.: aerofagia (engolir ar), aeróbio.
-agogo::Que conduz ou estimula a saída. Ex.: galactagogo (estimula o leite).
-al, -ar::Relativo a. Ex.: abdominal, muscular.
alg-, -algia::Dor. Ex.: cefalalgia, mialgia, analgesia.
ambi-::Ambos, os dois lados. Ex.: ambidestro.
andro-::Homem, masculino. Ex.: andrologia, andrógeno.
angio-::Vaso (sanguíneo ou linfático). Ex.: angioplastia, angiografia.
aniso-::Desigual. Ex.: anisocoria (pupilas de tamanhos diferentes).
ante-::Antes, à frente. Ex.: antebraço, anteparto.
anti-::Contra, oposto. Ex.: antibiótico, antitérmico.
antropo-::Ser humano. Ex.: antropometria (medidas do corpo).
apo-::Afastamento, para fora. Ex.: apófise.
artro-, articul-::Articulação. Ex.: artrite, artroscopia.
asteno-, -astenia::Fraqueza. Ex.: miastenia, astenia.
bacterio-::Bactéria. Ex.: bacteriúria, bacteriostático.
baro-::Pressão, peso. Ex.: barorreceptor, barotrauma.
bi-, bis-::Dois, duas vezes. Ex.: bilateral, bífido.
bio-::Vida. Ex.: biópsia, biologia.
blasto-::Célula jovem, germe. Ex.: osteoblasto, blastoma.
blefaro-::Pálpebra. Ex.: blefarite, blefaroplastia.
braqui-::Curto (e também braço, em braquial). Ex.: braquicefalia.
bradi-::Lento. Ex.: bradicardia, bradipneia.
bronco-::Brônquio. Ex.: broncoespasmo, broncoscopia.
-capnia::Gás carbônico (CO2). Ex.: hipercapnia, hipocapnia.
cardio-::Coração. Ex.: cardiologia, taquicardia.
cario-::Núcleo da célula (e cárie, em odontologia). Ex.: cariótipo.
carpo-::Punho. Ex.: metacarpo, túnel do carpo.
cefalo-::Cabeça. Ex.: cefaleia, hidrocefalia.
celio-, celi-::Abdome, ventre. Ex.: celioscopia, doença celíaca.
-cele::Hérnia, tumoração ou cavidade. Ex.: hidrocele, varicocele.
-centese::Punção para retirar líquido. Ex.: paracentese, toracocentese.
cervic-::Pescoço ou colo do útero. Ex.: cervicalgia, cervicite.
-cida::Que mata. Ex.: bactericida, germicida.
-ciese::Gravidez. Ex.: pseudociese (falsa gravidez).
cifo-::Curvatura, corcunda. Ex.: cifose.
cine-, cinesi-, -cinesia::Movimento. Ex.: discinesia, cinesioterapia.
circum-::Ao redor. Ex.: circuncisão.
cisto-::Bexiga ou bolsa com líquido. Ex.: cistite, cistoscopia.
cito-::Célula. Ex.: citologia, leucócito.
-clise::Introdução lenta de líquido. Ex.: hipodermóclise, venóclise.
colo-, coli-::Cólon (intestino grosso). Ex.: colite, colostomia.
cole-, colecisto-::Bile, vesícula biliar. Ex.: colecistite, colelitíase.
colpo-::Vagina. Ex.: colposcopia, colpite.
contra-::Oposição. Ex.: contraindicação, contralateral.
cranio-::Crânio. Ex.: craniotomia.
crio-::Frio. Ex.: crioterapia, criocautério.
cromo-::Cor. Ex.: cromossomo, acromia (falta de cor).
crono-::Tempo. Ex.: crônico, cronobiologia.
cut-, cutâneo::Pele. Ex.: subcutâneo, cutícula.
dacrio-::Lágrima, glândula ou canal lacrimal. Ex.: dacriocistite.
dactilo-, datilo-::Dedo. Ex.: dactilite, datiloscopia.
dent-, odonto-::Dente. Ex.: dentina, odontalgia.
derma-, dermato-::Pele. Ex.: dermatite, epiderme.
di-::Dois. Ex.: dióxido, diplopia (visão dupla, com diplo-).
dia-::Através de. Ex.: diálise, diarreia.
diplo-::Duplo. Ex.: diplopia, diplococo.
dipso-, -dipsia::Sede. Ex.: polidipsia, adipsia.
dis-::Dificuldade, alteração, mau funcionamento. Ex.: dispneia, disúria, disfagia.
-dinia::Dor. Ex.: glossodinia, mastodinia.
dors-::Costas, dorso. Ex.: dorsalgia, decúbito dorsal.
eco-::Som refletido. Ex.: ecografia, ecocardiograma.
ecto-, exo-::Fora, externo. Ex.: ectópica, exógeno.
-ectasia::Dilatação. Ex.: bronquiectasia, telangiectasia.
-ectomia::Retirada cirúrgica. Ex.: apendicectomia, histerectomia.
eletro-::Eletricidade. Ex.: eletrocardiograma.
-emia::Sangue (presença no sangue). Ex.: glicemia, uremia, anemia.
endo-::Dentro. Ex.: endoscopia, endovenoso.
entero-::Intestino. Ex.: enterite, nutrição enteral.
epi-::Sobre, acima. Ex.: epiderme, epigástrio.
episio-::Vulva, períneo. Ex.: episiotomia.
ergo-, -ergia::Trabalho, ação. Ex.: ergonomia, sinergia.
eritro-::Vermelho. Ex.: eritrócito, eritema.
esclero-::Duro, endurecimento. Ex.: esclerose, esclerodermia.
esfigmo-, -sfigmia::Pulso. Ex.: esfigmomanômetro, bradisfigmia.
esplancno-::Vísceras. Ex.: esplancnologia.
espleno-::Baço. Ex.: esplenomegalia, esplenectomia.
espondilo-::Vértebra. Ex.: espondilite, espondilolistese.
esteato-::Gordura. Ex.: esteatose hepática.
esteto-::Peito, tórax. Ex.: estetoscópio.
estoma-, -stomia::Boca, abertura; cirurgia que cria uma abertura. Ex.: estomatite, colostomia, traqueostomia.
-estase::Parada, estagnação. Ex.: hemostasia, estase venosa.
estreptos-, estrepto-::Em cadeia. Ex.: estreptococo.
estafilo-::Em cacho. Ex.: estafilococo.
etio-::Causa. Ex.: etiologia.
eu-::Bom, normal. Ex.: eupneia, eutireoidiano.
extra-::Fora de, além. Ex.: extravasamento, extrassístole.
fago-, -fagia::Comer, engolir. Ex.: disfagia, fagocitose.
farmaco-::Medicamento. Ex.: farmacologia.
-fasia::Fala, linguagem. Ex.: afasia, disfasia.
-filaxia::Proteção. Ex.: profilaxia, anafilaxia.
flebo-::Veia. Ex.: flebite, flebotomia.
-fobia::Medo. Ex.: fotofobia, claustrofobia.
fono-, -fonia::Voz, som. Ex.: afonia, disfonia.
foto-::Luz. Ex.: fotofobia, fototerapia.
freno-::Diafragma ou mente. Ex.: nervo frênico.
galacto-::Leite. Ex.: galactorreia, galactagogo.
gastro-::Estômago. Ex.: gastrite, gastrostomia.
-gênese, -gênico::Origem, produção. Ex.: patogênese, cancerígeno.
geronto-, gero-::Idoso. Ex.: gerontologia.
gineco-::Mulher. Ex.: ginecologia, ginecomastia.
glico-, glic-::Açúcar, glicose. Ex.: glicemia, glicosúria.
glosso-::Língua. Ex.: glossite, hipoglosso.
gnato-::Mandíbula. Ex.: prognatismo.
-gnosia::Conhecimento, reconhecimento. Ex.: agnosia, diagnóstico.
-grafia, -grama::Registro ou imagem. Ex.: radiografia, eletrocardiograma.
hemato-, hemo-::Sangue. Ex.: hematúria, hemorragia.
hemi-::Metade. Ex.: hemiplegia, hemisfério.
hepato-::Fígado. Ex.: hepatite, hepatomegalia.
hetero-::Diferente, outro. Ex.: heterólogo.
hidro-::Água, líquido. Ex.: hidratação, hidrocefalia.
hiper-::Excesso, acima do normal. Ex.: hipertensão, hiperglicemia.
hipno-::Sono. Ex.: hipnótico.
hipo-::Abaixo, falta. Ex.: hipotensão, hipoglicemia.
histero-::Útero. Ex.: histerectomia.
homeo-, homo-::Igual, semelhante. Ex.: homeostase.
-iatria, iatro-::Tratamento médico, médico. Ex.: pediatria, iatrogenia.
ictero-::Icterícia (amarelo). Ex.: ictérico.
idio-::Próprio, de si mesmo. Ex.: idiopático (causa desconhecida).
infra-::Abaixo. Ex.: infraumbilical.
inter-::Entre. Ex.: intercostal.
intra-::Dentro. Ex.: intramuscular, intravenoso.
-ismo::Estado, condição, doença. Ex.: alcoolismo, hipertireoidismo.
iso-::Igual. Ex.: isocoria, isotônico.
-ite::Inflamação. Ex.: apendicite, otite.
labio-::Lábio. Ex.: lábio leporino.
lacto-::Leite. Ex.: lactente, lactose.
-lalia::Fala. Ex.: dislalia, ecolalia.
laparo-::Abdome, flanco. Ex.: laparotomia, laparoscopia.
laringo-::Laringe. Ex.: laringite, laringoscopia.
leio-::Liso. Ex.: leiomioma (músculo liso).
leuco-::Branco. Ex.: leucócito, leucorreia.
-lexia::Leitura. Ex.: dislexia.
linfo-::Linfa. Ex.: linfonodo, linfedema.
lipo-::Gordura. Ex.: lipoma, lipoaspiração.
-lise::Destruição, dissolução. Ex.: hemólise, trombólise.
-listese::Deslizamento. Ex.: espondilolistese.
lito-::Pedra, cálculo. Ex.: litíase, litotripsia.
-logia, -logo::Estudo, especialista. Ex.: cardiologia, cardiologista.
macro-::Grande. Ex.: macrocefalia.
-malácia::Amolecimento. Ex.: osteomalácia.
-mania::Impulso exagerado, obsessão. Ex.: cleptomania.
masto-, mamo-::Mama. Ex.: mastite, mamografia.
mega-, megalo-, -megalia::Grande, aumento. Ex.: hepatomegalia, megacólon.
melano-::Negro, escuro. Ex.: melanoma, melena.
meningo-::Meninges. Ex.: meningite.
meso-::Meio. Ex.: mesentério.
meta-::Além, mudança. Ex.: metástase, metabolismo.
metro-, -metria::Medida (ou útero, em metrorragia). Ex.: termômetro, metrorragia.
mico-::Fungo. Ex.: micose, onicomicose.
micro-::Pequeno. Ex.: microcefalia, microgotas.
mielo-::Medula (espinhal ou óssea). Ex.: mielite, mielograma.
mio-::Músculo. Ex.: mialgia, miocárdio.
mono-::Um, único. Ex.: monoplegia.
morfo-::Forma. Ex.: morfologia.
multi-, pluri-::Vários. Ex.: multípara, plurissistêmico.
narco-::Sono, torpor. Ex.: narcótico, narcolepsia.
naso-, rino-::Nariz. Ex.: nasogástrica, rinite.
necro-::Morte. Ex.: necrose, necrópsia.
nefro-, reno-::Rim. Ex.: nefrite, renal.
neo-::Novo. Ex.: neonato, neoplasia.
neuro-, neuri-::Nervo. Ex.: neurite, neurologia.
nicto-::Noite. Ex.: nictúria (urinar à noite).
noso-::Doença. Ex.: nosocomial.
odino-::Dor. Ex.: odinofagia (dor ao engolir).
oftalmo-::Olho. Ex.: oftalmologia.
-oide::Semelhante a. Ex.: tireoide, mucoide.
oligo-::Pouco. Ex.: oligúria, oligoidrâmnio.
-oma::Tumor. Ex.: lipoma, carcinoma.
onco-::Tumor, câncer. Ex.: oncologia.
onico-::Unha. Ex.: onicomicose.
oo-, ooforo-::Óvulo, ovário. Ex.: ooforectomia.
-opia, opto-::Visão. Ex.: miopia, diplopia, optometria.
-orexia::Apetite. Ex.: anorexia.
orqui-, orquido-::Testículo. Ex.: orquite, orquiectomia.
orto-::Reto, correto. Ex.: ortopedia, ortopneia.
-osmia::Olfato. Ex.: anosmia.
-ose::Condição, processo (muitas vezes doença). Ex.: trombose, necrose.
osteo-::Osso. Ex.: osteoporose.
oto-::Ouvido. Ex.: otite, otoscópio.
oxi-::Oxigênio ou agudo. Ex.: oximetria.
pan-::Todo. Ex.: pancitopenia, pandemia.
para-::Ao lado, junto, anormal. Ex.: paracentese, paraplegia, parestesia.
-patia, pato-::Doença. Ex.: cardiopatia, patologia.
pedi-, pedo-::Criança (pediatria) ou pé (pediluvio). Ex.: pediatria.
-penia::Falta, diminuição. Ex.: plaquetopenia, neutropenia.
-pepsia::Digestão. Ex.: dispepsia.
per-::Através de. Ex.: percutâneo.
peri-::Ao redor. Ex.: pericárdio, perianal.
-pexia::Fixação cirúrgica. Ex.: orquidopexia, nefropexia.
pielo-::Pelve renal. Ex.: pielonefrite.
pio-::Pus. Ex.: piúria, piodermite.
piro-, pireto-::Febre, fogo. Ex.: antipirético, hiperpirexia.
-plasia::Formação, crescimento. Ex.: hiperplasia, displasia.
-plastia::Reparação cirúrgica, modelagem. Ex.: rinoplastia, angioplastia.
-plegia::Paralisia. Ex.: hemiplegia, tetraplegia.
pleuro-::Pleura. Ex.: pleurite.
pneumo-, pneumon-::Pulmão, ar. Ex.: pneumonia, pneumotórax.
podo-::Pé. Ex.: podologia.
-poese::Produção. Ex.: hematopoese, eritropoese.
poli-::Muitos, excesso. Ex.: poliúria, polidipsia.
pós-::Depois. Ex.: pós-operatório.
-praxia::Ação, movimento coordenado. Ex.: apraxia.
pré-::Antes. Ex.: pré-natal.
presbi-::Velho. Ex.: presbiopia, presbiacusia.
pro-::Antes, a favor. Ex.: profilaxia, prolapso.
procto-::Reto, ânus. Ex.: proctologia.
pseudo-::Falso. Ex.: pseudocisto.
psico-::Mente. Ex.: psicologia, psicose.
-ptise::Escarrar. Ex.: hemoptise.
-ptose::Queda, deslocamento para baixo. Ex.: blefaroptose, nefroptose.
quilo-::Linfa leitosa (ou mil, em medidas). Ex.: quilotórax.
quimio-::Química. Ex.: quimioterapia.
quiro-::Mão. Ex.: quiropraxia.
rabdo-::Estriado (músculo esquelético). Ex.: rabdomiólise.
-rafia::Sutura. Ex.: herniorrafia, perineorrafia.
raqui-::Coluna vertebral. Ex.: raquianestesia.
-ragia::Sangramento abundante. Ex.: hemorragia, menorragia.
-reia::Escoamento, fluxo. Ex.: diarreia, rinorreia.
reto-::Reto. Ex.: retossigmoidoscopia.
retro-::Para trás. Ex.: retroperitônio.
-rexe::Ruptura. Ex.: amniorrexe.
salpingo-::Tuba uterina. Ex.: salpingite, salpingectomia.
-scopia, -scópio::Observar, exame visual; aparelho de observar. Ex.: endoscopia, otoscópio.
semi-::Metade. Ex.: semiconsciente.
semio-::Sinal. Ex.: semiologia.
-sepsia, séptico::Infecção, putrefação. Ex.: assepsia, antisséptico.
sialo-::Saliva. Ex.: sialorreia.
soma-, somato-::Corpo. Ex.: somático, somatização.
sub-::Abaixo. Ex.: subcutâneo, sublingual.
super-, supra-::Acima. Ex.: supraclavicular.
taqui-::Rápido. Ex.: taquicardia, taquipneia.
tanato-::Morte. Ex.: tanatologia.
-taxia::Ordem, coordenação. Ex.: ataxia, quimiotaxia.
tele-::Distância (ou fim, em telo-). Ex.: telemetria.
-terapia::Tratamento. Ex.: fisioterapia, oxigenoterapia.
terato-::Malformação. Ex.: teratogênico.
termo-::Calor, temperatura. Ex.: termômetro, termorregulação.
tetra-::Quatro. Ex.: tetraplegia.
tireo-::Tireoide. Ex.: tireoidectomia.
toco-, -tocia::Parto. Ex.: distocia, tocólise.
-tomia::Corte, incisão cirúrgica. Ex.: laparotomia, episiotomia.
-tomo::Instrumento de corte ou segmento. Ex.: dermátomo.
topo-, -topia::Lugar. Ex.: tópico, ectopia.
toraco-::Tórax. Ex.: toracotomia, toracocentese.
toxi-, toxico-::Veneno. Ex.: toxicologia, toxemia.
trans-::Através, além. Ex.: transfusão, transdérmico.
traqueo-::Traqueia. Ex.: traqueostomia.
traquelo-::Colo, pescoço (colo do útero). Ex.: traquelorrafia.
-tresia::Abertura, perfuração. Ex.: atresia (ausência de abertura).
tri-::Três. Ex.: tricúspide.
trico-::Pelo, cabelo. Ex.: tricotomia, tricotilomania.
-tripsia::Esmagamento. Ex.: litotripsia.
-trofia::Nutrição, desenvolvimento. Ex.: atrofia, hipertrofia.
trombo-::Coágulo. Ex.: trombose, trombólise.
ultra-::Além. Ex.: ultrassom.
uro-, -úria::Urina. Ex.: urologia, hematúria.
valgo::Desvio para fora do eixo do corpo. Ex.: joelho valgo, hálux valgo.
varo::Desvio para dentro do eixo do corpo. Ex.: pé varo.
vaso-::Vaso. Ex.: vasoconstrição.
xanto-::Amarelo. Ex.: xantoma, xantelasma.
xeno-::Estranho, estrangeiro. Ex.: xenotransplante.
xero-::Seco. Ex.: xerostomia, xeroftalmia.
xifo-::Em forma de espada. Ex.: apêndice xifoide.
zoo-::Animal. Ex.: zoonose.
`);

/* Radicais gregos e latinos de uso geral na língua portuguesa */
glos('p',`
agri-::(latim) Campo. Ex.: agricultura.
agro-::(grego) Campo. Ex.: agronomia.
anemo-::(grego) Vento. Ex.: anemômetro.
arqueo-::(grego) Antigo. Ex.: arqueologia.
-arquia::(grego) Governo, comando. Ex.: monarquia.
aristo-::(grego) O melhor. Ex.: aristocracia.
aritmo-::(grego) Número. Ex.: aritmética.
astro-::(grego) Astro, estrela. Ex.: astronomia.
atmo-::(grego) Vapor, ar. Ex.: atmosfera.
biblio-::(grego) Livro. Ex.: biblioteca.
caco-::(grego) Mau. Ex.: cacofonia.
cali-::(grego) Belo. Ex.: caligrafia.
-cracia::(grego) Poder, governo. Ex.: democracia.
cosmo-::(grego) Universo, mundo. Ex.: cosmologia.
demo-::(grego) Povo. Ex.: democracia, epidemia.
dinamo-::(grego) Força. Ex.: dinamômetro.
-doxo::(grego) Opinião. Ex.: ortodoxo.
-dromo::(grego) Corrida, percurso. Ex.: síndrome, hipódromo.
-edro::(grego) Face, base. Ex.: poliedro.
etno-::(grego) Povo, raça. Ex.: etnologia.
filo-, -filia::(grego) Amigo, afinidade. Ex.: hidrofilia, hemofilia.
fisio-::(grego) Natureza. Ex.: fisiologia.
gamo-::(grego) Casamento, união. Ex.: monogamia, gameta.
geo-::(grego) Terra. Ex.: geografia.
gono-, gonio-::(grego) Ângulo (gonio-) ou geração (gono-). Ex.: goniômetro, gônada.
helio-::(grego) Sol. Ex.: helioterapia.
higro-::(grego) Umidade. Ex.: higroscópico.
icono-::(grego) Imagem. Ex.: ícone.
ictio-::(grego) Peixe. Ex.: ictiose (pele em escamas).
-latria::(grego) Adoração. Ex.: idolatria.
-mancia::(grego) Adivinhação. Ex.: quiromancia.
miso-::(grego) Ódio, aversão. Ex.: misoginia.
mito-::(grego) Fábula (ou fio, em mitose). Ex.: mitologia.
mnemo-, -mnese::(grego) Memória. Ex.: amnésia, anamnese.
nomo-, -nomia::(grego) Lei, norma. Ex.: autonomia.
oniro-::(grego) Sonho. Ex.: onirismo.
ornito-::(grego) Ave. Ex.: ornitologia.
paleo-::(grego) Antigo. Ex.: paleontologia.
-pole, -polis::(grego) Cidade. Ex.: metrópole.
potamo-::(grego) Rio. Ex.: hipopótamo.
proto-::(grego) Primeiro. Ex.: protótipo.
rizo-::(grego) Raiz. Ex.: rizotomia (corte de raiz nervosa).
sidero-::(grego) Ferro. Ex.: siderose, sideropenia.
sismo-::(grego) Abalo. Ex.: sismógrafo.
-sofo, -sofia::(grego) Sábio, sabedoria. Ex.: filosofia.
tecno-::(grego) Arte, técnica. Ex.: tecnologia.
teo-::(grego) Deus. Ex.: teologia.
xilo-::(grego) Madeira. Ex.: xilografia, xilose (açúcar da madeira).
ambulo-::(latim) Que anda. Ex.: ambulatório, sonâmbulo.
animi-::(latim) Alma, ânimo. Ex.: unânime.
arbori-::(latim) Árvore. Ex.: arborização.
beli-::(latim) Guerra. Ex.: bélico.
calori-::(latim) Calor. Ex.: caloria.
-cola::(latim) Que cultiva ou habita. Ex.: agrícola.
cordi-::(latim) Coração. Ex.: cordial.
crimino-::(latim) Crime. Ex.: criminologia.
cruci-::(latim) Cruz. Ex.: ligamento cruzado.
-cultura::(latim) Cultivo. Ex.: cultura de urina.
curvi-::(latim) Curvo. Ex.: curvilíneo.
deci-::(latim) Décima parte. Ex.: decilitro.
duo-, dui-::(latim) Dois. Ex.: duodeno (doze dedos de comprimento).
ego-::(latim) Eu. Ex.: egocentrismo.
equi-::(latim) Igual. Ex.: equilíbrio.
-fero::(latim) Que contém ou produz. Ex.: lactífero, mamífero.
-fico::(latim) Que faz ou produz. Ex.: sudorífico.
fili-::(latim) Filho. Ex.: filiação.
-forme::(latim) Em forma de. Ex.: fusiforme, vermiforme.
frater-::(latim) Irmão. Ex.: gêmeos fraternos.
-fugo::(latim) Que foge ou afasta. Ex.: centrífugo, vermífugo.
genito-::(latim) Gerado, gerar. Ex.: congênito, genital.
gradu-::(latim) Grau, passo. Ex.: graduado.
herbi-::(latim) Erva. Ex.: herbívoro.
igni-::(latim) Fogo. Ex.: ignição.
lati-::(latim) Largo. Ex.: latitude.
-loquo::(latim) Que fala. Ex.: ventríloquo.
mini-::(latim) Pequeno. Ex.: miniatura.
odori-::(latim) Odor. Ex.: odorífero.
oni-::(latim) Todo. Ex.: onipotente.
pari-::(latim) Parir, igual. Ex.: primípara, multípara.
pisci-::(latim) Peixe. Ex.: piscicultura.
plani-::(latim) Plano. Ex.: planície.
primi-::(latim) Primeiro. Ex.: primigesta, primípara.
reti-::(latim) Reto ou rede. Ex.: retilíneo, retículo.
sesqui-::(latim) Um e meio. Ex.: sesquicentenário.
silvi-::(latim) Selva. Ex.: silvicultura, febre amarela silvestre.
socio-::(latim) Sociedade. Ex.: sociologia.
sono-::(latim) Som. Ex.: sonoro, ultrassonografia.
toni-::(latim) Tom, tensão. Ex.: tônus, isotônico.
veloci-::(latim) Rápido. Ex.: velocidade.
vermi-::(latim) Verme. Ex.: vermífugo.
vitri-::(latim) Vidro. Ex.: humor vítreo.
-voro::(latim) Que come. Ex.: carnívoro.
`);

glos('s',`
AA::Ar ambiente (paciente respirando sem oxigênio suplementar).
ABO::Sistema de grupos sanguíneos A, B, AB e O.
AC::Ausculta cardíaca.
ACM::A critério médico.
ACTH::Hormônio adrenocorticotrófico, produzido pela hipófise.
ACV::Aparelho cardiovascular (no exame físico).
AD::Átrio direito.
AE::Átrio esquerdo.
A/E::Alta e encaminhamento (varia conforme a instituição).
AF::Altura do fundo uterino (também usado para antecedentes familiares).
AIDS::Síndrome da imunodeficiência adquirida, causada pelo HIV.
AIT::Ataque isquêmico transitório.
AP::Ausculta pulmonar (ou antecedentes pessoais).
AR::Aparelho respiratório.
ASG::Acesso salinizado ou heparinizado, conforme padronização da instituição.
ATC::Antes da cirurgia (uso institucional) ou angiotomografia computadorizada.
AVC, AVE::Acidente vascular cerebral (ou encefálico).
AVCh, AVEH::AVC hemorrágico.
AVCi, AVEI::AVC isquêmico.
AVP::Acesso venoso periférico.
B1, B2::Primeira e segunda bulhas cardíacas.
BCNF::Bulhas cardíacas normofonéticas.
BCP::Broncopneumonia.
BCRNF::Bulhas cardíacas rítmicas e normofonéticas.
BEG::Bom estado geral.
BH::Balanço hídrico.
Bic, BIC::Bomba de infusão contínua.
BPM, bpm::Batimentos por minuto.
BQT::Bronquite.
BRD::Bloqueio de ramo direito.
BRE::Bloqueio de ramo esquerdo.
BVA::Broncopneumonia viral aguda (uso local); confirmar na instituição.
CAPD::Diálise peritoneal ambulatorial contínua.
CAT::Cateterismo cardíaco ou Comunicação de Acidente de Trabalho, conforme o contexto.
CAV::Cateter de acesso venoso (uso institucional).
CC::Centro cirúrgico.
CCIH::Comissão de Controle de Infecção Hospitalar.
CDV::Controle de diurese e volume (uso institucional).
CH::Concentrado de hemácias.
CIA::Comunicação interatrial.
CID::Classificação Internacional de Doenças.
CIV::Comunicação interventricular.
CPAP::Pressão positiva contínua nas vias aéreas: ventilação não invasiva com uma pressão única durante toda a respiração (usada, por exemplo, na apneia do sono e no edema agudo de pulmão). Veja também BiPAP.
CPK, CK::Creatinofosfoquinase, enzima muscular.
CPM::Conforme prescrição médica.
Cr::Creatinina.
CT::Cuidados de enfermagem ou contraindicação, conforme o contexto.
CV::Capacidade vital ou cardiovascular, conforme o contexto.
CVC::Cateter venoso central.
CVE::Cardioversão elétrica.
CX::Cirurgia.
D::Direito (lado). Também usado para dia (D1 = primeiro dia).
D1::Primeiro dia (de pós-operatório, de antibiótico etc.).
DC::Débito cardíaco.
DD::Decúbito dorsal.
DDAVP::Desmopressina.
DE::Decúbito esquerdo ou diagnóstico de enfermagem.
DHL, LDH::Desidrogenase lática, enzima.
DIH::Data de internação hospitalar.
DIP::Doença inflamatória pélvica.
DLD::Decúbito lateral direito.
DLE::Decúbito lateral esquerdo.
DM::Diabetes mellitus.
DMH::Dieta para diabético ou dieta modificada (uso institucional).
DO::Declaração de óbito.
DP::Diálise peritoneal ou desvio-padrão.
DPOC::Doença pulmonar obstrutiva crônica.
DRGE::Doença do refluxo gastroesofágico.
DV::Decúbito ventral.
DVE::Derivação ventricular externa.
DVP::Derivação ventriculoperitoneal.
EAP::Edema agudo de pulmão.
ECG::Eletrocardiograma.
ECN::Enterocolite necrosante.
ECO::Ecocardiograma.
EEG::Eletroencefalograma.
EF::Exame físico.
ELA::Esclerose lateral amiotrófica.
EV, IV::Endovenoso (intravenoso).
FA::Fibrilação atrial (ou fosfatase alcalina).
FAV::Fístula arteriovenosa (para hemodiálise).
FC::Frequência cardíaca.
FiO2::Fração inspirada de oxigênio.
FR::Frequência respiratória.
FSH::Hormônio folículo-estimulante.
FV::Fibrilação ventricular.
g::Grama.
G::Gesta (número de gestações). Ex.: G2P1A0.
Hb::Hemoglobina.
HBV::Vírus da hepatite B.
HCV::Vírus da hepatite C.
HD::Hipótese diagnóstica ou hemodiálise.
HDA::Hemorragia digestiva alta ou história da doença atual.
HF::História familiar.
HMG::Hemograma.
HPP::História patológica pregressa (ou hemorragia pós-parto).
HTA, HAS::Hipertensão arterial (sistêmica).
Ht, Htc::Hematócrito.
HVD::Hipertrofia ventricular direita.
HVE::Hipertrofia ventricular esquerda.
IC::Insuficiência cardíaca.
ICC::Insuficiência cardíaca congestiva.
ID::Intradérmico.
IM::Intramuscular (ou infarto do miocárdio).
IMC::Índice de massa corporal.
IPCS::Infecção primária de corrente sanguínea.
IRA::Insuficiência renal aguda (hoje: lesão renal aguda).
IRAS::Infecções relacionadas à assistência à saúde.
IRC::Insuficiência renal crônica (hoje: doença renal crônica).
IST::Infecções sexualmente transmissíveis.
ITU::Infecção do trato urinário.
IVAS::Infecção das vias aéreas superiores.
K::Potássio.
kg::Quilograma.
L::Litro.
LEC::Leito, enfermaria ou lado esquerdo do corpo (uso institucional).
LES::Lúpus eritematoso sistêmico.
LH::Hormônio luteinizante.
LLA::Leucemia linfoide aguda.
LMA::Leucemia mieloide aguda.
LMC::Leucemia mieloide crônica.
LPP::Lesão por pressão.
mEq::Miliequivalente.
mg::Miligrama.
Mg::Magnésio.
min::Minuto.
mL::Mililitro.
MID::Membro inferior direito.
MIE::Membro inferior esquerdo.
mm::Milímetro.
mmHg::Milímetros de mercúrio (unidade de pressão).
MMII::Membros inferiores.
MMSS::Membros superiores.
MP::Marca-passo.
MSD::Membro superior direito.
MSE::Membro superior esquerdo.
MV, MVs::Murmúrio vesicular (som normal da respiração na ausculta).
MV+ sem RA::Murmúrio vesicular presente, sem ruídos adventícios.
Na::Sódio.
N/A::Não se aplica.
NBZ::Nebulização.
NPO, NVO::Nada por via oral (jejum).
NPP::Nutrição parenteral periférica.
NPT::Nutrição parenteral total.
NO::Óxido nítrico.
OBS::Observação.
OD::Olho direito (ou ouvido direito).
OE::Olho esquerdo (ou ouvido esquerdo).
P::Pulso ou para (número de partos), conforme o contexto.
PA::Pressão arterial.
PAD::Pressão arterial diastólica.
PAM::Pressão arterial média.
PAP::Pressão da artéria pulmonar.
PAS::Pressão arterial sistólica.
PaO2::Pressão parcial de oxigênio no sangue arterial (gasometria).
PaCO2, PCO2::Pressão parcial de gás carbônico no sangue.
PAV::Pneumonia associada à ventilação mecânica.
PC::Perímetro cefálico ou parada cardíaca.
PCR::Parada cardiorrespiratória ou proteína C reativa, conforme o contexto.
PCV::Ventilação controlada a pressão.
PEEP::Pressão positiva no final da expiração.
pH::Medida de acidez ou alcalinidade.
PIA::Pressão intra-abdominal (ou pressão intra-arterial).
PIC::Pressão intracraniana.
PICC::Cateter central de inserção periférica.
PIP::Pico de pressão inspiratória.
PNM::Pneumonia.
PO::Pós-operatório.
POI::Pós-operatório imediato.
POT::Pós-operatório tardio.
PS::Pronto-socorro ou pressão de suporte.
PSV::Ventilação com pressão de suporte.
PT::Proteínas totais ou prova tuberculínica, conforme o contexto.
PVC::Pressão venosa central.
QID::Quadrante inferior direito do abdome.
QIE::Quadrante inferior esquerdo do abdome.
QP::Queixa principal.
QRS::Complexo do ECG que representa a despolarização dos ventrículos.
QSD::Quadrante superior direito do abdome.
QSE::Quadrante superior esquerdo do abdome.
QT::Intervalo do ECG (ou quimioterapia).
RA::Ruídos adventícios (sons anormais na ausculta pulmonar).
RAM::Reação adversa a medicamento.
RCD::Rebaixamento do nível de consciência (uso institucional).
RCR::Ritmo cardíaco regular.
REG::Regular estado geral.
RFM::Reflexo fotomotor (resposta da pupila à luz).
RHA::Ruídos hidroaéreos (sons intestinais).
RL::Ringer lactato.
RM, RNM::Ressonância magnética.
RN::Recém-nascido.
ROP::Retinopatia da prematuridade.
RPA::Recuperação pós-anestésica.
rpm::Respirações por minuto (ou rotações por minuto).
RS::Ritmo sinusal.
RTU::Ressecção transuretral.
RX::Radiografia.
SAE::Sistematização da Assistência de Enfermagem.
SAMU::Serviço de Atendimento Móvel de Urgência.
SARS-CoV-2::Coronavírus causador da COVID-19.
SC::Subcutâneo.
SCA::Síndrome coronariana aguda.
seg::Segundo.
SF::Soro fisiológico (cloreto de sódio 0,9%).
SG::Soro glicosado.
SIC::Segundo informações colhidas (relato do paciente ou acompanhante).
SIMV::Ventilação mandatória intermitente sincronizada.
SL::Sublingual.
S/N::Se necessário.
SNC::Sistema nervoso central.
SNE::Sonda nasoenteral.
SNG::Sonda nasogástrica.
SOG::Sonda orogástrica.
SpO2::Saturação periférica de oxigênio (oxímetro de pulso).
SSVV::Sinais vitais.
SVA::Sonda vesical de alívio.
SVD::Sonda vesical de demora.
T, Tax::Temperatura (axilar).
T3, T4::Hormônios da tireoide.
TC::Tomografia computadorizada.
TCE::Traumatismo cranioencefálico.
TCLE::Termo de consentimento livre e esclarecido.
TGO, AST::Aspartato aminotransferase, enzima do fígado e do músculo.
TGP, ALT::Alanina aminotransferase, enzima do fígado.
TOT::Tubo orotraqueal.
TP, TAP::Tempo de protrombina (atividade de protrombina).
TSH::Hormônio estimulante da tireoide.
TTPa::Tempo de tromboplastina parcial ativada.
TU::Tumor.
TV::Taquicardia ventricular (ou toque vaginal).
TVP::Trombose venosa profunda.
TVS, TPSV::Taquicardia supraventricular.
TX::Transplante.
U, UI::Unidade, unidade internacional (escrever por extenso para evitar erro).
UF::Ultrafiltração (na hemodiálise).
Ur::Ureia.
US, USG::Ultrassonografia.
UTI::Unidade de terapia intensiva.
UPA::Unidade de pronto atendimento.
VAS::Vias aéreas superiores.
VC::Volume corrente.
VCV::Ventilação controlada a volume.
VD::Ventrículo direito.
VE::Ventrículo esquerdo.
VJD, VJE::Veia jugular direita, veia jugular esquerda.
VM::Ventilação mecânica.
VMI::Ventilação mecânica invasiva.
VNI::Ventilação não invasiva.
VO::Via oral.
VPP::Ventilação com pressão positiva.
VR::Via retal.
VS::Volume sistólico.
VSCD, VSCE::Veia subclávia direita, veia subclávia esquerda.
2T, 3T::Ritmo cardíaco em dois tempos (normal) ou três tempos (presença de B3 ou B4).
+/4+::Escala de cruzes para graduar achados como edema (sinal de Godet), de 1+ a 4+.
`);
