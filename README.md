<p align="center">
  <img src="public/imagens/web/capimlogo.webp" alt="Logotipo da Capim Urbano Ateliê Floral" width="180">
</p>

<h1 align="center">Capim Urbano — Ateliê Floral</h1>

<p align="center">
  Site do ateliê de flores desidratadas de Tubarão (SC): assinatura floral, eternização de flores e oficinas florais.<br>
  Todo contato acontece pelo WhatsApp.
</p>

<p align="center">
  <sub>Feito por <a href="https://github.com/gstvdc"><strong>Gustavo Constante</strong></a> e <a href="https://github.com/LuqBruno"><strong>Bruno Luque</strong></a></sub>
</p>

<p align="center">
  <img src="docs/img/home-desktop.webp" alt="Página inicial do site no computador" width="640">
</p>

Planejamento e andamento ficam no Trello:
[Capim Urbano — Kanban de Requisitos, Design e Desenvolvimento](https://trello.com/b/l6GKHhLH/capim-urbano-kanban-de-requisitos-design-e-desenvolvimento)

## Em resumo

| | |
|---|---|
| **O que é** | Site institucional com os três serviços do ateliê e conversa pelo WhatsApp |
| **Feito com** | [Astro](https://astro.build/) (site estático), JavaScript leve no navegador e [Tailwind CSS](https://tailwindcss.com/) 4. Sem banco de dados e sem login |
| **Serviços** | Assinatura floral, Eternização de flores e Oficinas florais |
| **Idiomas** | Português na raiz do site, inglês em `en/` e espanhol em `es/`, com seletor de idioma no cabeçalho |
| **Como publica** | A cada push na `main`, o GitHub Actions faz o build e publica a pasta `dist/` no GitHub Pages (veja [Publicação](#publicação)) |
| **Pensado para** | Celular primeiro: é por onde a maior parte das pessoas chega |

> **14/12/2026:** o catálogo, a página de produto, o pedido personalizado, a administração e a integração com o Supabase foram retirados a pedido do Product Owner, junto com a página de arranjos e presentes. O site ficou só com os três serviços, e a página da assinatura foi completada com o material oficial do ateliê (conceito, calendário de cores, etapas, troca mensal, cuidados e os três planos). O código antigo continua no histórico do git.

## Primeiros passos

Requer **Node 22.23.4 ou superior** (exigência do Astro 7) e npm.

```bash
npm install          # uma vez
npm run dev          # servidor de desenvolvimento em http://localhost:4321
npm run build        # gera o site estático em dist/
npm run preview      # serve o dist/ para conferir o resultado final
```

A pasta `dist/` é o site pronto: qualquer hospedagem estática serve (Netlify, Vercel, GitHub Pages, Cloudflare Pages…).

## Fluxo de trabalho

1. **Código ou textos do site:** edite em `src/` (os textos ficam em `src/i18n/site.js`, nas três línguas), confira com `npm run dev` e rode os testes.
2. **Antes de entregar:** `npm test` e `npm run test:e2e` passando, e as páginas conferidas em 375px (celular) e 1280px (desktop), sem rolagem horizontal e sem erros no console.
3. **Publicar:** é automático. O push na `main` dispara o workflow, que roda os testes, faz o build e publica.

## Publicação

O site é publicado no **GitHub Pages** pelo workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): a cada push na `main` ele instala as dependências, roda `npm test`, faz `npm run build` e publica a pasta `dist/`.

**Configuração única (no GitHub):** em *Settings → Pages → Build and deployment → Source*, escolha **GitHub Actions** (já está feito neste repositório). Se ficar em "Deploy from a branch", o GitHub tenta construir o repositório com **Jekyll** e o build falha, porque os arquivos `.astro` começam com `---` e o Jekyll os lê como YAML.

- O endereço padrão é `https://<usuário>.github.io/<repositório>/`. Por isso o workflow define `BASE_PATH=/<repositório>` e `SITE_URL`, e o `astro.config.mjs` usa esses valores. Localmente e nos testes eles ficam vazios e o site é servido na raiz.
- Com domínio próprio, defina `BASE_PATH` como `/` (ou remova a variável) e `SITE_URL` com o domínio.

## Páginas

O corpo de cada página fica em `src/paginas/<Nome>.astro` e recebe a língua. `src/pages/<nome>.astro` publica a versão em português como `<nome>.html`, e `src/pages/[lingua]/[pagina].astro` publica as versões em inglês e espanhol como `en/<nome>.html` e `es/<nome>.html`. A página 404 existe só em português.

| Página | Arquivo | Conteúdo |
|---|---|---|
| Início | `index.html` | Abertura "atravessar o capim", manifesto, os três serviços, o ateliê, Instagram com o varal de fotos e chamada final |
| Serviços | `servicos.html` | Índice dos três serviços e como funciona o atendimento |
| Assinatura floral | `assinatura-floral.html` | Conceito, calendário de cores, quatro etapas, troca mensal (vasos de 20 × 10 cm), cuidados e os três planos do contrato anual, cada um com seu link de WhatsApp |
| Eternização de flores | `eternizacao-de-flores.html` | Processo de preservação e peças do ateliê |
| Oficinas florais | `oficinas-florais.html` | Públicos, benefícios, formatos e quem conduz |
| Contato | `contato.html` | WhatsApp, Instagram e atalhos de conversa por serviço |

## Regras do conteúdo

- **Não invente dados do negócio.** Preços, prazos, números e depoimentos só entram quando vêm do ateliê. Os valores dos planos da assinatura (R$ 98,00, R$ 176,00 e R$ 254,00 por mês, contrato de 12 meses) vêm do material oficial "Assinatura Floral"; ao mudar, atualize `assinatura.planos` em `src/i18n/site.js` nas três línguas.
- Número do WhatsApp: `5548991765295`, definido só em `src/lib/whatsapp.js` (`WHATSAPP`). Todos os links `wa.me` são montados por `montarLinkWhatsApp`.
- O ateliê não tem loja aberta ao público; o atendimento é personalizado e começa sempre numa conversa.

## Estrutura do projeto

```
astro.config.mjs            configuração do Astro (saída estática, páginas como nome.html)
package.json                scripts e dependências (astro; tailwind e axe-core no desenvolvimento)
src/pages/*.astro           uma página por arquivo; só chamam o componente de src/paginas/ em português
src/pages/[lingua]/[pagina].astro  gera as páginas em en/ e es/
src/paginas/                corpo das páginas (Inicio, Servicos, Assinatura, Eternizacao, Oficinas, Contato), com a prop lingua
src/i18n/site.js            textos das páginas nas três línguas
src/i18n/interface.js       línguas e textos usados pelos scripts (menu e varal)
src/i18n/rotas.js           prefixo dos arquivos fora da raiz, links entre línguas e links do WhatsApp
src/pages/404.astro         página de erro (404.html), fora dos buscadores
src/pages/robots.txt.js     gera robots.txt (aponta o sitemap)
src/pages/sitemap.xml.js    gera sitemap.xml das páginas nas três línguas, com os endereços alternativos
src/layouts/Base.astro      <head>, cabeçalho, rodapé e scripts comuns a todas as páginas
src/components/             Header, Footer, Icone (ícones de traço), Varal, Topo (título e nota das páginas internas), Chamada (chamada final), Passos e Migalhas
src/styles/global.css       Tailwind (tema com as cores, fontes e medidas da marca), base, componentes e o herbário
src/scripts/site.js         menu, animações e rolagem
src/scripts/hero.js         abertura da home: campo de capim em canvas e janela em arco que abre com a rolagem
src/scripts/varal.js        interação e animação do varal de fotos da home
src/lib/whatsapp.js         número do ateliê e montagem dos links do WhatsApp
src/lib/fotos.js            versões de 640px das fotos (srcset) e foco do enquadramento por dispositivo
src/lib/varal-core.js       física do varal (cordão, mola e balanço), sem DOM e testada em Node
public/imagens/web/         fotos otimizadas (.webp, cada uma com a versão -640.webp para o celular)
public/imagens/marca/       logo oficial
tests/                      testes automatizados
docs/                       manual, matriz de requisitos e relatório de qualidade
```

## Testes

```bash
npm test             # traduções (mesmas chaves nas três línguas), três serviços, planos da assinatura, link do WhatsApp e física do varal
npm run test:e2e     # constrói o site e testa as telas: responsividade (375/768/1280px) nas três línguas, assinatura, hero, varal, idiomas e axe-core (WCAG 2.2 AA)
```

Os testes de tela abrem o `dist/` e usam o pacote `playwright` (`npm i -g playwright`, com `NODE_PATH` apontando para a pasta global de módulos) e um Chromium. Sem o pacote, eles são ignorados. Use `CHROMIUM_PATH=/caminho/do/chromium` para apontar um navegador específico.

## Documentação

- [Manual](docs/manual.md): como o site funciona para quem visita e para quem mantém.
- [Matriz de requisitos](docs/matriz-de-requisitos.md): cards do Trello, código e testes.
- [Relatório de qualidade e desempenho](docs/relatorio-qualidade.md).
- [AGENTS.md](AGENTS.md): guia para quem mexe no código (pessoas e agentes de IA).

## Pendências conhecidas

1. **Traduções:** os textos em inglês e espanhol foram escritos a partir do português e ainda precisam da revisão de alguém fluente.
2. **Testes manuais que a automação não cobre:** leitor de tela real, Safari e Firefox, aparelhos físicos.
3. **Projeto do Supabase:** o site não usa mais o banco. Se o projeto `gkpiwqztgzkuxvwrkpiy` não for mais necessário, ele pode ser pausado ou apagado pelo painel do Supabase.

## Créditos

Feito por **Gustavo Constante** ([@gstvdc](https://github.com/gstvdc)) e **Bruno Luque** ([@LuqBruno](https://github.com/LuqBruno)), para a Capim Urbano Ateliê Floral.

## Identidade visual

O site segue o conceito **Herbário Capim Urbano**: como o ateliê preserva flores, o site se apresenta como um herbário vivo, o arquivo onde espécimes são prensados, numerados e etiquetados.

| Elemento do herbário | Onde aparece |
|---|---|
| Papel de arquivo | grão sutil no fundo de papel de todas as páginas |
| Atravessar o capim | abertura da home (`src/scripts/hero.js`): um campo de capim-dos-pampas desenhado em canvas com perspectiva real fica na frente da foto principal, em arco. O ponteiro gira a câmera e sopra as hastes; ao rolar, o palco fica preso, a câmera entra no campo (que se dissolve) e a janela em arco se abre até a tela inteira, terminando na ficha "Natureza preservada". Com menos movimento ou sem JavaScript, texto e foto em arco ficam parados |
| O ateliê desperta | entrada da home na primeira visita da sessão (cerca de 1,4 s): marca e menu surgem, o título é revelado por linhas, a foto abre no arco e o capim aparece por último. Ao voltar de outra página, ou com menos movimento, o conteúdo aparece pronto |
| Janela em arco de estufa | foto principal da home, foto do ateliê, foto do conceito e o antes/depois da troca na assinatura (token `--arch`) |
| Varal de secagem | apoio discreto na seção do Instagram, perto do fim da home: fotos do ateliê como polaroids presas num cordão que cede (`src/components/Varal.astro`), menores e sem autoplay; arraste, clique, use ←/→ ou os botões. O componente ainda aceita `autoplay` (com botão de pausa) se for usado em outro lugar |
| Carimbo da coleção | selo "Herbário Capim Urbano · Tubarão · SC" no canto do rodapé, que gira só com a rolagem (parado com menos movimento) |
| Espécime não catalogado | a página 404 traz uma ficha "Nº 404" com o raminho |
| Folhear o arquivo | o movimento do site: a página vira como uma folha ao navegar (transições de visualização, com o cabeçalho parado) e as fotos grandes respiram levemente com a rolagem. Tudo em CSS e tudo para com `prefers-reduced-motion` |
| Calendário de cores | na assinatura, os meses de exemplo (Setembro Amarelo, Outubro Rosa, Novembro Azul) aparecem como amostras em arco com a cor da campanha |

Os elementos decorativos têm `aria-hidden` e o movimento para quando a pessoa pede menos animação no sistema (`prefers-reduced-motion`). O CSS do conceito fica no fim de `src/styles/global.css`, depois dos componentes, para vencer as regras anteriores.

- **Marca:** a logo oficial (letras grafite e "ateliê floral" manuscrito) está em `public/imagens/marca/`: `logo-sobre-papel.webp` (manuscrito em sálvia, usada no cabeçalho) e `logo-sobre-salvia.webp` (manuscrito branco, usada no rodapé, que reproduz o cartão da marca).
- **Paleta da marca** (medida na logo): sálvia `#b1aa97`, grafite `#5b5852` e branco, sobre papel claro `#f6f4ef`. O destaque de textos e links é o sálvia-grafite `#6e6a5a` (`--acento`). Texto sobre sálvia usa `#3d3b36` (`--sobre-salvia`) para manter o contraste AA. O vinho fica reservado para avisos de erro.
- **Tipografia:** **Montserrat**, a fonte oficial da loja, no texto e nos títulos (títulos em peso leve, 300, com espaçamento negativo; destaques em itálico), e **Allura** só no manuscrito "plantar beleza, colher alegria". O token `font-serif` continua existindo com o papel de "título/destaque", na mesma família.
- Os tokens ficam no `@theme` de `src/styles/global.css` e viram classes do Tailwind (`bg-paper`, `text-acento`, `font-serif`, `rounded-arch`…). A paleta padrão do Tailwind está desligada: só existem as cores da marca.
- Meta de acessibilidade: foco visível, alvos de toque de 44px ou mais, `alt` em todas as fotos e navegação por teclado.
