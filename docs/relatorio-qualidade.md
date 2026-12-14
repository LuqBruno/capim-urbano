# Relatório de qualidade

Atualizado em 14/12/2026, depois da retirada do catálogo, da administração e do Supabase.

## O que mudou no peso do site

| | Antes | Depois |
|---|---|---|
| Pasta publicada (`dist/`) | 41 MB (incluía fotos originais de até 17 MB que nenhuma página usava) | 4,6 MB |
| JavaScript | bundle com o `supabase-js` no catálogo e na administração | só menu, abertura da home e varal (cerca de 13 KB no total) |
| Fotos no celular | as fotos antigas (capim, oficina, Juliana) só tinham o tamanho grande | todas as fotos têm uma versão de 640px servida por `srcset` |
| Requisições a terceiros | Google Fonts e Supabase | só Google Fonts |

## Testes automáticos

- `npm test`: 11 testes (traduções com as mesmas chaves nas três línguas, só três serviços, planos da assinatura, link do WhatsApp e física do varal).
- `npm run test:e2e`: 15 testes no Chromium. Cobrem as 6 páginas nas 3 línguas em 375, 768 e 1280 px (sem rolagem horizontal, erros de console ou imagens quebradas), a página da assinatura (calendário, troca, cuidados, planos e links do WhatsApp), a abertura da home, o varal, o seletor de idioma, a 404, o sitemap e o axe-core (WCAG 2.2 AA) em celular e desktop.

## O que a automação não cobre

Leitor de tela real, Safari e Firefox, e aparelhos físicos. Vale abrir o site publicado num iPhone e num Android antes de divulgar.
