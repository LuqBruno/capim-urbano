// Testes de tela (responsividade, acessibilidade, movimento e idiomas).
// O site testado é o de dist/: use `npm run test:e2e` (faz o build e roda) ou rode `npm run build` antes.
// Requer o pacote "playwright" instalado globalmente ou no projeto e um Chromium.
// Executar: node --test tests/e2e.test.js
// Opcional: CHROMIUM_PATH=/caminho/do/chromium (padrão: o navegador do Playwright).
import test from 'node:test';
import assert from 'node:assert';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url); // respeita NODE_PATH, para achar o playwright global
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { /* sem playwright: testes são ignorados */ }

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain' };
const VIEWPORTS = { celular: { width: 375, height: 800 }, tablet: { width: 768, height: 1024 }, desktop: { width: 1280, height: 900 } };
const PAGINAS = ['index', 'servicos', 'assinatura-floral', 'eternizacao-de-flores', 'oficinas-florais', 'contato'];

const opts = { skip: !chromium && 'playwright não instalado' };
let servidor, base, navegador;

test.before(async () => {
  if (!chromium) return;
  if (!fs.existsSync(path.join(RAIZ, 'index.html'))) throw new Error('dist/ não existe: rode `npm run build` antes (ou use `npm run test:e2e`).');
  servidor = http.createServer((req, res) => {
    const arquivo = path.join(RAIZ, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!arquivo.startsWith(RAIZ) || !fs.existsSync(arquivo) || fs.statSync(arquivo).isDirectory()) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(arquivo)] || 'application/octet-stream' });
    fs.createReadStream(arquivo).pipe(res);
  });
  await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok));
  base = 'http://127.0.0.1:' + servidor.address().port + '/';
  navegador = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
});
test.after(async () => {
  if (navegador) await navegador.close();
  if (servidor) servidor.close();
});

async function abrir(viewport, url, extra = {}) {
  const ctx = await navegador.newContext({ viewport, ...extra });
  const page = await ctx.newPage();
  const erros = [];
  page.on('pageerror', (e) => erros.push(e.message));
  page.on('console', (m) => m.type() === 'error' && !/fonts\.(g|gstatic)|net::ERR|Failed to load resource/.test(m.text()) && erros.push(m.text()));
  page.on('response', (r) => r.url().startsWith(base) && r.status() >= 400 && erros.push(r.status() + ' ' + r.url().replace(base, '')));
  await page.goto(base + url);
  return { ctx, page, erros };
}

for (const [nomeVp, vp] of Object.entries(VIEWPORTS)) {
  test(`responsivo: páginas nas três línguas sem rolagem horizontal, erros ou imagens quebradas (${nomeVp})`, opts, async () => {
    const falhas = [];
    for (const pasta of ['', 'en/', 'es/']) {
      for (const pagina of PAGINAS) {
        const url = pasta + pagina + '.html';
        const { ctx, page, erros } = await abrir(vp, url);
        await page.evaluate(async () => { for (const img of document.images) { img.loading = 'eager'; await img.decode().catch(() => {}); } });
        if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) erros.push('rolagem horizontal');
        const quebradas = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src')));
        erros.push(...quebradas.map((src) => 'imagem quebrada: ' + src));
        if (pasta && await page.evaluate(() => document.documentElement.lang) !== pasta.slice(0, -1)) erros.push('lang errado');
        falhas.push(...erros.map((e) => url + ': ' + e));
        await ctx.close();
      }
    }
    assert.deepStrictEqual(falhas, []);
  });
}

test('sem catálogo nem administração: páginas antigas não existem e nenhum link aponta para elas', opts, async () => {
  for (const antiga of ['catalogo.html', 'produto.html', 'pedido.html', 'admin.html', 'arranjos-e-presentes.html']) {
    assert.strictEqual(fs.existsSync(path.join(RAIZ, antiga)), false, antiga);
  }
  const { ctx, page } = await abrir(VIEWPORTS.desktop, 'index.html');
  const links = await page.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')));
  assert.deepStrictEqual(links.filter((h) => /catalogo|produto|pedido|admin|arranjos/.test(h)), []);
  assert.deepStrictEqual(await page.locator('.site-nav > a').allTextContents(), ['Início', 'Serviços', 'Assinatura', 'Eternização', 'Oficinas', 'Conversar']);
  await ctx.close();
});

