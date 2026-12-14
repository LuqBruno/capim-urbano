# Matriz de requisitos

Rastreabilidade entre os cards do Trello, o código e os testes. Situação: **atendido**, **parcial**, **pendente** ou **retirado**.

Em 14/12/2026 o Product Owner decidiu que o site fica só com os três serviços do ateliê. O catálogo, a página de produto, o pedido personalizado e a administração foram retirados, junto com a integração com o Supabase. O código continua no histórico do git (até o commit `8fb9594`).

| Card | Requisito | Situação | Onde está | Testes |
|---|---|---|---|---|
| US01 | Ver catálogo com foto, nome, categoria, preço, disponibilidade e prazo | retirado | — | — |
| US02 | Filtrar o catálogo por ocasião, cor e faixa | retirado | — | — |
| US03 | Pedido personalizado | retirado (a conversa começa direto no WhatsApp) | — | — |
| US04 | Cuidados, durabilidade e prazo | atendido para a assinatura (cuidados) | `src/paginas/Assinatura.astro` | `e2e` (assinatura) |
| US05 | Mensagem de WhatsApp com o que a pessoa quer | atendido | `src/lib/whatsapp.js`, mensagens por serviço e por plano em `src/i18n/site.js` | `i18n` (link e planos), `e2e` (links dos planos) |
| US06 | Administração de produtos | retirado | — | — |
| RN01 | Disponibilidade, preço e prazo dos produtos | retirado | — | — |
| RN02 | Personalização validada antes do WhatsApp | retirado | — | — |
| NFR01 | Responsivo em celular, tablet e desktop | atendido | `src/styles/global.css` (Tailwind) e classes utilitárias nas páginas | `e2e` (6 páginas × 3 línguas em 375, 768 e 1280 px) |
| NFR02 | Acessibilidade e desempenho | atendido (falta a verificação manual com leitor de tela e outros navegadores) | todo o site | `e2e` (axe-core WCAG 2.2 AA, `alt`, `lang`, teclado); [relatório](relatorio-qualidade.md) |
| DS01 | Design system (paleta, tipografia, componentes) | parcial | tokens no `@theme` de `src/styles/global.css`, componentes em `src/components/` | n/a |
| DEV01 | Estrutura técnica, WhatsApp e testes | atendido | `src/`, `tests/` | 11 testes de regras + 15 de telas |
