# EnfBase

Conhecimento que fortalece a Enfermagem.

## Guia de Medicamentos

Guia de bolso para estudo de enfermagem: 249 medicamentos hospitalares e de farmácia, em ordem alfabética, com diluição, reconstituição, posologia, efeitos adversos, indicações e cuidados de enfermagem. Inclui quiz com cerca de 1.380 perguntas, desempenho por matéria, favoritos, login com nome de usuário ou conta Google, tela inicial (dashboard), aba PCR e Arritmias, aba Termos (glossário com pesquisa), aba Instrumentos com quiz e calculadoras (gotejamento, regra de três e drogas vasoativas em BIC).

Autoria: **Thiago Moreira Chaves**, Estudante de Enfermagem.

Site publicado: https://enfbase.com.br (o endereço antigo https://enfbase.vercel.app continua funcionando)

> Material de estudo com doses usuais para adultos. Sempre confira a prescrição, a bula e o protocolo da sua instituição.

## Arquivos

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Página do app (telas, estilos e login) |
| `app.js` | Lógica: guia, ficha, favoritos, quiz, desempenho, perfil e cálculos |
| `data.js` a `data4.js`, `data6.js` | Fichas dos medicamentos e perguntas do quiz |
| `data5.js` | Apresentações por via (IV, IM, VO, tópica etc.) |
| `data8.js` | Antídotos e antagonistas |
| `compat.js` | Compatibilidade em Y: conteúdo educativo próprio e perguntas do quiz |
| `data10.js` | Mais 30 medicamentos (letras Q, U e Z, entre outras), com vias, antídotos e perguntas |
| `data11.js` | Mais 30 medicamentos (soros, cardiologia, psiquiatria, antibióticos, obstetrícia e outros) |
| `data12.js` | Mais 30 medicamentos (Dorflex, Neosaldina, nimesulida, dabigatrana, tenecteplase, metilergometrina, carvão ativado, azul de metileno e outros) |
| `data13.js` | Mais 30 medicamentos (valsartana, sacubitril + valsartana, daptomicina, voriconazol, Buscopan Composto, fenoterol, pregabalina, oxicodona, desmopressina, hidroxocobalamina, idarucizumabe e outros) |
| `escalas.js`, `escalas2.js` | 27 escalas clínicas com calculadora e perguntas do quiz |
| `feridas.js` | Feridas e curativos: conteúdo, desenhos e perguntas do quiz |
| `risco.js` | Classificação de risco: conteúdo, exercícios e perguntas do quiz |
| `sugest.js` | Aba Sugestões: envia ideias pela função `api/erro.js` (pasta `sugestoes/` no Blob) |
| `busca.js` | Busca geral da tela inicial (todo o conteúdo, tolerante a erro de digitação) |
| `glos1.js` a `glos7.js` | Aba Termos: glossário com cerca de 2.370 itens (1.650 termos técnicos), siglas, prefixos, sufixos e radicais, com pesquisa (definições escritas para o EnfBase) |
| `instr.js` | Aba Instrumentos: cerca de 30 materiais com fotos reais do Wikimedia Commons (licenças livres, com crédito) e desenhos próprios em SVG, tabelas de cores e tamanhos (jelco, agulhas, escalpe, sondas), como usar e cuidados |
| `pcr.js` | Aba PCR e Arritmias (resumo do autor, macete, Protocolo CAGADA, traçados de ECG em SVG) e o quiz da aba |
| `sw.js`, `manifest.webmanifest`, `icon.svg` | Instalação como app e uso offline |
| `android/` | APK antigo para Android e seu código-fonte (versão anterior, sem login) |

## Login

As contas ficam salvas no navegador de cada aparelho (localStorage), com a senha guardada como hash SHA-256. Não há servidor: a conta não passa de um aparelho para outro.

## Instalar no celular

- **Android (Chrome):** abrir o site, menu ⋮ → **Instalar app**.
- **iPhone (Safari):** abrir o site, Compartilhar → **Adicionar à Tela de Início**.

## Publicar

É um site estático, sem etapa de build. Na Vercel, importe este repositório sem framework e sem comando de build.

## Aviso, privacidade e termos

No primeiro acesso, a plataforma mostra o aviso de uso educacional, com as opções "Li e concordo — Continuar" e "Sair da plataforma". O aviso fica disponível depois em Perfil → Sobre o EnfBase, junto com a Política de privacidade e os Termos de uso. As contas (com nome de usuário e senha ou com Google) e os dados de estudo ficam no aparelho e numa cópia privada na nuvem (Vercel Blob, pela função `api/conta.js`). A senha é conferida no servidor e guardada só como hash scrypt com salt; após 5 tentativas erradas o login fica bloqueado por 10 minutos. O usuário pode excluir a conta, no aparelho e na nuvem, em Perfil → Excluir minha conta.