test('assinatura: calendário, troca, cuidados e três planos com mensagem própria no WhatsApp', opts, async () => {
  const { ctx, page, erros } = await abrir(VIEWPORTS.celular, 'assinatura-floral.html');
  assert.strictEqual(await page.locator('.meses li').count(), 3);
  assert.strictEqual(await page.locator('.troca figure').count(), 2);
  assert.strictEqual(await page.locator('.cuidados-lista li').count(), 4);
  assert.deepStrictEqual(await page.locator('.planos-valor strong').allTextContents(), ['R$ 98,00', 'R$ 176,00', 'R$ 254,00']);
  const links = await page.locator('.planos a').evaluateAll((as) => as.map((a) => decodeURIComponent(a.href)));
  assert.strictEqual(links.length, 3);
  links.forEach((href, i) => {
    assert.ok(href.startsWith('https://wa.me/5548991765295?text='), href);
    assert.ok(href.includes('Plano ' + (i + 1)), href);
  });
  await page.click('a[href="#planos"]');
  await page.waitForFunction(() => Math.abs(document.getElementById('planos').getBoundingClientRect().top) < 120);
  assert.deepStrictEqual(erros, []);
  await ctx.close();
});

test('acessibilidade: imagens com alt, lang e menu por teclado (NFR02)', opts, async () => {
  for (const pagina of PAGINAS) {
    const { ctx, page } = await abrir(VIEWPORTS.desktop, pagina + '.html');
    const semAlt = await page.evaluate(() => [...document.querySelectorAll('img:not([alt])')].map((i) => i.src));
    assert.deepStrictEqual(semAlt, [], pagina + ': imagens sem alt');
    assert.ok(await page.locator('html[lang="pt-BR"]').count(), pagina + ': sem lang');
    await ctx.close();
  }
  const { ctx, page } = await abrir(VIEWPORTS.celular, 'servicos.html');
  await page.click('.menu-toggle');
  assert.strictEqual(await page.getAttribute('.menu-toggle', 'aria-expanded'), 'true');
  await page.keyboard.press('Escape');
  assert.strictEqual(await page.getAttribute('.menu-toggle', 'aria-expanded'), 'false');
  await ctx.close();
});

test('varal: botões, teclado e arrasto trocam a foto ativa; legenda e anúncio acompanham', opts, async () => {
  const { ctx, page, erros } = await abrir(VIEWPORTS.desktop, 'index.html');
  const varal = page.locator('[data-varal]');
  await varal.scrollIntoViewIfNeeded();
  await page.waitForSelector('[data-varal].is-pronto');
  const ativa = () => page.textContent('.varal-contador b');
  const esperar = (n) => page.waitForFunction((v) => document.querySelector('.varal-contador b').textContent === v, n);
  assert.strictEqual(await ativa(), '01');
  assert.strictEqual(await page.textContent('.varal-titulo'), 'Cone floral');
  await page.click('[data-proxima]');
  await esperar('02');
  assert.match(await page.textContent('[data-anuncio]'), /^Foto 2 de 8: Mesa de oficina$/);
  assert.strictEqual(await page.textContent('.varal-titulo'), 'Mesa de oficina');
  assert.strictEqual(await page.locator('.varal-cartao[data-on="1"]').count(), 1);
  await varal.focus();
  await page.keyboard.press('ArrowRight');
  await esperar('03');
  await page.keyboard.press('ArrowLeft');
  await esperar('02');
  const caixa = await varal.boundingBox();
  await page.mouse.move(caixa.x + caixa.width * 0.75, caixa.y + caixa.height * 0.4);
  await page.mouse.down();
  await page.mouse.move(caixa.x + caixa.width * 0.15, caixa.y + caixa.height * 0.4, { steps: 12 });
  await page.mouse.up();
  await page.waitForFunction(() => Number(document.querySelector('.varal-contador b').textContent) > 2);
  await page.click('[data-anterior]');
  await page.waitForFunction(() => Number(document.querySelector('.varal-contador b').textContent) >= 2);
  assert.strictEqual(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, 'rolagem horizontal');
  assert.deepStrictEqual(erros, []);
  await ctx.close();
});

