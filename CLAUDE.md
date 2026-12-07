# EnfBase — regras do projeto

Site de estudo de Enfermagem (https://enfbase.com.br), criado por Thiago Moreira Chaves, Estudante de Enfermagem. Textos do site em português do Brasil.

## Regras pedidas pelo autor
- **Todo conteúdo novo deve ter quiz.** Ao criar uma aba, seção ou lote de conteúdo, crie também as perguntas e uma matéria no quiz (`CAT`/`CATS` em `app.js`, perguntas montadas em `bank()`), com link de volta ao conteúdo.
- Mudanças grandes de layout ou de conteúdo: publique primeiro numa versão de teste (ramo `dashboard`, deploy de preview na Vercel) e só vá para produção depois do "pode publicar".
- Medicamentos novos seguem o mesmo padrão das fichas (vias em `FORMAS`, antídoto em `ANTI`, referências em `REFS`, 2 perguntas em `q`).
- Não usar textos, imagens ou logos de terceiros (ebooks, posts de Instagram, editoras). Escrever com texto próprio e desenhar as ilustrações (SVG) ou usar fotos com licença livre e crédito (Wikimedia Commons).
- Não pedir nem guardar dados de pacientes.

## Publicação
- A cada mudança, aumente `CACHE` em `sw.js` e inclua arquivos novos em `FILES` e no `index.html`.
- Produção: ramo `main`, projeto Vercel `enfbase` (time `tiosam`).
