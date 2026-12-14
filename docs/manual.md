# Manual do projeto

## Para quem visita o site

1. **Início** (`index.html`): apresenta o ateliê e os três serviços. "Conhecer os serviços" leva ao índice; "Falar no WhatsApp" abre a conversa com uma mensagem pronta.
2. **Serviços:** cada serviço tem uma página própria (Assinatura floral, Eternização de flores e Oficinas florais) e termina com um botão de WhatsApp que já diz de qual serviço se trata.
3. **Assinatura floral:** mostra o conceito ("todo mês uma cor, todo mês uma causa"), o calendário de cores, as quatro etapas, a troca mensal (arranjos para vasos de 20 × 10 cm), os cuidados e os três planos do contrato anual. Cada plano tem o botão **Quero este plano**, que abre o WhatsApp dizendo qual plano interessa. No topo, **Ver os planos** desce direto até eles.
4. **Contato:** WhatsApp, Instagram e atalhos de conversa por serviço. O ateliê não tem loja aberta ao público; encontros presenciais são combinados com antecedência.
5. **Idioma:** o seletor PT · EN · ES no cabeçalho (no celular, dentro do menu) leva à mesma página em português, inglês ou espanhol. A mensagem do WhatsApp sai na língua escolhida.

## Para quem mantém o site

- **Rodar:** `npm install` (uma vez; Node 22.23.4 ou superior) e `npm run dev` (http://localhost:4321). Para o site final: `npm run build` gera `dist/`.
- **Testes:** `npm test` (traduções, serviços, planos, WhatsApp e varal) e `npm run test:e2e` (faz o build e testa as telas; precisa do `playwright` e de um Chromium).
- **Publicar:** o push na `main` dispara `.github/workflows/deploy.yml` (testes, build e GitHub Pages). O site fica em `https://<usuário>.github.io/<repositório>/`.
- **Mudar textos:** ficam em `src/i18n/site.js`, sempre nas três línguas. `npm test` avisa se faltar uma tradução.
- **Mudar os planos da assinatura:** em `src/i18n/site.js`, chave `assinatura.planos` de cada língua: nome, descrição, valor e a mensagem do WhatsApp. Os valores vêm do ateliê; não use valores de exemplo.
- **Mudar o número do WhatsApp:** só a constante `WHATSAPP` em `src/lib/whatsapp.js`; todos os links do site são montados a partir dela.
- **Fotos novas:** salve em `public/imagens/web/` como `.webp` (até 1600px de largura) e gere também a versão `-640.webp` para o celular. `src/lib/fotos.js` monta o `srcset` sozinho.
- Rastreabilidade: [matriz-de-requisitos.md](matriz-de-requisitos.md). Qualidade: [relatorio-qualidade.md](relatorio-qualidade.md).