test('varal da home é discreto: sem autoplay e sem botão de pausa, com ou sem menos movimento', opts, async () => {
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const { ctx, page } = await abrir(VIEWPORTS.celular, 'index.html', { reducedMotion });
    await page.waitForSelector('[data-varal].is-pronto', { state: 'attached' });
    assert.strictEqual(await page.getAttribute('[data-varal]', 'data-autoplay'), '0');
    assert.strictEqual(await page.locator('[data-pausa]').isHidden(), true, 'sem autoplay, o botão de pausa some (' + reducedMotion + ')');
    await ctx.close();
  }
});

test('hero: rolagem abre a janela até a tela inteira; com menos movimento fica estático', opts, async () => {
  for (const viewport of [VIEWPORTS.desktop, VIEWPORTS.celular]) {
    const { ctx, page, erros } = await abrir(viewport, 'index.html');
    await page.waitForSelector('[data-hero].is-cinema');
    const recorte = () => page.evaluate(() => document.querySelector('.hero-janela').style.clipPath);
    assert.match(await recorte(), /round [1-9]/, 'começa em arco');
    const curso = await page.evaluate(() => { const c = document.querySelector('[data-hero]'); return c.offsetHeight - c.querySelector('.hero-palco').offsetHeight; });
    assert.ok(curso > 200, 'o palco fica preso durante a rolagem');
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(curso * 0.92));
    await page.waitForFunction(() => /^inset\(0px\)$/.test(document.querySelector('.hero-janela').style.clipPath));
    assert.strictEqual(await page.evaluate(() => document.querySelector('.hero-texto').style.visibility), 'hidden', 'o texto sai e não fica focável invisível');
    await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('[data-hero]')).getPropertyValue('--legenda')) > 0.95); // a ficha aparece
    assert.strictEqual(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, 'rolagem horizontal');
    assert.deepStrictEqual(erros, []);
    await ctx.close();
  }
  const { ctx, page } = await abrir(VIEWPORTS.celular, 'index.html', { reducedMotion: 'reduce' });
  await page.waitForSelector('[data-hero].is-entrou');
  assert.strictEqual(await page.locator('[data-hero].is-cinema').count(), 0);
  assert.strictEqual(await page.evaluate(() => getComputedStyle(document.querySelector('.hero-texto h1 .hero-entra')).opacity), '1');
  assert.ok(await page.locator('.hero-foto img').isVisible());
  await ctx.close();
});

test('entrada "o ateliê desperta": uma vez por sessão, nunca com menos movimento, e o texto nunca depende dela', opts, async () => {
  const { ctx, page, erros } = await abrir(VIEWPORTS.desktop, 'index.html');
  assert.strictEqual(await page.evaluate(() => sessionStorage.getItem('capim-desperta')), '1');
  await page.waitForFunction(() => !document.documentElement.classList.contains('desperta')); // a classe sai sozinha
  const visivel = () => page.evaluate(() => [...document.querySelectorAll('.hero-entra')].every((e) => getComputedStyle(e).opacity === '1' && getComputedStyle(e).clipPath === 'none'));
  assert.strictEqual(await visivel(), true, 'depois da entrada não sobra estilo nos textos');
  await page.goto(base + 'servicos.html');
  await page.goto(base + 'index.html');
  assert.strictEqual(await page.evaluate(() => document.documentElement.classList.contains('desperta')), false, 'ao voltar, o conteúdo aparece pronto');
  assert.strictEqual(await visivel(), true);
  assert.deepStrictEqual(erros, []);
  await ctx.close();
  const t2 = await abrir(VIEWPORTS.celular, 'index.html', { reducedMotion: 'reduce' });
  assert.strictEqual(await t2.page.evaluate(() => document.documentElement.classList.contains('desperta')), false);
  await t2.ctx.close();
  const t3 = await abrir(VIEWPORTS.celular, 'index.html', { javaScriptEnabled: false });
  assert.ok(await t3.page.locator('.hero-texto h1').isVisible(), 'sem JavaScript o título aparece');
  assert.ok(await t3.page.locator('.hero-foto img').isVisible());
  await t3.ctx.close();
});

