# Bruno Barreto · Portfólio

Portfólio estático em React, Vite e TypeScript. A versão principal é o Estúdio, com tipografia serifada, verde suave e apresentação dos projetos guiada pela rolagem. O contato usa e-mail direto e o site não depende de backend ou banco de dados.

## Editar o conteúdo

O conteúdo apresentado está em **`frontend/src/data/portfolio.ts`**:

- `profile.intro` e `profile.about`: apresentação e seção sobre mim;
- `projects`: projetos selecionados, desafios, soluções, contribuições, tecnologias e capturas;
- `skillGroups`: habilidades agrupadas;
- `profile`: links de contato, foto e currículo.

A foto fica em `frontend/public/portrait.jpg`; o currículo para download, em `frontend/public/curriculo-bruno-barreto.pdf`. As seis capturas reais ficam em `frontend/public/projects/`. Foram obtidas executando as interfaces dos repositórios em ambiente local, com sessão simulada e dados, marcas, operações, pessoas, locais e documentos fictícios. Requisições externas e APIs reais foram bloqueadas durante as capturas. Essa condição aparece nas imagens e na galeria do site.

O componente `StudioScrollStory.tsx` apresenta os três projetos em uma seção fixa durante a rolagem nativa. O progresso controla a posição da imagem, a troca das duas capturas de cada projeto e a mudança de capítulo. O diálogo compartilhado em `templates/shared.tsx` permite explorar as telas e os detalhes. Cada entrada de `projects.screenshots` tem `src`, `label` e `alt`. A proveniência das imagens está em `frontend/public/projects/provenance.json`.

A apresentação carrega diretamente do código e funciona como site estático. Não há API, seed, migração ou banco de dados para iniciar.

## Desenvolvimento

```sh
cd frontend
npm ci
npm run dev
```

O Vite abre na porta 5173. O contato usa `mailto:` e não registra mensagens em servidor.

## Validação

```sh
cd frontend
npm run build
```


## Produção com Docker

```sh
docker compose up --build
```

Frontend em `http://localhost:8080`. O deploy usa apenas o container estático do frontend.

## Estrutura

```text
frontend/src/
  data/portfolio.ts       Conteúdo editorial tipado
  templates/             Estúdio principal, sequência de rolagem, opções e diálogo
  components/            Componentes da versão editorial anterior
  styles/                Tokens globais e estilos responsivos
```

A fonte Instrument Serif, nas versões regular e itálica, é hospedada localmente e distribuída com sua licença SIL Open Font License em `frontend/public/fonts/InstrumentSerif-OFL.txt`. Não há chamadas externas para fontes. O site respeita movimento reduzido, tem atalho para pular ao conteúdo e utiliza diálogos nativos com suporte a Escape e foco por teclado.

## Templates para comparação

O Estúdio é a versão principal em `/`. A versão editorial anterior está em `/?versao=anterior`. As rotas de comparação continuam disponíveis:

- `/templates`: página para comparar as propostas e consultar as referências;
- `/templates/indice`: composição pessoal compacta inspirada na organização de conteúdo de Paco Coursey;
- `/templates/contraste`: identidade lateral fixa e coluna de conteúdo escura inspiradas em Brittany Chiang;
- `/templates/estudio`: identidade tipográfica ampla e apresentação visual de trabalho, com referências de Dennis Snellenberg e Rauno Freiberg.

O código está em `frontend/src/templates/`. Cada composição tem seu próprio componente; a galeria dos projetos e os links usam o mesmo conteúdo de `data/portfolio.ts`. As cores e regras ficam em `templates.css`, com seletores isolados da página principal. As referências foram consultadas visualmente; os templates usam somente a foto, os textos e as capturas de Bruno.

Os HTMLs exportados para comparação incluem imagens e fontes e funcionam sem um servidor. Cada HTML exportado contém as três opções e a página de comparação; a navegação funciona dentro do próprio arquivo, inclusive sem conexão. O contato dos templates usa e-mail direto.

## Rolagem do Estúdio e capturas

`StudioScrollStory.tsx` usa `position: sticky`, eventos passivos e `requestAnimationFrame`, sem interceptar roda do mouse ou gestos. Os botões no rodapé da apresentação permitem ir a qualquer projeto. Em movimento reduzido ou janelas com até 620 px de altura, a seção vira uma lista estática com todos os projetos.

As imagens públicas usam o sufixo `-demo-` e trazem a identificação de dados fictícios. Os arquivos anteriores foram substituídos também nos HTMLs, miniaturas e pacotes exportados. Para novas capturas, mantenha sessão e respostas simuladas e revise o conteúdo visível antes de exportar.