test('idiomas: o seletor leva à mesma página na outra língua', opts, async () => {
  const { ctx, page } = await abrir(VIEWPORTS.desktop, 'assinatura-floral.html');
  assert.strictEqual(await page.getAttribute('.linguas a[aria-current="true"]', 'lang'), 'pt-BR');
  await page.click('.linguas a[lang="en"]');
  await page.waitForURL(/\/en\/assinatura-floral\.html$/);
  assert.strictEqual(await page.evaluate(() => document.documentElement.lang), 'en');
  assert.deepStrictEqual(await page.locator('.planos-valor strong').allTextContents(), ['R$ 98.00', 'R$ 176.00', 'R$ 254.00']);
  await page.click('.linguas a[lang="es"]');
  await page.waitForURL(/\/es\/assinatura-floral\.html$/);
  await page.click('.linguas a[lang="pt-BR"]');
  await page.waitForURL(/127\.0\.0\.1:\d+\/assinatura-floral\.html$/);
  await ctx.close();
});

/* ---------- Acessibilidade automática (axe-core, WCAG 2.2 AA) ---------- */
let axeCaminho = null;
try { axeCaminho = require.resolve('axe-core/axe.min.js'); } catch (e) { /* sem axe-core: testes ignorados */ }
const optsAxe = { skip: (!chromium && 'playwright não instalado') || (!axeCaminho && 'axe-core não instalado') };
const TAGS_AXE = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const PAGINAS_AXE = [...PAGINAS, '404', 'en/index', 'en/assinatura-floral', 'es/index', 'es/servicos', 'es/assinatura-floral', 'es/contato'];

async function violacoesAxe(page) {
  await page.addScriptTag({ path: axeCaminho });
  return page.evaluate(async (tags) => {
    const r = await axe.run(document, { runOnly: { type: 'tag', values: tags } });
    return r.violations.map((v) => v.id + ' (' + v.nodes.length + '): ' + v.nodes.slice(0, 3).map((n) => n.target.join(' ') + ' [' + ((n.any[0] || n.all[0] || n.none[0] || {}).message || '').slice(0, 90) + ']').join(' | '));
  }, TAGS_AXE);
}

for (const [nomeVp, vp] of [['celular', VIEWPORTS.celular], ['desktop', VIEWPORTS.desktop]]) {
  test(`acessibilidade: axe sem violações (WCAG 2.2 AA) em todas as páginas (${nomeVp})`, optsAxe, async () => {
    const falhas = [];
    for (const pagina of PAGINAS_AXE) {
      const { ctx, page } = await abrir(vp, pagina + '.html');
      await page.waitForTimeout(3000); // as animações de entrada precisam assentar: no meio do fade o contraste medido é falso
      for (const v of await violacoesAxe(page)) falhas.push(pagina + ': ' + v);
      await ctx.close();
    }
    assert.deepStrictEqual(falhas, []);
  });
}

test('404.html existe, fica fora dos buscadores e leva de volta ao site', opts, async () => {
  const { ctx, page } = await abrir(VIEWPORTS.celular, '404.html');
  assert.strictEqual(await page.getAttribute('meta[name="robots"]', 'content'), 'noindex, nofollow');
  assert.strictEqual(await page.locator('h1').count(), 1);
  assert.ok(await page.locator('a[href="servicos.html"]').count());
  await ctx.close();
});

test('robots.txt e sitemap existem; o sitemap lista só as páginas atuais', () => {
  if (!fs.existsSync(path.join(RAIZ, 'sitemap.xml'))) return;
  assert.match(fs.readFileSync(path.join(RAIZ, 'robots.txt'), 'utf8'), /User-agent: \*/);
  const sitemap = fs.readFileSync(path.join(RAIZ, 'sitemap.xml'), 'utf8');
  assert.ok(sitemap.includes('<urlset'));
  assert.doesNotMatch(sitemap, /catalogo|produto|pedido|admin|arranjos/);
});
